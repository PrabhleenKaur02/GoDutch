import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/authMiddleware.js';

export const roleType = (...allowedRoles: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        const user = req.user;

        if (!user) {
            return res.status(401).json({
                message: 'Unauthorized'
            })
        }
        console.log(`User Id and Role: ${user.id},
            ${user.role}`)
        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({
                message: 'Forbidden: Access denied'
            })
        }

        next()
    }

};