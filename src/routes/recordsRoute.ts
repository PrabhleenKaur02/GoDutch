import express from "express";

import { createRecord, fetchRecords } from "../controller/recordsController.js";
import { authMiddleware, AuthRequest } from "../middleware/authMiddleware.js";
import { roleType } from "../middleware/roleAccessMiddleware.js";

const router = express.Router();

// fetch records w/ pagination and filtering
router.get("/", authMiddleware, async (req: AuthRequest, res) => {
    try {
        const records = await fetchRecords(
            req.user!.id,
            req.query
        )

        res.json({
            success: true,
            ...records,
            message: 'Records fetched successfully'
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error instanceof Error ? error.message : 'An error occurred while fetching records'
        })
    }
})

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