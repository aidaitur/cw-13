import mongoose, { Schema } from 'mongoose';
import { GalleryFields } from "../types";

const GallerySchema = new Schema<GalleryFields>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    establishment: {
        type: Schema.Types.ObjectId,
        ref: 'Establishment',
        required: true,
    },
    image: {
        type: String,
        required: true,
    }
}, {
    timestamps: true,
});

const Gallery = mongoose.model<GalleryFields>('Gallery', GallerySchema);
export default Gallery;