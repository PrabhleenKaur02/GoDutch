import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';
 

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined');
}

interface DecodedTokenPayload extends JwtPayload {
    id: number,
    role: string
}

export interface AuthRequest extends Request {
    user?: {
        id: number,
        role: string
    }
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            message: 'Token not provided or invalid'
        })
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({
            message: 'Token not provided'
        })
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    // runtime validation of decoded token payload
    if (typeof decoded !== 'object' || 
        typeof (decoded as any).id !== 'number' ||
        typeof (decoded as any).role !== 'string'
    ) {
        return res.status(401).json({
            message: 'Invalid token payload'
        })
    }

    const payload = decoded as DecodedTokenPayload;

    req.user = {
        id: payload.id,
        role: payload.role
    }

    next()
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid token'
        })
    }
}