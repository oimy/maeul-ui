import { CircleAlert } from 'lucide-react';

export default function FieldError({ id, message }: { id: string; message?: string }) {
    return (
        <p id={id} className="text-sm text-[#b3261e] break-keep" role="alert">
            {message && (
                <span className="mt-1.5 flex items-center gap-1.5">
                    <CircleAlert className="shrink-0 size-4" aria-hidden="true" />
                    {message}
                </span>
            )}
        </p>
    );
}
