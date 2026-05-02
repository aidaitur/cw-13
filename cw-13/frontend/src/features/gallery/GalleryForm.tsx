import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { uploadPhotos, fetchGallery } from './galleryThunks';
import type {RootState} from '../../app/store';

interface Props {
    establishmentId: string;
}

const GalleryForm: React.FC<Props> = ({ establishmentId }) => {
    const dispatch = useAppDispatch();
    const loading = useAppSelector((state: RootState) => state.gallery.uploadLoading);
    const [files, setFiles] = useState<FileList | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFiles(e.target.files);
        }
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);

        if (!files || files.length === 0) {
            setError('Please select at least one image.');
            return;
        }

        try {
            await dispatch(uploadPhotos({
                establishment: establishmentId,
                images: files
            })).unwrap();

            setFiles(null);
            (e.target as HTMLFormElement).reset();
             dispatch(fetchGallery(establishmentId));
        } catch {
            setError('Could not upload images. Try again.');
        }
    };

    return (
        <form onSubmit={onSubmit} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-10">
            <h3 className="text-xl font-black mb-1 uppercase tracking-tight italic">Add Photos</h3>
            <p className="text-xs text-slate-400 mb-5">You can select up to 10 images</p>

            {error && (
                <div className="mb-4 text-sm text-red-600 font-medium bg-red-50 p-3 rounded-xl border border-red-100">
                    {error}
                </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={onFileChange}
                    className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100 cursor-pointer"
                />

                <button
                    type="submit"
                    disabled={loading || !files}
                    className="bg-slate-800 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-pink-600 transition-colors disabled:bg-slate-300 whitespace-nowrap"
                >
                    {loading ? 'Uploading...' : `Upload ${files ? files.length : ''} photos`}
                </button>
            </div>
        </form>
    );
};

export default GalleryForm;