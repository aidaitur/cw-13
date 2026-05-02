import { Types } from "mongoose";

export interface UserFields {
    _id: Types.ObjectId;
    email: string;
    displayName: string;
    password: string;
    role: 'user' | 'admin';
    token: string;
    avatar?: string | null;
    googleId?: string;
}

export interface EstablishmentFields {
    _id: Types.ObjectId;
    user: Types.ObjectId;
    title: string;
    description: string;
    mainImage: string;
    reviewsCount: number;
    rating: {
        overall: number;
        quality: number;
        service: number;
        interior: number;
    };
}

export interface ReviewFields {
    _id: Types.ObjectId;
    user: Types.ObjectId;
    establishment: Types.ObjectId;
    text: string;
    ratingQuality: number;
    ratingService: number;
    ratingInterior: number;
    overallRating: number;
}

export interface GalleryFields {
    _id: Types.ObjectId;
    user: Types.ObjectId;
    establishment: Types.ObjectId;
    image: string;
}