import { Request, Response, NextFunction } from 'express';

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
    if (!req.body) {
        return res.status(400).json({ error: 'Invalid request body' });
    }
    next();
};