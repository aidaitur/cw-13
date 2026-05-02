import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchOneEstablishment } from './establishmentsThunks';
import { fetchReviews, deleteReview } from '../reviews/reviewsThunks';
import { selectEstablishment, selectSingleLoading } from './establishmentsSelectors';
import { selectReviews } from '../reviews/reviewsSelectors';
import { selectUser } from '../users/usersSelectors';
import { apiURL } from '../../constants';
import ReviewForm from '../reviews/ReviewForm';

const EstablishmentPage = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();

    const establishment = useAppSelector(selectEstablishment);
    const reviews = useAppSelector(selectReviews);
    const loading = useAppSelector(selectSingleLoading);
    const user = useAppSelector(selectUser);

    useEffect(() => {
        if (id) {
            dispatch(fetchOneEstablishment(id));
            dispatch(fetchReviews(id));
        }
    }, [dispatch, id]);

    const removeReview = async (reviewId: string) => {
        if (id && window.confirm('Are you sure you want to delete this review?')) {
            await dispatch(deleteReview({ reviewId, establishmentId: id }));
        }
    };

    if (loading || !establishment) return <div className="text-center mt-10">Loading...</div>;

    return (
        <div className="container mx-auto max-w-5xl px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10 border border-slate-100">
                <div className="md:flex">
                    <div className="md:w-1/2 h-[400px]">
                        <img
                            src={`${apiURL}/uploads/${establishment.mainImage}`}
                            alt={establishment.title}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div className="md:w-1/2 p-8 flex flex-col justify-center">
                        <h1 className="text-4xl font-black text-slate-800 mb-4">{establishment.title}</h1>
                        <p className="text-slate-600 leading-relaxed mb-6">{establishment.description}</p>

                        <div className="grid grid-cols-2 gap-4 bg-slate-50 p-6 rounded-2xl">
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overall</p>
                                <p className="text-2xl font-black text-pink-600">{establishment.rating.overall.toFixed(1)} / 5</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kitchen</p>
                                <p className="text-lg font-bold text-slate-700">{establishment.rating.quality.toFixed(1)}</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Service</p>
                                <p className="text-lg font-bold text-slate-700">{establishment.rating.service.toFixed(1)}</p>
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Interior</p>
                                <p className="text-lg font-bold text-slate-700">{establishment.rating.interior.toFixed(1)}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {user && <ReviewForm establishmentId={id!} />}

            <div className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Reviews ({reviews.length})</h2>
                    {user && (
                        <button className="bg-slate-800 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-pink-600 transition-colors">
                            <div className="mb-10">
                                {user ? (
                                    <ReviewForm establishmentId={id!} />
                                ) : (
                                    <p className="bg-yellow-50 p-4 rounded-xl text-yellow-700 text-sm border border-yellow-100">
                                        Please login to leave a review.
                                    </p>
                                )}
                            </div>
                        </button>
                    )}
                </div>

                {reviews.length === 0 ? (
                    <p className="text-slate-400 italic">No reviews yet. Be the first!</p>
                ) : (
                    reviews.map((review) => (
                        <div key={review._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-600 font-bold">
                                        {review.user.displayName[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">{review.user.displayName}</h4>
                                        <p className="text-xs text-slate-400">{new Date(review.createdAt).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="bg-slate-100 px-3 py-1 rounded-full text-sm font-bold">
                                        Rating: {review.overallRating}
                                    </span>
                                    {user?.role === 'admin' && (
                                        <button
                                            onClick={() => removeReview(review._id)}
                                            className="text-red-500 hover:text-red-700 text-sm font-bold"
                                        >
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                            <p className="text-slate-600">{review.text}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default EstablishmentPage;