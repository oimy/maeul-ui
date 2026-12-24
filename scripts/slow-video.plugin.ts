import type { ServerResponse } from 'node:http';
import { setTimeout as sleep } from 'node:timers/promises';
import type { Plugin } from 'vite';

const BANDWIDTH_MBPS = 20; // 모든 영상이 나눠 쓰는 다운로드 대역폭
const ROUND_TRIP_MS = 30; // 브라우저와 서버 사이의 왕복 지연

const BYTES_PER_MS = (BANDWIDTH_MBPS * 1_000_000) / 8 / 1000;
const TIMER_DELAY_ALLOWANCE_MS = 50; // 타이머가 늦게 깨어난 만큼은 다음 전송에서 만회합니다.

let lineFreeAt = 0;

// 회선은 하나이므로, 앞선 전송이 끝난 뒤에 다음 조각을 보냅니다.
async function waitForLine(byteLength: number) {
    const now = performance.now();
    lineFreeAt = Math.max(now - TIMER_DELAY_ALLOWANCE_MS, lineFreeAt) + byteLength / BYTES_PER_MS;
    if (lineFreeAt > now) await sleep(lineFreeAt - now);
}

function limitBandwidth(response: ServerResponse) {
    const sendChunk = response.write.bind(response) as (chunk: Uint8Array) => boolean;
    const endResponse = response.end.bind(response);
    let isClosed = false;
    let pendingChunks = Promise.resolve();

    response.once('close', () => {
        isClosed = true;
    });

    // false를 반환하면 파일 읽기가 멈추고, 'drain' 이벤트가 오면 다음 조각을 읽습니다.
    response.write = (chunk: Uint8Array) => {
        pendingChunks = pendingChunks.then(async () => {
            if (isClosed) return;
            await waitForLine(chunk.length);
            // 브라우저가 수신을 멈춰 sendChunk가 false를 반환하면, 다시 받을 때 Node가 'drain'을 보냅니다.
            if (!isClosed && sendChunk(chunk)) response.emit('drain');
        });
        return false;
    };

    response.end = (() => {
        pendingChunks.then(() => {
            if (!isClosed) endResponse();
        });
        return response;
    }) as ServerResponse['end'];
}

// 외부 서버에서 영상을 받는 상황을 개발 서버에서 재현합니다. 빌드 결과에는 영향을 주지 않습니다.
export default function slowVideo(): Plugin {
    return {
        name: 'slow-video',
        apply: 'serve',
        configureServer(server) {
            server.middlewares.use((request, response, next) => {
                // '.mp4?import'는 영상 주소를 담은 JS 모듈이므로 제외합니다.
                if (!request.url?.endsWith('.mp4')) return next();
                limitBandwidth(response);
                setTimeout(next, ROUND_TRIP_MS);
            });
        },
    };
}
