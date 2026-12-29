import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useEffectEvent, useRef, type RefObject } from 'react';
import { MathUtils, PerspectiveCamera, Spherical, Vector3 } from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import type { ForkliftPose } from '../drive-forklift';
import type { WarehouseSize } from '../warehouse';

/** 같은 시점을 다시 골라도 화면을 맞추도록, 고를 때마다 새 객체를 만들어 넘깁니다. */
export interface Viewpoint {
    /** follow는 지게차를 뒤에서 따라갑니다. */
    kind: 'angled' | 'top' | 'follow';
}

interface CameraControlsProps {
    size: WarehouseSize;
    viewpoint: Viewpoint;
    isEnabled: boolean;
    forkliftPoseRef: RefObject<ForkliftPose | null>;
}

/** 카메라가 있는 곳과 바라보는 곳입니다. */
interface CameraView {
    position: Vector3;
    target: Vector3;
}

interface ViewTransition {
    startView: CameraView;
    elapsedSeconds: number;
}

const TRANSITION_SECONDS = 1.1;
// 멈춰 있던 화면은 첫 프레임의 경과 시간이 길어, 전환을 건너뛰지 않게 제한합니다.
const MAX_FRAME_SECONDS = 0.05;
const VIEW_MARGIN = 1.08;
const FOLLOW_OFFSET = new Vector3(0, 5, 8);
const FOLLOW_TARGET_HEIGHT = 1.2;
const UP = new Vector3(0, 1, 0);
// 위에서 볼 때 정확히 수직이면 화면의 위쪽이 정해지지 않아 살짝 기울입니다.
const VIEW_DIRECTIONS = { angled: new Vector3(0.55, 0.8, 1), top: new Vector3(0, 1, 0.001) };

/** 창고의 여덟 모서리가 모두 화면에 들어오는 가장 가까운 거리를 구합니다. */
function getFittingDistance(camera: PerspectiveCamera, direction: Vector3, center: Vector3) {
    const forward = direction.clone().negate();
    const right = new Vector3().crossVectors(forward, camera.up).normalize();
    const up = new Vector3().crossVectors(right, forward);
    const tangentY = Math.tan((camera.fov * Math.PI) / 360) / VIEW_MARGIN;
    const tangentX = tangentY * camera.aspect;

    let distance = 0;
    for (const sideX of [-1, 1]) {
        for (const sideY of [-1, 1]) {
            for (const sideZ of [-1, 1]) {
                const corner = new Vector3(center.x * sideX, center.y * sideY, center.z * sideZ);
                const spread = Math.max(Math.abs(corner.dot(right)) / tangentX, Math.abs(corner.dot(up)) / tangentY);
                distance = Math.max(distance, spread - corner.dot(forward));
            }
        }
    }
    return distance;
}

/** 포크를 올리면 높은 단이 보이도록 바라보는 곳도 함께 올립니다. */
const getFollowTarget = ({ x, z, forkHeight }: ForkliftPose) =>
    new Vector3(x / 100, FOLLOW_TARGET_HEIGHT + (forkHeight / 100) * 0.8, z / 100);

function getFollowView(pose: ForkliftPose): CameraView {
    const target = getFollowTarget(pose);
    return { target, position: FOLLOW_OFFSET.clone().applyAxisAngle(UP, pose.heading).add(target) };
}

function getWarehouseView(camera: PerspectiveCamera, size: WarehouseSize, kind: 'angled' | 'top'): CameraView {
    const target = new Vector3(size.width / 200, size.height / 200, size.depth / 200);
    const direction = VIEW_DIRECTIONS[kind].clone().normalize();
    const distance = getFittingDistance(camera, direction, target);
    return { target, position: target.clone().addScaledVector(direction, distance) };
}

/** 바라보는 곳을 중심으로 돌면서 다가가거나 멀어지게 합니다. 거리는 비율로 바꿔 확대 속도가 고르게 느껴집니다. */
function interpolateView(startView: CameraView, endView: CameraView, progress: number): CameraView {
    const start = new Spherical().setFromVector3(startView.position.clone().sub(startView.target));
    const end = new Spherical().setFromVector3(endView.position.clone().sub(endView.target));
    const turn = MathUtils.euclideanModulo(end.theta - start.theta + Math.PI, Math.PI * 2) - Math.PI;
    const offset = new Vector3().setFromSphericalCoords(
        start.radius * (end.radius / start.radius) ** progress,
        MathUtils.lerp(start.phi, end.phi, progress),
        start.theta + turn * progress,
    );
    const target = startView.target.clone().lerp(endView.target, progress);
    return { target, position: offset.add(target) };
}

export default function CameraControls({ size, viewpoint, isEnabled, forkliftPoseRef }: CameraControlsProps) {
    const camera = useThree((state) => state.camera);
    const canvas = useThree((state) => state.gl.domElement);
    const invalidate = useThree((state) => state.invalidate);
    const controlsRef = useRef<OrbitControls>(null);
    const followedPoseRef = useRef<ForkliftPose | null>(null);
    const transitionRef = useRef<ViewTransition | null>(null);
    const hasInitialViewRef = useRef(false);

    /** 전환하는 동안에도 지게차가 움직일 수 있어, 도착할 시점은 프레임마다 다시 구합니다. */
    const getDestination = () => {
        if (viewpoint.kind !== 'follow') {
            return camera instanceof PerspectiveCamera ? getWarehouseView(camera, size, viewpoint.kind) : null;
        }
        return forkliftPoseRef.current && getFollowView(forkliftPoseRef.current);
    };

    const applyView = (controls: OrbitControls, { position, target }: CameraView) => {
        controls.target.copy(target);
        camera.position.copy(position);
    };

    const finishTransition = (controls: OrbitControls, destination: CameraView) => {
        transitionRef.current = null;
        applyView(controls, destination);
        followedPoseRef.current = viewpoint.kind === 'follow' ? forkliftPoseRef.current : null;
        if (viewpoint.kind !== 'follow') {
            controls.maxDistance = destination.position.distanceTo(destination.target) * 2;
        }
        controls.enabled = isEnabled;
    };

    const changeView = useEffectEvent(() => {
        const controls = controlsRef.current;
        const destination = getDestination();
        if (!controls || !destination) return;

        const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!hasInitialViewRef.current || shouldReduceMotion) {
            hasInitialViewRef.current = true;
            finishTransition(controls, destination);
        } else {
            followedPoseRef.current = null;
            transitionRef.current = {
                startView: { position: camera.position.clone(), target: controls.target.clone() },
                elapsedSeconds: 0,
            };
            // 전환 중에 끌거나 확대하면 화면이 튀므로 끝날 때까지 잠시 막습니다.
            controls.enabled = false;
            controls.maxDistance = Infinity;
        }
        invalidate();
    });

    useEffect(() => {
        const controls = new OrbitControls(camera, canvas);
        const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        controls.enableDamping = !shouldReduceMotion;
        controls.dampingFactor = 0.12;
        controls.minDistance = 3;
        controls.maxPolarAngle = Math.PI * 0.48;
        const requestFrame = () => invalidate();
        controls.addEventListener('change', requestFrame);
        controlsRef.current = controls;
        return () => {
            controls.removeEventListener('change', requestFrame);
            controls.dispose();
            controlsRef.current = null;
            transitionRef.current = null;
            hasInitialViewRef.current = false;
        };
    }, [camera, canvas, invalidate]);

    useEffect(() => {
        changeView();
    }, [size, viewpoint]);

    useEffect(() => {
        if (controlsRef.current && !transitionRef.current) controlsRef.current.enabled = isEnabled;
    }, [isEnabled]);

    /** 사용자가 돌리거나 확대한 시점은 그대로 두고, 지게차가 움직인 만큼만 함께 움직입니다. */
    const followForklift = (controls: OrbitControls) => {
        const pose = forkliftPoseRef.current;
        const followedPose = followedPoseRef.current;
        if (!pose || !followedPose || pose === followedPose) return;
        const offset = camera.position.clone().sub(controls.target);
        offset.applyAxisAngle(UP, pose.heading - followedPose.heading);
        controls.target.copy(getFollowTarget(pose));
        camera.position.copy(controls.target).add(offset);
        followedPoseRef.current = pose;
    };

    const advanceTransition = (controls: OrbitControls, transition: ViewTransition, frameSeconds: number) => {
        const destination = getDestination();
        if (!destination) return;
        transition.elapsedSeconds += Math.min(frameSeconds, MAX_FRAME_SECONDS);
        const progress = Math.min(1, transition.elapsedSeconds / TRANSITION_SECONDS);
        if (progress === 1) {
            finishTransition(controls, destination);
        } else {
            applyView(
                controls,
                interpolateView(transition.startView, destination, MathUtils.smootherstep(progress, 0, 1)),
            );
        }
        invalidate();
    };

    // 움직임이 남아 있으면 change 이벤트가 다음 프레임을 요청하고, 멈추면 더 그리지 않습니다.
    useFrame((_, frameSeconds) => {
        if (!controlsRef.current) return;
        if (transitionRef.current) advanceTransition(controlsRef.current, transitionRef.current, frameSeconds);
        else followForklift(controlsRef.current);
        controlsRef.current.update();
    });

    return null;
}
