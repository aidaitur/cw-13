export interface LoginMutation {
    email: string;
    password: string;
}

export interface RegisterMutation {
    email: string;
    password: string;
    displayName: string;
    avatar: File | null;
}

export interface ValidationError {
    errors: Record<string, { message: string }>;
}

export interface GlobalError {
    error: string;
}

export interface User {
    _id: string;
    email: string;
    displayName: string;
    role: 'user' | 'admin';
    token: string;
    avatar?: string | null;
}

export interface Establishment {
    _id: string;
    user: string;
    title: string;
    description: string;
    mainImage: string;
    rating: {
        overall: number;
        quality: number;
        service: number;
        interior: number;
    };
    reviewsCount: number;
    photosCount: number;
}

export interface EstablishmentMutation {
    title: string;
    description: string;
    mainImage: File | null;
    agreement: boolean;
}

export interface Review {
    _id: string;
    user: { _id: string; displayName: string };
    establishment: string;
    text: string;
    ratingQuality: number;
    ratingService: number;
    ratingInterior: number;
    overallRating: number;
    createdAt: string;
}

export interface ReviewMutation {
    establishment: string;
    text: string;
    ratingQuality: number;
    ratingService: number;
    ratingInterior: number;
}

export interface GalleryPhoto {
    _id: string;
    user: { _id: string; displayName: string };
    establishment: string;
    image: string;
    createdAt: string;
}

export interface GalleryMutation {
    establishment: string;
    images: FileList;
}