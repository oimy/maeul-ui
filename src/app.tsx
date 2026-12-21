import { BrowserRouter, Route, Routes } from 'react-router';
import { ToastProvider } from './main/components/toast';
import Index from './main/pages';
import { ROUTE_MILESTONES } from './routes.tsx';

function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    {ROUTE_MILESTONES.map((route) => (
                        <Route
                            key={route.path}
                            path={route.path}
                            element={<Index title={route.title}>{route.page}</Index>}
                        />
                    ))}
                </Routes>
            </BrowserRouter>
            <ToastProvider>{null}</ToastProvider>
        </>
    );
}

export default App;
