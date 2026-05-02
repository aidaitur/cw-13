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