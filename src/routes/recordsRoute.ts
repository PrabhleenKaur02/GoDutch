import express from "express";

import { createRecord } from "../controller/recordsController";
import { authMiddleware, AuthRequest } from "../middleware/authMiddleware";
import { roleType } from "../middleware/roleAccessMiddleware";

const router = express.Router();

// Create records w/ access control to admin and analyst
router.post("/", authMiddleware, roleType('admin', 'analyst'), 
async (req: AuthRequest, res) => {
    try {
        const { type, category, amount, description} = req.body;

        const record = await createRecord(
            req.user!.id,
            type,
            category,
            amount,
            description
        );

        res.status(201).json({
            success: true,
            data: record,
            message: 'Record created successfully'
        })

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error instanceof Error ? error.message : 'An error occurred while creating the record'
        })
    }
});

export default router;