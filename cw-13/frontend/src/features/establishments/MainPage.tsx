import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchEstablishments } from './establishmentsThunks';
import { selectEstablishments, selectFetchLoading } from './establishmentsSelectors';
import { Link } from 'react-router-dom';
import { apiURL } from '../../constants';

const MainPage = () => {
    const dispatch = useAppDispatch();
    const establishments = useAppSelector(selectEstablishments);
    const loading = useAppSelector(selectFetchLoading);

    useEffect(() => {
        dispatch(fetchEstablishments());
    }, [dispatch]);

    if (loading) return <div className="text-center mt-10 text-pink-600 font-bold">Loading...</div>;

    return (
        <div className="container mx-auto max-w-6xl px-4 py-8">
            <h1 className="text-3xl font-black text-slate-800 mb-10 uppercase tracking-tighter italic">
                All Establishments
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {establishments.map((item) => (
                    <Link
                        key={item._id}
                        to={`/establishments/${item._id}`}
                        className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 no-underline border border-slate-100 flex flex-col"
                    >
                        <div className="relative h-56 overflow-hidden">
                            <img
                                src={`${apiURL}/uploads/${item.mainImage}`}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-2xl font-black text-slate-800 mb-3 group-hover:text-pink-600 transition-colors">
                                {item.title}
                            </h3>

                            <div className="flex gap-3 mb-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                <span className="bg-slate-50 px-2 py-1 rounded">Food: {item.rating.quality.toFixed(1)}</span>
                                <span className="bg-slate-50 px-2 py-1 rounded">Service: {item.rating.service.toFixed(1)}</span>
                                <span className="bg-slate-50 px-2 py-1 rounded">Interior: {item.rating.interior.toFixed(1)}</span>
                            </div>

                            <div className="mt-auto pt-4 border-t border-slate-50 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <span className="text-xl font-black text-pink-600">
                                        ★ {item.rating.overall.toFixed(1)}
                                    </span>
                                    <span className="text-slate-400 text-sm font-medium">
                                        ({item.reviewsCount || 0} reviews)
                                    </span>
                                </div>

                                <div className="flex items-center gap-1 text-slate-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-xs font-bold">{item.photosCount || 0} photos</span>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default MainPage;