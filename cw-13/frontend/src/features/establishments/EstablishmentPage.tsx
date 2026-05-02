import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchOneEstablishment } from './establishmentsThunks';
import { fetchReviews, deleteReview } from '../reviews/reviewsThunks';
import { fetchGallery, deleteGalleryImage } from '../gallery/galleryThunks';
import { selectEstablishment, selectSingleLoading } from './establishmentsSelectors';
import { selectReviews } from '../reviews/reviewsSelectors';
import { selectUser } from '../users/usersSelectors';
import { apiURL } from '../../constants';
import ReviewForm from '../reviews/ReviewForm';
import GalleryForm from '../gallery/GalleryForm';

const EstablishmentPage = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();

    const establishment = useAppSelector(selectEstablishment);
    const reviews = useAppSelector(selectReviews);
    const gallery = useAppSelector((state) => state.gallery.items);
    const loading = useAppSelector(selectSingleLoading);
    const user = useAppSelector(selectUser);

    useEffect(() => {
        if (id) {
            dispatch(fetchOneEstablishment(id));
            dispatch(fetchReviews(id));
            dispatch(fetchGallery(id));
        }
    }, [dispatch, id]);

    const removeReview = async (reviewId: string) => {
        if (id && window.confirm('Are you sure you want to delete this review?')) {
            await dispatch(deleteReview({ reviewId, establishmentId: id }));
        }
    };

    const removePhoto = async (photoId: string) => {
        if (window.confirm('Are you sure you want to delete this photo?')) {
            await dispatch(deleteGalleryImage(photoId));
            if (id) dispatch(fetchGallery(id));
        }
    };

    if (loading || !establishment) return <div className="text-center mt-10 text-slate-500">Loading...</div>;

    return (
        <div className="container mx-auto max-w-5xl px-4 py-8">

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-10 border border-slate-100">
                <div className="md:flex">
                    <div className="md:w-1/2 h-[400px]">
                        <img
                            src={`${apiURL}/${establishment.mainImage}`}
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
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Kitchen: <span className="text-slate-700">{establishment.rating.quality.toFixed(1)}</span></p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Service: <span className="text-slate-700">{establishment.rating.service.toFixed(1)}</span></p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">Interior: <span className="text-slate-700">{establishment.rating.interior.toFixed(1)}</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-12">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 underline decoration-slate-200">Gallery</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {gallery.length === 0 ? (
                        <p className="text-slate-400 italic col-span-full text-center py-4">No photos in gallery yet.</p>
                    ) : (
                        gallery.map((photo) => (
                            <div key={photo._id} className="relative aspect-square rounded-2xl overflow-hidden shadow-sm group">
                                <img
                                    src={`${apiURL}/${photo.image}`}
                                    className="w-full h-full object-cover"
                                    alt="Gallery item"
                                />
                                {user?.role === 'admin' && (
                                    <button
                                        onClick={() => removePhoto(photo._id)}
                                        className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                )}
                            </div>
                        ))
                    )}
                </div>

                {user && <GalleryForm establishmentId={id!} />}
            </div>

            <div className="mb-12">
                <h3 className="text-xl font-bold text-slate-800 mb-6">Leave a Review</h3>
                {user ? (
                    <ReviewForm establishmentId={id!} />
                ) : (
                    <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 text-amber-800 text-center">
                        Please <span className="font-bold">Login</span> to share your experience and rate this place.
                    </div>
                )}
            </div>

            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 italic underline decoration-pink-500">
                    Reviews ({reviews.length})
                </h2>

                {reviews.length === 0 ? (
                    <p className="text-slate-400 italic bg-white p-8 rounded-2xl text-center border border-dashed border-slate-200">
                        No reviews yet. Be the first to rate!
                    </p>
                ) : (
                    reviews.map((review) => (
                        <div key={review._id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-pink-200 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                                        {review.user.displayName[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-800">{review.user.displayName}</h4>
                                        <p className="text-[10px] text-slate-400 uppercase tracking-tighter">
                                            {new Date(review.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="bg-slate-800 text-white px-3 py-1 rounded-lg text-xs font-black">
                                        ★ {review.overallRating.toFixed(1)}
                                    </span>

                                    {user?.role === 'admin' && (
                                        <button
                                            onClick={() => removeReview(review._id)}
                                            className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white px-3 py-1 rounded-lg text-xs font-bold transition-all border border-red-100"
                                        >
                                            Delete Review
                                        </button>
                                    )}
                                </div>
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed italic">"{review.text}"</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default EstablishmentPage;