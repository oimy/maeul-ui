import clsx from 'clsx';
import { CircleAlert, Info } from 'lucide-react';
import { useForm } from 'react-hook-form';

const RECIPIENTS = [
    { name: '신입 작가', support: '언젠가 빛날 미래를 꿈꾸는 원석' },
    { name: '학생', support: '예술을 공부하고 경험해보고 싶은 새싹' },
    { name: '이웃', support: '많은 시간을 걸어왔지만 버거울 듯한 내일' },
];

const REASON_MIN_LENGTH = 10;
const REASON_MAX_LENGTH = 500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface SupportFormValues {
    recipient: string;
    applicantName: string;
    email: string;
    reason: string;
    hasCollectAgreed: boolean;
    hasDuplicateAgreed: boolean;
}

function FieldError({ id, message }: { id: string; message?: string }) {
    return (
        <p id={id} className="text-sm text-[#b3261e]" role="alert">
            {message && (
                <span className="mt-1.5 flex items-center gap-1.5">
                    <CircleAlert className="shrink-0 w-4 h-4" aria-hidden="true" />
                    {message}
                </span>
            )}
        </p>
    );
}

export default function SupportForm() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitSuccessful },
    } = useForm<SupportFormValues>({
        defaultValues: { recipient: '', applicantName: '', email: '', reason: '', hasCollectAgreed: false },
    });

    const handleApply = handleSubmit(() => undefined);

    return (
        <form className="mt-2 flex flex-col gap-6" noValidate onSubmit={handleApply}>
            <p className="text-base leading-relaxed break-keep">
                예술을 사랑하는 여러분에게 우리가 작게나마 도움을 드릴 수 있어요.
                <br />
                진정성있게 모든 항목을 채워 주세요.
            </p>

            <fieldset aria-describedby="support-recipient-error">
                <legend className="mb-2 text-base font-bold">어떤 분이신가요?</legend>
                <div className="grid gap-2 sm:grid-cols-3">
                    {RECIPIENTS.map(({ name, support }) => (
                        <label
                            key={name}
                            className={clsx(
                                'px-4 py-3 flex flex-col gap-0.5 rounded-2xl border border-art-ink/25 cursor-pointer break-keep',
                                'transition-colors hover:border-art-teal has-checked:border-art-teal has-checked:bg-[#e3f5f1] motion-reduce:transition-none',
                                'has-focus-visible:outline-3 has-focus-visible:outline-art-ink',
                            )}
                        >
                            <span className="flex items-center gap-2 text-base font-bold">
                                <input
                                    className="accent-art-teal outline-none"
                                    type="radio"
                                    value={name}
                                    {...register('recipient', { required: '해당하는 대상을 골라 주세요.' })}
                                />
                                {name}
                            </span>
                            <span className="text-sm leading-normal text-art-muted">{support}</span>
                        </label>
                    ))}
                </div>
                <FieldError id="support-recipient-error" message={errors.recipient?.message} />
            </fieldset>

            <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
                <div>
                    <label className="mb-2 block text-base font-bold" htmlFor="support-applicant-name">
                        이름
                    </label>
                    <input
                        id="support-applicant-name"
                        className="w-full px-4 py-3 text-base rounded-xl border border-art-ink/40 focus-visible:outline-3 focus-visible:outline-art-teal aria-invalid:border-[#b3261e]"
                        type="text"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.applicantName)}
                        aria-describedby="support-applicant-name-error"
                        {...register('applicantName', {
                            validate: (applicantName) => applicantName.trim() !== '' || '이름을 적어 주세요.',
                        })}
                    />
                    <FieldError id="support-applicant-name-error" message={errors.applicantName?.message} />
                </div>
                <div>
                    <label className="mb-2 block text-base font-bold" htmlFor="support-email">
                        답변 받을 이메일
                    </label>
                    <input
                        id="support-email"
                        className="w-full px-4 py-3 text-base rounded-xl border border-art-ink/40 focus-visible:outline-3 focus-visible:outline-art-teal aria-invalid:border-[#b3261e]"
                        type="email"
                        autoComplete="email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby="support-email-error"
                        {...register('email', {
                            required: '이메일을 적어 주세요.',
                            pattern: { value: EMAIL_PATTERN, message: 'name@example.com 형식으로 적어 주세요.' },
                        })}
                    />
                    <FieldError id="support-email-error" message={errors.email?.message} />
                </div>
            </div>

            <div>
                <label className="mb-2 block text-base font-bold" htmlFor="support-reason">
                    어떤 도움이 필요하신가요?
                </label>
                <textarea
                    id="support-reason"
                    className="block w-full min-h-28 px-4 py-3 text-base leading-relaxed rounded-xl border border-art-ink/40 resize-y placeholder:text-art-muted focus-visible:outline-3 focus-visible:outline-art-teal aria-invalid:border-[#b3261e]"
                    maxLength={REASON_MAX_LENGTH}
                    placeholder="지금 상황과 필요한 재료, 수업, 비용을 편하게 적어 주세요."
                    aria-invalid={Boolean(errors.reason)}
                    aria-describedby="support-reason-error"
                    {...register('reason', {
                        validate: (reason) =>
                            reason.trim().length >= REASON_MIN_LENGTH || `${REASON_MIN_LENGTH}자 이상 적어 주세요.`,
                    })}
                />
                <FieldError id="support-reason-error" message={errors.reason?.message} />
            </div>

            <div>
                <label className="flex items-start gap-2.5 text-sm leading-relaxed break-keep cursor-pointer">
                    <input
                        className="mt-1 shrink-0 w-4 h-4 accent-art-teal focus-visible:outline-3 focus-visible:outline-art-ink"
                        type="checkbox"
                        aria-invalid={Boolean(errors.hasCollectAgreed)}
                        aria-describedby="support-agreement-error"
                        {...register('hasCollectAgreed', { required: '동의해 주셔야 신청할 수 있습니다.' })}
                    />
                    지원 심사와 답변을 위해 이름, 이메일, 신청 내용을 수집하는 데 동의합니다.
                </label>
                <label className="flex items-start gap-2.5 text-sm leading-relaxed break-keep cursor-pointer">
                    <input
                        className="mt-1 shrink-0 w-4 h-4 accent-art-teal focus-visible:outline-3 focus-visible:outline-art-ink"
                        type="checkbox"
                        aria-invalid={Boolean(errors.hasDuplicateAgreed)}
                        aria-describedby="support-agreement-error"
                        {...register('hasDuplicateAgreed', { required: '동의해 주셔야 신청할 수 있습니다.' })}
                    />
                    중복으로 신청 시 후보 선발 및 심사 과정에서 불이익이 있는 것에 동의합니다.
                </label>
                <FieldError id="support-agreement-error" message={errors.hasDuplicateAgreed?.message} />
            </div>

            <div>
                <button
                    className={clsx(
                        'w-full px-6 py-3.5 rounded-full text-lg font-bold text-art-ink bg-linear-to-r from-[#ffd08a] to-[#ffb3c1] cursor-pointer',
                        'transition duration-300 hover:shadow-[0_8px_20px_rgb(255_150_140/45%)] active:scale-98 motion-reduce:transition-none',
                        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink',
                    )}
                    type="submit"
                >
                    신청서 보내기
                </button>
                <p className="text-sm leading-relaxed break-keep" role="status">
                    {isSubmitSuccessful && (
                        <span className="mt-3 px-4 py-3 flex items-start gap-2 rounded-xl bg-[#e3f5f1]">
                            <Info className="shrink-0 w-4 h-4 mt-1" aria-hidden="true" />
                            아직 접수를 준비하고 있어 신청서가 전송되지 않았습니다. 급한 도움이 필요하면
                            hello@maeul.example로 알려 주세요.
                        </span>
                    )}
                </p>
            </div>
        </form>
    );
}
