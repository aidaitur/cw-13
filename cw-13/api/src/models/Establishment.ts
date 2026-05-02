import mongoose, { Schema } from 'mongoose';
import { EstablishmentFields } from "../types";

const EstablishmentSchema = new Schema<EstablishmentFields>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    mainImage: {
        type: String,
        required: true,
    },
    reviewsCount: {
        type: Number,
        default: 0,
    },
    rating: {
        overall: { type: Number, default: 0 },
        quality: { type: Number, default: 0 },
        service: { type: Number, default: 0 },
        interior: { type: Number, default: 0 },
    },
}, {
    timestamps: true,
});

const Establishment = mongoose.model<EstablishmentFields>('Establishment', EstablishmentSchema);
export default Establishment;