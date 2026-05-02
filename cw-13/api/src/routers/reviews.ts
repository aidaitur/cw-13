import express from 'express';
import auth, { RequestWithUser } from "../middleware/auth";
import permit from "../middleware/permit";
import Review from "../models/Review";
import Establishment from "../models/Establishment";

const reviewsRouter = express.Router();

const updateEstablishmentRating = async (establishmentId: string) => {
    const reviews = await Review.find({ establishment: establishmentId });

    if (reviews.length === 0) {
        await Establishment.findByIdAndUpdate(establishmentId, {
            rating: { overall: 0, quality: 0, service: 0, interior: 0 }
        });
        return;
    }

    const count = reviews.length;
    const sumQ = reviews.reduce((acc, r) => acc + r.ratingQuality, 0);
    const sumS = reviews.reduce((acc, r) => acc + r.ratingService, 0);
    const sumI = reviews.reduce((acc, r) => acc + r.ratingInterior, 0);

    const avgQ = Math.round((sumQ / count) * 10) / 10;
    const avgS = Math.round((sumS / count) * 10) / 10;
    const avgI = Math.round((sumI / count) * 10) / 10;

    const overall = Math.round(((avgQ + avgS + avgI) / 3) * 10) / 10;

    await Establishment.findByIdAndUpdate(establishmentId, {
        rating: {
            overall,
            quality: avgQ,
            service: avgS,
            interior: avgI
        }
    });
};

reviewsRouter.get('/', async (req, res, next) => {
    try {
        const query = req.query.establishment ? { establishment: req.query.establishment as string } : {};
        const reviews = await Review.find(query).populate('user', 'displayName').sort({ createdAt: -1 });
        res.send(reviews);
    } catch (e) {
        next(e);
    }
});

reviewsRouter.post('/', auth, async (req, res, next) => {
    try {
        const userReq = req as RequestWithUser;
        const { establishment, text, ratingQuality, ratingService, ratingInterior } = req.body;

        const overallRating = Math.round(((Number(ratingQuality) + Number(ratingService) + Number(ratingInterior)) / 3) * 10) / 10;

        const review = new Review({
            user: userReq.user._id,
            establishment,
            text,
            ratingQuality: Number(ratingQuality),
            ratingService: Number(ratingService),
            ratingInterior: Number(ratingInterior),
            overallRating
        });

        await review.save();
        await updateEstablishmentRating(establishment);

        res.send(review);
    } catch (e: any) {
        if (e.code === 11000) return res.status(400).send({error: 'You already left a review'});
        next(e);
    }
});

reviewsRouter.delete('/:id', auth, permit('admin'), async (req, res, next) => {
    try {
        const review = await Review.findById(req.params.id);
        if (!review) return res.status(404).send({error: 'Not found'});

        await review.deleteOne();
        await updateEstablishmentRating(review.establishment.toString());

        res.send({message: 'Review deleted and rating updated'});
    } catch (e) {
        next(e);
    }
});

export default reviewsRouter;