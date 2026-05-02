import express from 'express';
import { imagesUpload } from "../multer";
import auth, { RequestWithUser } from "../middleware/auth";
import permit from "../middleware/permit";
import Establishment from "../models/Establishment";
import Review from "../models/Review";
import Gallery from "../models/Gallery";

const establishmentsRouter = express.Router();

establishmentsRouter.get('/', async (_req, res, next) => {
    try {
        const establishments = await Establishment.find();
        res.send(establishments);
    } catch (e) {
        next(e);
    }
});

establishmentsRouter.get('/:id', async (req, res, next) => {
    try {
        const establishment = await Establishment.findById(req.params.id);
        if (!establishment) return res.status(404).send({error: 'Not found'});
        res.send(establishment);
    } catch (e) {
        next(e);
    }
});

establishmentsRouter.post('/', auth, imagesUpload.single('mainImage'), async (req, res, next) => {
    try {
        const userReq = req as RequestWithUser;

        if (req.body.agreement !== 'true') {
            return res.status(400).send({error: 'You must agree to the terms'});
        }

        if (!req.body.title || !req.body.description) {
            return res.status(400).send({error: 'Title and description are required'});
        }

        const establishment = new Establishment({
            user: userReq.user._id,
            title: req.body.title,
            description: req.body.description,
            mainImage: req.file ? 'uploads/' + req.file.filename : null,
        });

        await establishment.save();
        res.send(establishment);
    } catch (e) {
        next(e);
    }
});

establishmentsRouter.delete('/:id', auth, permit('admin'), async (req, res, next) => {
    try {

        const establishment = await Establishment.findById(req.params.id);
        if (!establishment) {
            return res.status(404).send({error: 'Establishment not found'});
        }

        await Establishment.deleteOne({_id: req.params.id});

        await Review.deleteMany({establishment: req.params.id});

        await Gallery.deleteMany({establishment: req.params.id});

        res.send({message: 'Establishment and all related data (reviews/gallery) deleted successfully'});
    } catch (e) {
        next(e);
    }
});

export default establishmentsRouter;