import express from 'express';
import { imagesUpload } from "../multer";
import auth, { RequestWithUser } from "../middleware/auth";
import permit from "../middleware/permit";
import Gallery from "../models/Gallery";

const galleriesRouter = express.Router();

galleriesRouter.get('/:id', async (req, res, next) => {
    try {
        const photos = await Gallery.find({establishment: req.params.id}).populate('user', 'displayName');
        res.send(photos);
    } catch (e) {
        next(e);
    }
});

galleriesRouter.post('/', auth, imagesUpload.single('image'), async (req, res, next) => {
    try {
        const userReq = req as RequestWithUser;

        if (!req.file) {
            return res.status(400).send({ error: 'Image is required' });
        }

        const photo = new Gallery({
            user: userReq.user._id,
            establishment: req.body.establishment,
            image: req.file.filename,
        });

        await photo.save();
        res.send(photo);
    } catch (e) {
        next(e);
    }
});

galleriesRouter.delete('/:id', auth, permit('admin'), async (req, res, next) => {
    try {
        const result = await Gallery.deleteOne({_id: req.params.id});
        if (result.deletedCount === 0) return res.status(404).send({error: 'Not found'});
        res.send({message: 'Photo deleted'});
    } catch (e) {
        next(e);
    }
});

export default galleriesRouter;