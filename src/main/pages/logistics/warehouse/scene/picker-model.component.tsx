import { useFrame } from '@react-three/fiber';
import { useRef, type RefObject } from 'react';
import { MathUtils, type Group } from 'three';
import { isBending, isHoldingParcel, type Picker } from '../simulate-pickers';

interface PickerModelProps {
    pickerIndex: number;
    pickersRef: RefObject<Picker[]>;
}

/** 팔이나 다리 하나의 관절입니다. */
interface LimbJoints {
    upper: Group | null;
    lower: Group | null;
    /** 발목입니다. 팔에는 없습니다. */
    end: Group | null;
}

const SIDES = [-1, 1];
const LEG_PART_LENGTH = 0.4;
const ANKLE_HEIGHT = 0.08;
const ARM_PART_LENGTH = 0.27;
const SHOULDER_HEIGHT = 0.5;
/** 두 걸음을 걷는 동안 나아가는 거리(m)입니다. 이 거리에 맞춰 다리를 움직여 발이 미끄러져 보이지 않게 합니다. */
const STRIDE_LENGTH = 1.35;
const FULL_WALK_SPEED = 1.3;
/** 이보다 멀리 움직였으면 걸은 것이 아니라 자리를 옮긴 것입니다. */
const MAX_STEP_LENGTH = 0.3;
const MAX_FRAME_SECONDS = 0.05;
const THIGH_SWING = 0.48;
const KNEE_LIFT = 0.95;
const SKIN_COLORS = ['#f0c7a4', '#d9a57e', '#f4d3b5', '#b98060'];
const TROUSER_COLORS = ['#46566b', '#54627f', '#5b5f6b'];

const createLimbs = (): LimbJoints[] => SIDES.map(() => ({ upper: null, lower: null, end: null }));

/** 안전모와 조끼를 입은 사람입니다. 발밑이 원점이고 -z를 바라봅니다. */
export default function PickerModel({ pickerIndex, pickersRef }: PickerModelProps) {
    const bodyRef = useRef<Group>(null);
    const hipsRef = useRef<Group>(null);
    const torsoRef = useRef<Group>(null);
    const headRef = useRef<Group>(null);
    const parcelRef = useRef<Group>(null);
    const legsRef = useRef(createLimbs());
    const armsRef = useRef(createLimbs());
    // 자세가 갑자기 바뀌지 않도록, 각 동작이 얼마나 나타나는지(0~1)를 기억해 조금씩 바꿉니다.
    const motionRef = useRef({ stride: 0, walking: 0, bending: 0, holding: 0 });
    const skinColor = SKIN_COLORS[pickerIndex % SKIN_COLORS.length];
    const trouserColor = TROUSER_COLORS[pickerIndex % TROUSER_COLORS.length];

    useFrame(({ clock }, elapsedSeconds) => {
        const picker = pickersRef.current[pickerIndex];
        const body = bodyRef.current;
        if (!body) return;
        const wasVisible = body.visible;
        body.visible = picker !== undefined && picker.phase !== 'away';
        if (!body.visible) return;

        const x = picker.x / 100;
        const z = picker.z / 100;
        const stepLength = Math.hypot(x - body.position.x, z - body.position.z);
        const walkedLength = wasVisible && stepLength < MAX_STEP_LENGTH ? stepLength : 0;
        body.position.set(x, 0, z);
        body.rotation.set(0, picker.heading, 0);

        const isHolding = isHoldingParcel(picker);
        if (parcelRef.current) parcelRef.current.visible = isHolding;

        const frameSeconds = Math.min(elapsedSeconds, MAX_FRAME_SECONDS);
        const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const speedRatio = frameSeconds > 0 ? Math.min(1, walkedLength / frameSeconds / FULL_WALK_SPEED) : 0;
        const bendingGoal = isBending(picker) && !shouldReduceMotion ? 1 : 0;
        const motion = motionRef.current;
        motion.stride += (walkedLength / STRIDE_LENGTH) * Math.PI * 2;
        motion.walking = shouldReduceMotion ? 0 : MathUtils.damp(motion.walking, speedRatio, 10, frameSeconds);
        motion.bending = MathUtils.damp(motion.bending, bendingGoal, 7, frameSeconds);
        motion.holding = MathUtils.damp(
            motion.holding,
            isHolding || picker.phase === 'picking' ? 1 : 0,
            shouldReduceMotion ? 1000 : 9,
            frameSeconds,
        );
        const { stride, walking, bending, holding } = motion;

        let hipHeight = 0;
        SIDES.forEach((side, sideIndex) => {
            // 두 다리는 반 바퀴 어긋나게 움직이고, 앞으로 나가는 다리만 무릎을 굽혀 발을 듭니다.
            const legStride = stride + (side > 0 ? Math.PI : 0);
            const thighAngle = Math.sin(legStride) * THIGH_SWING * walking + bending * 0.95;
            const kneeAngle = -(0.08 + Math.max(0, Math.cos(legStride)) * KNEE_LIFT) * walking - bending * 1.9;
            const shinAngle = thighAngle + kneeAngle;
            const leg = legsRef.current[sideIndex];
            leg.upper?.rotation.set(thighAngle, 0, 0);
            leg.lower?.rotation.set(kneeAngle, 0, 0);
            leg.end?.rotation.set(-shinAngle * 0.75, 0, 0);
            hipHeight = Math.max(hipHeight, (Math.cos(thighAngle) + Math.cos(shinAngle)) * LEG_PART_LENGTH);

            const armSwing = -Math.sin(legStride) * 0.5 * walking;
            const arm = armsRef.current[sideIndex];
            arm.upper?.rotation.set(MathUtils.lerp(armSwing, 0.5, holding), 0, side * 0.08 * (1 - holding));
            arm.lower?.rotation.set(MathUtils.lerp(0.15 + walking * 0.4 + armSwing * 0.4, 1, holding), 0, 0);
        });

        // 디딘 발이 늘 바닥에 닿도록 허리 높이를 맞춥니다. 걸을 때 몸이 오르내리는 것도 여기에서 나옵니다.
        const sway = Math.sin(stride) * walking;
        const breathing = shouldReduceMotion ? 0 : Math.sin(clock.elapsedTime * 1.8 + pickerIndex) * 0.012;
        hipsRef.current?.position.set(0, ANKLE_HEIGHT + hipHeight, 0);
        hipsRef.current?.rotation.set(0, sway * 0.1, 0);
        // 물건을 들면 무게를 받치느라 몸을 살짝 뒤로 젖힙니다.
        torsoRef.current?.rotation.set(
            -walking * 0.07 - bending * 0.65 + holding * 0.05 * (1 - bending) + breathing,
            -sway * 0.2 * (1 - holding * 0.6),
            0,
        );
        headRef.current?.rotation.set(bending * 0.25 + walking * 0.05, sway * 0.1, 0);
    });

    return (
        <group ref={bodyRef} visible={false}>
            <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.32, 24]} />
                <meshBasicMaterial color="#1f2d3d" transparent opacity={0.16} depthWrite={false} />
            </mesh>
            <group ref={hipsRef} position={[0, ANKLE_HEIGHT + LEG_PART_LENGTH * 2, 0]}>
                <mesh scale={[1, 0.75, 0.75]}>
                    <sphereGeometry args={[0.18, 16, 12]} />
                    <meshLambertMaterial color={trouserColor} />
                </mesh>
                {SIDES.map((side, sideIndex) => (
                    <group
                        key={side}
                        ref={(joint) => {
                            legsRef.current[sideIndex].upper = joint;
                        }}
                        position={[side * 0.095, 0, 0]}
                    >
                        <mesh position={[0, -LEG_PART_LENGTH / 2, 0]}>
                            <capsuleGeometry args={[0.082, LEG_PART_LENGTH - 0.1, 4, 12]} />
                            <meshLambertMaterial color={trouserColor} />
                        </mesh>
                        <group
                            ref={(joint) => {
                                legsRef.current[sideIndex].lower = joint;
                            }}
                            position={[0, -LEG_PART_LENGTH, 0]}
                        >
                            <mesh position={[0, -LEG_PART_LENGTH / 2, 0]}>
                                <capsuleGeometry args={[0.066, LEG_PART_LENGTH - 0.1, 4, 12]} />
                                <meshLambertMaterial color={trouserColor} />
                            </mesh>
                            <group
                                ref={(joint) => {
                                    legsRef.current[sideIndex].end = joint;
                                }}
                                position={[0, -LEG_PART_LENGTH, 0]}
                            >
                                <mesh position={[0, -0.025, -0.05]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.75]}>
                                    <capsuleGeometry args={[0.07, 0.13, 4, 12]} />
                                    <meshLambertMaterial color="#313b47" />
                                </mesh>
                            </group>
                        </group>
                    </group>
                ))}

                <group ref={torsoRef}>
                    <mesh position={[0, 0.3, 0]} scale={[1.18, 1, 0.75]}>
                        <capsuleGeometry args={[0.18, 0.27, 6, 16]} />
                        <meshLambertMaterial color="#f0793a" />
                    </mesh>
                    {[0.2, 0.34].map((stripeHeight) => (
                        <mesh key={stripeHeight} position={[0, stripeHeight, 0]} scale={[1.18, 1, 0.75]}>
                            <cylinderGeometry args={[0.186, 0.186, 0.045, 20]} />
                            <meshLambertMaterial color="#fff3b8" />
                        </mesh>
                    ))}
                    <mesh position={[0, 0.6, 0]}>
                        <cylinderGeometry args={[0.055, 0.06, 0.12, 12]} />
                        <meshLambertMaterial color={skinColor} />
                    </mesh>
                    <group ref={headRef} position={[0, 0.63, 0]}>
                        <mesh position={[0, 0.11, 0]} scale={[0.92, 1.08, 1]}>
                            <sphereGeometry args={[0.125, 20, 16]} />
                            <meshLambertMaterial color={skinColor} />
                        </mesh>
                        {SIDES.map((side) => (
                            <mesh key={side} position={[side * 0.043, 0.115, -0.118]}>
                                <sphereGeometry args={[0.014, 8, 6]} />
                                <meshLambertMaterial color="#313b47" />
                            </mesh>
                        ))}
                        <mesh position={[0, 0.15, 0]}>
                            <sphereGeometry args={[0.15, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
                            <meshLambertMaterial color="#ffd23f" />
                        </mesh>
                        <mesh position={[0, 0.152, -0.03]} scale={[1, 1, 1.18]}>
                            <cylinderGeometry args={[0.16, 0.16, 0.02, 20]} />
                            <meshLambertMaterial color="#f2bd22" />
                        </mesh>
                    </group>
                    {SIDES.map((side, sideIndex) => (
                        <group
                            key={side}
                            ref={(joint) => {
                                armsRef.current[sideIndex].upper = joint;
                            }}
                            position={[side * 0.25, SHOULDER_HEIGHT, 0]}
                        >
                            <mesh position={[0, -ARM_PART_LENGTH / 2, 0]}>
                                <capsuleGeometry args={[0.055, ARM_PART_LENGTH - 0.06, 4, 12]} />
                                <meshLambertMaterial color="#5f86bd" />
                            </mesh>
                            <group
                                ref={(joint) => {
                                    armsRef.current[sideIndex].lower = joint;
                                }}
                                position={[0, -ARM_PART_LENGTH, 0]}
                            >
                                <mesh position={[0, -ARM_PART_LENGTH / 2, 0]}>
                                    <capsuleGeometry args={[0.046, ARM_PART_LENGTH - 0.08, 4, 12]} />
                                    <meshLambertMaterial color="#5f86bd" />
                                </mesh>
                                <mesh position={[0, -ARM_PART_LENGTH - 0.02, 0]}>
                                    <sphereGeometry args={[0.055, 12, 10]} />
                                    <meshLambertMaterial color="#4c5a6b" />
                                </mesh>
                            </group>
                        </group>
                    ))}
                    <group ref={parcelRef} position={[0, 0.27, -0.4]} visible={false}>
                        <mesh>
                            <boxGeometry args={[0.4, 0.28, 0.32]} />
                            <meshLambertMaterial color="#dcb98d" />
                        </mesh>
                        <mesh>
                            <boxGeometry args={[0.07, 0.284, 0.324]} />
                            <meshLambertMaterial color="#f4e3c4" />
                        </mesh>
                    </group>
                </group>
            </group>
        </group>
    );
}
