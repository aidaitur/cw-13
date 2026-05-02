import express from 'express';
import { imagesUpload } from "../multer";
import auth, { RequestWithUser } from "../middleware/auth";
import Gallery from "../models/Gallery";

const galleriesRouter = express.Router();

galleriesRouter.post('/', auth, imagesUpload.array('images', 10), async (req, res, next) => {
    try {
        const userReq = req as RequestWithUser;
        const files = req.files as Express.Multer.File[];

        if (!files || files.length === 0) {
            return res.status(400).send({ error: 'No images uploaded' });
        }

        const galleryPromises = files.map(file => {
            const newPhoto = new Gallery({
                user: userReq.user._id,
                establishment: req.body.establishment,
                image: 'uploads/' + file.filename,
            });
            return newPhoto.save();
        });

        const savedPhotos = await Promise.all(galleryPromises);
        res.send(savedPhotos);
    } catch (e) {
        next(e);
    }
});

galleriesRouter.get('/:id', async (req, res, next) => {
    try {
        const photos = await Gallery.find({ establishment: req.params.id });
        res.send(photos);
    } catch (e) {
        next(e);
    }
});

export default galleriesRouter;