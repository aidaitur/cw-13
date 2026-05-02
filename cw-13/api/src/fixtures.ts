import mongoose from 'mongoose';
import config from './config';
import User from './models/User';
import Establishment from './models/Establishment';
import jwt from 'jsonwebtoken';

const run = async () => {
    await mongoose.connect(config.mongoose.db);
    const db = mongoose.connection;

    try {
        await db.dropCollection('users');
        await db.dropCollection('establishments');
        await db.dropCollection('reviews');
        await db.dropCollection('galleries');
    } catch (e) {
        console.log('Collections not found, skipping drop...');
    }

    const adminToken = jwt.sign({ role: 'admin' }, 'secret_key');

    const admin = new User({
        email: 'admin@critic.com',
        displayName: 'System Admin',
        password: '123',
        role: 'admin',
        token: adminToken
    });
    await admin.save();

    const userToken = jwt.sign({ role: 'user' }, 'secret_key');

    const user = new User({
        email: 'user@test.com',
        displayName: 'John Doe',
        password: '123',
        role: 'user',
        token: userToken
    });
    await user.save();

    await Establishment.create([
        {
            user: admin._id,
            title: "Cofe-n-Cake",
            description: "Best coffee in the city center with amazing atmosphere.",
            mainImage: "fixtures/cafe1.jpg",
            rating: { overall: 5, quality: 5, service: 5, interior: 5 }
        },
        {
            user: user._id,
            title: "Burger Joint",
            description: "Juicy burgers and craft beer.",
            mainImage: "fixtures/burger.jpg",
            rating: { overall: 4, quality: 4, service: 4, interior: 4 }
        }
    ]);

    console.log('Fixtures loaded successfully!');
    await mongoose.disconnect();
};

run().catch(console.error);