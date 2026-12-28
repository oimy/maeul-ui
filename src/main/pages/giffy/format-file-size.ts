export const formatFileSize = (sizeBytes: number) => {
    const megabytes = sizeBytes / 1_000_000;
    if (megabytes < 1) return `${Math.max(1, Math.round(sizeBytes / 1000))}KB`;
    return `${megabytes < 100 ? megabytes.toFixed(1) : Math.round(megabytes)}MB`;
};
