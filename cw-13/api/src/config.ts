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
        db: 'mongodb://127.0.0.1:27017/coffee_critic',
    },
    googleClientId: process.env.GOOGLE_CLIENT_ID || '564436841631-8vl43ek5iej56acjejnvae9lc7bjhkqu.apps.googleusercontent.com'
};

export default config;