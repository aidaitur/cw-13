import { NextFunction, Request, Response } from "express";
import { RequestWithUser } from "./auth";

const permit = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const userReq = req as RequestWithUser;

        if (!userReq.user || !roles.includes(userReq.user.role)) {
            return res.status(403).send({ message: "Forbidden" });
        }

        next();
    };
};

export default permit;