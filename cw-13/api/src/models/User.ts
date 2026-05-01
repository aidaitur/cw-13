import mongoose, { HydratedDocument, Model } from "mongoose";
import jwt from "jsonwebtoken";
import argon2 from "argon2";
import config from "../config";
import { UserFields } from "../types";

interface UserMethods {
    checkPassword: (password: string) => Promise<boolean>;
    generateAuthToken: () => void;
}

type UserModel = Model<UserFields, {}, UserMethods>;

const Schema = mongoose.Schema;

const UserSchema = new Schema<UserFields, UserModel, UserMethods>({
    email: {
        type: String,
        required: true,
        unique: true,
    },
    displayName: {
        type: String,
        required: true,
    },
    avatar: {
        type: String,

    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
        enum: ['user', 'admin'],
        default: 'user',
    },
    token: {
        type: String,
        required: true,
    },
    googleId: String,
});

UserSchema.path('email').validate({
    validator: async function (value: string) {
        if (!this.isModified('email')) return true;
        const user = await mongoose.model('User').findOne({ email: value });
        return !user;
    },
    message: 'This email is already registered.'
});

UserSchema.methods.generateAuthToken = function (this: HydratedDocument<UserFields>) {
    this.token = jwt.sign(
        { _id: this._id },
        config.jwtSecret,
        { expiresIn: '1d' }
    );
};

UserSchema.methods.checkPassword = function (this: HydratedDocument<UserFields>, password: string) {
    return argon2.verify(this.password, password);
};

UserSchema.pre('save', async function (this: HydratedDocument<UserFields>) {
    if (!this.isModified('password')) return;

    this.password = await argon2.hash(this.password, {
        type: argon2.argon2id,
        memoryCost: 2 ** 16,
        timeCost: 3,
    });
});

UserSchema.set('toJSON', {
    transform: (_doc, ret) => {
        const { password, ...userWithoutPassword } = ret;
        return userWithoutPassword;
    }
});

const User = mongoose.model<UserFields, UserModel>('User', UserSchema);
export default User;