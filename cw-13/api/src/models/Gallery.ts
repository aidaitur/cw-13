import mongoose, { Schema } from 'mongoose';

const GallerySchema = new Schema({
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

const Gallery = mongoose.model('Gallery', GallerySchema);
export default Gallery;