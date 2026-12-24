import { FLOW_COLUMNS, FLOW_ROWS } from './paint-flow';

const VERTEX_SHADER = `#version 300 es
void main() {
    vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uPixelRatio;
uniform float uSeconds;
uniform sampler2D uFlow;
out vec4 outColor;

const float BRIGHTNESS = 0.3;
const float STRAND_DENSITY = 10.0;
const float STRAND_DARKNESS = 0.03;

float hash(vec2 cell) {
    vec3 seed = fract(vec3(cell.xyx) * 0.1031);
    seed += dot(seed, seed.yzx + 33.33);
    return fract((seed.x + seed.y) * seed.z);
}

float noise(vec2 point) {
    vec2 cell = floor(point);
    vec2 ratio = fract(point);
    ratio = ratio * ratio * ratio * (ratio * (ratio * 6.0 - 15.0) + 10.0);
    return mix(
        mix(hash(cell), hash(cell + vec2(1.0, 0.0)), ratio.x),
        mix(hash(cell + vec2(0.0, 1.0)), hash(cell + vec2(1.0, 1.0)), ratio.x),
        ratio.y
    );
}

float layeredNoise(vec2 point) {
    // 더 잔 결을 겹치면 색 사이에 기름막 같은 경계선이 생기므로 두 겹만 사용합니다.
    return noise(point) * 0.7 + noise(mat2(1.6, 1.2, -1.2, 1.6) * point) * 0.3;
}

void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    vec2 point = uv * vec2(uResolution.x / uResolution.y, 1.0);
    point -= texture(uFlow, uv).xy;

    float drift = uSeconds * 0.0225;
    vec2 swirl = vec2(
        layeredNoise(point * 1.3 + vec2(drift, 1.7)),
        layeredNoise(point * 1.3 + vec2(5.2, -drift))
    );
    vec2 fold = vec2(
        layeredNoise(point * 1.1 + swirl * 2.4 + vec2(1.7, 9.2 + drift)),
        layeredNoise(point * 1.1 + swirl * 2.4 + vec2(8.3 - drift, 2.8))
    );
    float tone = layeredNoise(point * 0.9 + fold * 2.0);

    vec3 color = mix(vec3(0.845, 0.915, 0.985), vec3(0.985, 0.985, 0.985), smoothstep(0.28, 0.62, tone));
    color = mix(color, vec3(0.860, 0.945, 0.890), smoothstep(0.50, 0.74, fold.x) * 0.85);
    color = mix(color, vec3(0.995, 0.890, 0.870), smoothstep(0.50, 0.74, fold.y) * 0.85);
    color = mix(color, vec3(1.000, 0.945, 0.820), smoothstep(0.52, 0.76, swirl.y) * 0.75);

    color = mix(color, vec3(1.0), BRIGHTNESS);

    // 한 방향으로 길게 흐르는 가는 실선입니다. STRAND_DENSITY가 클수록 가닥이 늘어납니다.
    float strand = (point.y + point.x * 0.35 + (swirl.x - 0.5) * 0.9 + (fold.x - 0.5) * 0.2) * STRAND_DENSITY;
    float strandDistance = abs(fract(strand) - 0.5) / max(fwidth(strand), 0.00001) / uPixelRatio;
    color -= (1.0 - smoothstep(0.3, 1.0, strandDistance)) * STRAND_DARKNESS;

    outColor = vec4(color, 1.0);
}`;

function compileShader(gl: WebGL2RenderingContext, type: GLenum, source: string) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
}

/** WebGL2를 쓸 수 없으면 null을 돌려주며, 이때는 페이지의 CSS 그라데이션이 그대로 보입니다. */
export function createPaintRenderer(canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) return null;

    const program = gl.createProgram();
    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertexShader || !fragmentShader) return null;

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('유화 배경 셰이더를 만들지 못했습니다.', gl.getProgramInfoLog(program));
        gl.deleteProgram(program);
        return null;
    }

    const flowTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, flowTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const resolutionLocation = gl.getUniformLocation(program, 'uResolution');
    const pixelRatioLocation = gl.getUniformLocation(program, 'uPixelRatio');
    const secondsLocation = gl.getUniformLocation(program, 'uSeconds');

    return {
        render(paintSeconds: number, pushes: Float32Array) {
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.useProgram(program);
            gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
            gl.uniform1f(pixelRatioLocation, canvas.width / canvas.clientWidth);
            gl.uniform1f(secondsLocation, paintSeconds);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, FLOW_COLUMNS, FLOW_ROWS, 0, gl.RG, gl.FLOAT, pushes);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        },
        dispose() {
            gl.deleteTexture(flowTexture);
            gl.deleteProgram(program);
        },
    };
}
