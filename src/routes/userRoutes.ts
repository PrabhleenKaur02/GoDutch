import express from 'express';

import { loginUser, registerUser } from '../controller/userController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleType } from '../middleware/roleAccessMiddleware.js';
import { validateRequest } from '../middleware/validatorMiddleware.js';
import { loginUserSchema, registerUserSchema } from '../validators/userSchema.js';


const router = express.Router();

// POST /register route
router.post('/register', validateRequest(registerUserSchema), async (req, res, next) => {
    try {
        const user = await registerUser(
            req.body.name,
            req.body.email,
            req.body.password
        )

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: user
        })
    } catch (error: any) {
        next(error);
    }
});

// POST /login route
router.post('/login', validateRequest(loginUserSchema) , async(req, res, next) => {
    try {
        const data = await loginUser(
            req.body.email,
            req.body.password
        );

        res.status(200).json({
            success: true,
            message: 'User logged in successfully',
            data
        })
    } catch (error: any) {
        next(error);
    }
})

// Protected route trial
router.get('/me', authMiddleware, roleType('admin'), (req: any, res, next) => {
    res.status(200).json({
        success: true,
        message: 'This is a protected route',
        user: req.user
    });
});

// role based access control route trial
router.get('/admin-test', authMiddleware, roleType('admin'), (req: any, res, next) => {
    res.status(200).json({
        success: true,
        message: 'This is an admin  route',
        user: req.user
    });
});

export default router;