import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const rootPath = __dirname;

const config = {
    rootPath,
    publicPath: path.join(rootPath, 'public'),
    uploadPath: path.join(rootPath, 'public', 'uploads'),
    jwtSecret: process.env.JWT_SECRET || 'super_secret_key_123',
    mongoose: {
        db: 'mongodb://127.0.0.1:27017/cocktails',
    },
    googleClientId: process.env.GOOGLE_CLIENT_ID || '573295595666-i1set2t3r0so18gapb3l8fokg0ujvsi4.apps.googleusercontent.com'
};

export default config;