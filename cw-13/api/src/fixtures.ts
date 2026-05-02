import mongoose from 'mongoose';
import config from './config';
import User from './models/User';
import Establishment from './models/Establishment';
import crypto from 'crypto';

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

    const [admin, user] = await User.create([
        {
            email: 'admin@critic.com',
            displayName: 'System Admin',
            password: '123',
            role: 'admin',
            token: crypto.randomUUID(),
        },
        {
            email: 'user@test.com',
            displayName: 'John Doe',
            password: '123',
            role: 'user',
            token: crypto.randomUUID(),
        }
    ]);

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