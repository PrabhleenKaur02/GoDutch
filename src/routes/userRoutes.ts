import express from 'express';

import { loginUser, registerUser } from '../controller/userController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';


const router = express.Router();

// POST /register route
router.post('/register', async (req, res) => {
    try {
        const { name, email, password} = req.body;

        const user = await registerUser(name, email, password);

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: user
        })
    } catch (error: any) {
        res.status(400).json({
            success: false,
            message: error.message
        })
        
    }
});

// POST /login route
router.post('/login', async(req, res) => {
    try {
        const { email, password } = req.body;

        const data = await loginUser(email, password);

        res.status(200).json({
            success: true,
            message: 'User logged in successfully',
            data
        })
    } catch (error: any) {
        res.status(401).json({
            success: false,
            message: error.message
        })
    }
})

// Protected route
router.get('/protected', authMiddleware, (req: any, res) => {
    res.status(200).json({
        success: true,
        message: 'This is a protected route',
        user: req.user
    });
});

// role based access control route
router.get('/admin', authMiddleware, (req: any, res) => {
    res.status(200).json({
        success: true,
        message: 'This is an admin  route',
        user: req.user
    });
});

export default router;