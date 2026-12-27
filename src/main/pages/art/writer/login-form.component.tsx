import { md } from '@css/container';
import BlankCanvas from '@pages/art/home/entrance/blank-canvas.component';
import clsx from 'clsx';
import { CircleAlert } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { DEMO_ACCOUNT } from './account';
import TextField from './text-field.component';

interface LoginFormValues {
    email: string;
    password: string;
}

export default function LoginForm({ onLogIn }: { onLogIn: () => void }) {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors },
    } = useForm<LoginFormValues>({
        defaultValues: { email: DEMO_ACCOUNT.email, password: DEMO_ACCOUNT.password },
    });

    const handleLogIn = handleSubmit(({ email, password }) => {
        if (email.trim() === DEMO_ACCOUNT.email && password === DEMO_ACCOUNT.password) {
            onLogIn();
            return;
        }
        setError('root', { message: '이메일이나 비밀번호가 맞지 않습니다. 아래 체험 계정을 확인해 주세요.' });
    });

    return (
        <div className={clsx('flex-1 flex flex-col', md('flex-row'))}>
            <div
                className={clsx(
                    'px-6 py-8 flex flex-col items-center justify-center gap-6 bg-linear-to-br from-[#ffe9c7] via-[#ffd9cf] to-[#ecd3f0]',
                    md('flex-1 px-10 py-14 gap-10'),
                )}
            >
                <div className="w-full flex justify-center" aria-hidden="true">
                    <BlankCanvas />
                </div>
                <p
                    className={clsx(
                        "font-['Nanum_Myeongjo',serif] text-2xl font-extrabold leading-snug text-center break-keep",
                        md('text-4xl leading-snug'),
                    )}
                >
                    당신의 첫 획을 걸어보세요
                </p>
            </div>
            <div className={clsx('px-6 py-10 flex-1 flex items-center justify-center', md('px-10'))}>
                <form className="w-full max-w-sm flex flex-col gap-5" noValidate onSubmit={handleLogIn}>
                    <div className="mb-2">
                        <h1 className="text-3xl font-bold leading-snug">작가 로그인</h1>
                        <p className="mt-2 text-base leading-relaxed text-art-muted break-keep">
                            로그인하면 작품을 올리고 판매 현황을 볼 수 있습니다.
                        </p>
                    </div>
                    <TextField
                        id="login-email"
                        label="이메일"
                        type="email"
                        autoComplete="username"
                        errorMessage={errors.email?.message}
                        {...register('email', { required: '이메일을 적어 주세요.' })}
                    />
                    <TextField
                        id="login-password"
                        label="비밀번호"
                        type="password"
                        autoComplete="current-password"
                        errorMessage={errors.password?.message}
                        {...register('password', { required: '비밀번호를 적어 주세요.' })}
                    />
                    <div>
                        <p className="text-sm leading-relaxed text-[#b3261e] break-keep" role="alert">
                            {errors.root && (
                                <span className="mb-3 flex items-start gap-1.5">
                                    <CircleAlert className="shrink-0 size-4 mt-1" aria-hidden="true" />
                                    {errors.root.message}
                                </span>
                            )}
                        </p>
                        <button
                            className={clsx(
                                'w-full h-13 rounded-full text-lg font-bold bg-linear-to-r from-[#ffd08a] to-[#ffb3c1] cursor-pointer',
                                'transition duration-300 hover:shadow-[0_8px_20px_rgb(255_150_140/45%)] active:scale-98 motion-reduce:transition-none',
                                'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-art-ink',
                            )}
                            type="submit"
                        >
                            로그인
                        </button>
                    </div>
                    <div className="pt-5 border-t border-art-ink/12 text-sm leading-relaxed">
                        <p className="break-keep">바로 둘러볼 수 있게 체험 계정을 미리 적어 두었습니다.</p>
                        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 text-art-muted">
                            <dt>이메일</dt>
                            <dd>{DEMO_ACCOUNT.email}</dd>
                            <dt>비밀번호</dt>
                            <dd>{DEMO_ACCOUNT.password}</dd>
                        </dl>
                    </div>
                </form>
            </div>
        </div>
    );
}
