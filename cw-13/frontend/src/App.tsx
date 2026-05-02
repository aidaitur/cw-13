import { Route, Routes, Navigate } from 'react-router-dom';
import AppToolbar from './components/AppToolbar';
import Register from './features/users/Register';
import Login from './features/users/Login';
import MainPage from './features/establishments/MainPage';
import EstablishmentPage from './features/establishments/EstablishmentPage';
import AddEstablishment from './features/establishments/AddEstablishment';
import { useAppSelector } from './app/hooks';
import { selectUser } from './features/users/usersSelectors';

const App = () => {
    const user = useAppSelector(selectUser);

    return (
        <div className="min-h-screen bg-slate-50">
            <header>
                <AppToolbar />
            </header>

            <main className="py-10">
                <Routes>
                    <Route path="/" element={<MainPage />} />

                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/establishments/:id" element={<EstablishmentPage />} />
                    <Route
                        path="/add-establishment"
                        element={user ? <AddEstablishment /> : <Navigate to="/login" />}
                    />
                    <Route path="*" element={<h1 className="text-center mt-10 font-black text-4xl text-slate-300">404 NOT FOUND</h1>} />
                </Routes>
            </main>
        </div>
    );
};

export default App;