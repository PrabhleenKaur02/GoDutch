import express from 'express';

import { loginUser, registerUser } from '../controller/userController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { roleType } from '../middleware/roleAccessMiddleware.js';


const router = express.Router();

// POST /register route
router.post('/register', async (req, res, next) => {
    try {
        const { name, email, password} = req.body;

        const user = await registerUser(name, email, password);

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
router.post('/login', async(req, res, next) => {
    try {
        const { email, password } = req.body;

        const data = await loginUser(email, password);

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