interface PendingRequest<Response> {
    resolve: (response: Response) => void;
    reject: (reason: unknown) => void;
}

export interface WorkerClient<Request, Response> {
    request: (request: Request, transfer: Transferable[]) => Promise<Response>;
    getPendingCount: () => number;
    close: () => void;
}

/** 요청을 받은 순서대로 하나씩 응답하는 워커를 Promise로 감쌉니다. */
export const createWorkerClient = <Request, Response>(worker: Worker): WorkerClient<Request, Response> => {
    const pendingRequests: PendingRequest<Response>[] = [];

    const rejectAll = (reason: unknown) => pendingRequests.splice(0).forEach(({ reject }) => reject(reason));

    worker.onmessage = ({ data }: MessageEvent<Response>) => pendingRequests.shift()?.resolve(data);
    worker.onerror = (event) => rejectAll(new Error(event.message || '변환 작업이 멈췄습니다.'));

    return {
        request: (request, transfer) =>
            new Promise((resolve, reject) => {
                pendingRequests.push({ resolve, reject });
                worker.postMessage(request, transfer);
            }),
        getPendingCount: () => pendingRequests.length,
        close: () => {
            worker.terminate();
            rejectAll(new Error('변환을 멈췄습니다.'));
        },
    };
};
