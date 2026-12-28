import { useEffect, useRef } from 'react';

interface BlobImageProps {
    className?: string;
    content: Blob;
    alt: string;
}

export default function BlobImage({ className, content, alt }: BlobImageProps) {
    const imageRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        const url = URL.createObjectURL(content);
        if (imageRef.current) imageRef.current.src = url;
        return () => URL.revokeObjectURL(url);
    }, [content]);

    return <img ref={imageRef} className={className} alt={alt} />;
}
