import { useState } from 'react';
import { DEMO_ACCOUNT } from './account';

const SESSION_STORAGE_KEY = 'maeul-writer-session';

const readStoredSession = () => {
    try {
        return sessionStorage.getItem(SESSION_STORAGE_KEY) === DEMO_ACCOUNT.email;
    } catch {
        return false;
    }
};

/** 로그인은 탭을 닫을 때까지 유지됩니다. */
export default function useSession() {
    const [isLoggedIn, setIsLoggedIn] = useState(readStoredSession);

    const logIn = () => {
        setIsLoggedIn(true);
        try {
            sessionStorage.setItem(SESSION_STORAGE_KEY, DEMO_ACCOUNT.email);
        } catch {
            // 저장소를 쓸 수 없는 브라우저에서는 새로고침하면 다시 로그인합니다.
        }
    };

    const logOut = () => {
        setIsLoggedIn(false);
        try {
            sessionStorage.removeItem(SESSION_STORAGE_KEY);
        } catch {
            // 저장된 값이 없으므로 지울 것도 없습니다.
        }
    };

    return { isLoggedIn, logIn, logOut };
}
