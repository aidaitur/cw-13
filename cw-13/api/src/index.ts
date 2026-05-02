import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import config from './config';
import usersRouter from "./routers/users";
import establishmentsRouter from "./routers/establishments";
import reviewsRouter from "./routers/reviews";
import galleriesRouter from "./routers/galleries";

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/users', usersRouter);
app.use('/establishments', establishmentsRouter);
app.use('/reviews', reviewsRouter);
app.use('/galleries', galleriesRouter);

const run = async () => {
    await mongoose.connect(config.mongoose.db);

    app.listen(port, () => {
        console.log(`Server started on ${port} port!`);
    });

    process.on('exit', () => {
        mongoose.disconnect();
    });
};

run().catch(console.error);