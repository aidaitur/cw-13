import mongoose, { Schema } from 'mongoose';
import { ReviewFields } from "../types";

const ReviewSchema = new Schema<ReviewFields>({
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
    text: {
        type: String,
        required: true,
    },
    ratingQuality: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    ratingService: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    ratingInterior: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    overallRating: {
        type: Number,
        required: true,
    }
}, {
    timestamps: true,
});


const Review = mongoose.model<ReviewFields>('Review', ReviewSchema);
export default Review;