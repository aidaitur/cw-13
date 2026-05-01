import express from "express";
import { OAuth2Client } from 'google-auth-library';
import crypto from 'crypto';
import User from "../models/User";
import auth from "../middleware/auth";
import { imagesUpload } from "../multer";
import config from "../config";

const usersRouter = express.Router();
const client = new OAuth2Client(config.googleClientId);

usersRouter.post("/", imagesUpload.single('avatar'), async (req, res, next) => {
    try {
        const { email, password, displayName, role } = req.body;

        const user = new User({
            email,
            password,
            displayName,
            role: role || 'user',
            avatar: req.file ? req.file.filename : null,
        });

        user.generateAuthToken();
        await user.save();

        res.send({ message: "User registered successfully", user });
    } catch (e: unknown) {
        if (e instanceof Error && e.name === "ValidationError") {
            return res.status(400).send(e);
        }
        next(e);
    }
});

usersRouter.post("/google", async (req, res, next) => {
    try {
        const ticket = await client.verifyIdToken({
            idToken: req.body.credential,
            audience: config.googleClientId,
        });

        const payload = ticket.getPayload();

        if (!payload) {
            return res.status(400).send({ error: "Google login failed!" });
        }

        const email = payload.email;
        const googleId = payload.sub;
        const displayName = payload.name;
        const avatar = payload.picture;

        if (!email) {
            return res.status(400).send({ error: "Email not found in Google account" });
        }

        let user = await User.findOne({ googleId });

        if (!user) {
            user = await User.findOne({ email });
        }

        if (!user) {
            user = new User({
                email,
                password: crypto.randomUUID(),
                displayName: displayName || "Google User",
                googleId,
                avatar,
                role: 'user',
            });
        } else {

            user.googleId = googleId;
        }

        user.generateAuthToken();
        await user.save();

        return res.send({ message: "Login successful", user });
    } catch (e) {
        next(e);
    }
});

usersRouter.post("/sessions", async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).send({ error: "Email not found" });
        }

        const isMatch = await user.checkPassword(password);
        if (!isMatch) {
            return res.status(400).send({ error: "Invalid password" });
        }

        user.generateAuthToken();
        await user.save();

        res.send({ message: "Logged in successfully", user });
    } catch (e) {
        next(e);
    }
});

usersRouter.get("/secret", auth, async (_req, res, next) => {
    try {
        const users = await User.find();
        res.send(users);
    } catch (e) {
        next(e);
    }
});

export default usersRouter;