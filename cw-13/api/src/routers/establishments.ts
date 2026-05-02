import express from 'express';
import Establishment from "../models/Establishment";
import Review from "../models/Review";
import Gallery from "../models/Gallery"; // Импортируем модель галереи

const establishmentsRouter = express.Router();

// GET /establishments - Получение всех заведений со счетчиками
establishmentsRouter.get('/', async (_req, res, next) => {
    try {
        const establishments = await Establishment.find().lean();

        // Добавляем счетчики отзывов и фото для каждого заведения
        const establishmentsWithCounts = await Promise.all(
            establishments.map(async (est) => {
                const reviewsCount = await Review.countDocuments({ establishment: est._id });
                const photosCount = await Gallery.countDocuments({ establishment: est._id });

                return {
                    ...est,
                    reviewsCount,
                    photosCount,
                };
            })
        );

        res.send(establishmentsWithCounts);
    } catch (e) {
        next(e);
    }
});

// GET /establishments/:id - Получение одного заведения (тоже со счетчиками)
establishmentsRouter.get('/:id', async (req, res, next) => {
    try {
        const establishment = await Establishment.findById(req.params.id).lean();

        if (!establishment) {
            return res.status(404).send({ error: 'Establishment not found' });
        }

        const reviewsCount = await Review.countDocuments({ establishment: establishment._id });
        const photosCount = await Gallery.countDocuments({ establishment: establishment._id });

        res.send({
            ...establishment,
            reviewsCount,
            photosCount,
        });
    } catch (e) {
        next(e);
    }
});

export default establishmentsRouter;