import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createReview, fetchReviews } from './reviewsThunks';
import { selectReviewCreateLoading } from './reviewsSelectors';
import { fetchOneEstablishment } from '../establishments/establishmentsThunks';

interface Props {
    establishmentId: string;
}

const ReviewForm: React.FC<Props> = ({ establishmentId }) => {
    const dispatch = useAppDispatch();
    const loading = useAppSelector(selectReviewCreateLoading);

    const [form, setForm] = useState({
        text: '',
        ratingQuality: 5,
        ratingService: 5,
        ratingInterior: 5,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === 'text' ? value : parseInt(value)
        }));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
                await dispatch(createReview({
                establishment: establishmentId,
                text: form.text,
                ratingQuality: form.ratingQuality,
                ratingService: form.ratingService,
                ratingInterior: form.ratingInterior,
            })).unwrap();

            await dispatch(fetchReviews(establishmentId));
            await dispatch(fetchOneEstablishment(establishmentId));

            setForm({ text: '', ratingQuality: 5, ratingService: 5, ratingInterior: 5 });
        } catch (error) {
               console.error("Failed to post review", error);
        }
    };

    return (
        <form onSubmit={onSubmit} className="bg-slate-50 p-6 rounded-3xl border border-slate-200 mb-10">
            <h3 className="text-xl font-black mb-4 uppercase italic tracking-tighter text-slate-800">
                Leave a Review
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Kitchen (1-5)</label>
                    <input
                        type="number"
                        name="ratingQuality"
                        min="1"
                        max="5"
                        value={form.ratingQuality}
                        onChange={handleChange}
                        className="w-full p-2 rounded-lg border border-slate-300 outline-none focus:border-pink-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Service (1-5)</label>
                    <input
                        type="number"
                        name="ratingService"
                        min="1"
                        max="5"
                        value={form.ratingService}
                        onChange={handleChange}
                        className="w-full p-2 rounded-lg border border-slate-300 outline-none focus:border-pink-500"
                        required
                    />
                </div>

                <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Interior (1-5)</label>
                    <input
                        type="number"
                        name="ratingInterior"
                        min="1"
                        max="5"
                        value={form.ratingInterior}
                        onChange={handleChange}
                        className="w-full p-2 rounded-lg border border-slate-300 outline-none focus:border-pink-500"
                        required
                    />
                </div>
            </div>

            <textarea
                name="text"
                value={form.text}
                onChange={handleChange}
                placeholder="Share your experience..."
                className="w-full p-4 rounded-xl border border-slate-300 mb-4 h-32 outline-none focus:border-pink-500 transition-all"
                required
            />

            <button
                type="submit"
                disabled={loading}
                className="bg-pink-600 text-white px-8 py-3 rounded-full font-bold hover:bg-pink-700 transition-colors disabled:bg-slate-400 shadow-lg shadow-pink-100"
            >
                {loading ? 'Posting...' : 'Post Review'}
            </button>
        </form>
    );
};

export default ReviewForm;