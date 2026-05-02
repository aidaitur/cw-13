import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createEstablishment } from './establishmentsThunks';
import { selectCreateLoading } from './establishmentsSelectors';
import { selectUser } from '../users/usersSelectors';

const AddEstablishment = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useAppSelector(selectUser);
    const isSubmitting = useAppSelector(selectCreateLoading);

    const [form, setForm] = useState({
        title: '',
        description: '',
        mainImage: null as File | null,
        agreement: false,
    });

    const [error, setError] = useState<string | null>(null);

    if (!user) {
    return <div className="text-center mt-10">Access Denied</div>;
    }

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setForm(prev => ({ ...prev, mainImage: e.target.files![0] }));
        }
    };

    const onCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(prev => ({ ...prev, agreement: e.target.checked }));
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);

        if (!form.agreement) {
            setError('You must agree to the terms before submitting.');
            return;
        }

        if (!form.mainImage) {
            setError('Please upload an image for the establishment.');
            return;
        }

        try {
            await dispatch(createEstablishment({
                title: form.title,
                description: form.description,
                mainImage: form.mainImage,
                agreement: form.agreement
            })).unwrap();
            navigate('/');
        } catch {
            setError('Could not create establishment. Check your inputs.');
        }
    };

    return (
        <div className="container mx-auto max-w-2xl px-4 py-10">
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
                <h1 className="text-3xl font-black text-slate-800 mb-2 uppercase tracking-tighter italic">
                    Add New Place
                </h1>
                <p className="text-slate-400 text-sm mb-8">All fields are required</p>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium">
                        {error}
                    </div>
                )}

                <form onSubmit={onSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Title</label>
                        <input
                            required
                            name="title"
                            value={form.title}
                            onChange={onInputChange}
                            placeholder="Cozy Cafe Name"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Description</label>
                        <textarea
                            required
                            name="description"
                            rows={4}
                            value={form.description}
                            onChange={onInputChange}
                            placeholder="Tell us about this place..."
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Main Image</label>
                        <input
                            required
                            type="file"
                            accept="image/*"
                            onChange={onFileChange}
                            className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100 cursor-pointer"
                        />
                    </div>

                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <p className="text-xs text-slate-500 leading-relaxed mb-4">
                            By submitting this form, you agree that:<br/>
                            • I understand the following information will be submitted to the public domain, and administrators of this site will have full control over the said information.
                        </p>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={form.agreement}
                                onChange={onCheckboxChange}
                                className="w-5 h-5 rounded border-slate-300 text-pink-600 focus:ring-pink-500"
                            />
                            <span className="text-sm font-bold text-slate-700 uppercase tracking-tight">I understand</span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-white shadow-lg transition-all active:scale-95 ${
                            isSubmitting ? 'bg-slate-300' : 'bg-pink-600 hover:bg-pink-700 shadow-pink-200'
                        }`}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit new place'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddEstablishment;