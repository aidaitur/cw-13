import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { logout } from '../features/users/usersSlice';
import { apiURL } from '../constants';

const AppToolbar = () => {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.users.user);

    return (
        <nav className="bg-white border-b border-slate-200 py-4 px-6 mb-8 shadow-sm">
            <div className="container mx-auto flex justify-between items-center max-w-6xl">
                <Link to="/" className="no-underline group">
                    <span className="text-2xl font-black tracking-tighter uppercase italic">
                        <span className="text-pink-600">Cafe</span>
                        <span className="text-slate-800 group-hover:text-pink-600 transition-colors">Critic</span>
                    </span>
                </Link>

                <div className="flex items-center gap-6">
                    {user ? (
                        <div className="flex items-center gap-6">
                            <Link to="/add-establishment" className="text-sm font-bold text-slate-600 hover:text-pink-600 no-underline">
                                + Add Establishment
                            </Link>

                            <div className="flex items-center gap-4 border-l pl-6">
                                <div className="text-right leading-tight hidden sm:block">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                        {user.role}
                                    </p>
                                    <p className="text-sm font-bold text-slate-800">{user.displayName}</p>
                                </div>

                                <div className="h-10 w-10 rounded-full border-2 border-pink-100 overflow-hidden bg-slate-100">
                                    {user.avatar ? (
                                        <img src={`${apiURL}/uploads/${user.avatar}`} alt={user.displayName} className="h-full w-full object-cover" />
                                    ) : (
                                        <div className="h-full w-full flex items-center justify-center text-pink-600 font-bold">{user.displayName[0]}</div>
                                    )}
                                </div>

                                <button onClick={() => dispatch(logout())} className="text-xs font-bold text-slate-400 hover:text-pink-600 uppercase">
                                    Logout
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="text-sm font-bold text-slate-600 no-underline">Sign In</Link>
                            <Link to="/register" className="bg-pink-600 text-white px-5 py-2 rounded-xl text-sm font-bold no-underline">Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default AppToolbar;