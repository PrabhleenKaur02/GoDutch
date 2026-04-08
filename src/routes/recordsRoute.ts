import express from "express";
import { z } from "zod";

import { createFinancialRecord, 
        deleteFinancialRecord, 
        fetchRecordById, 
        fetchRecords, 
        updateFinancialRecord } from "../controller/recordsController.js";
import { authMiddleware, AuthRequest } from "../middleware/authMiddleware.js";
import { roleType } from "../middleware/roleAccessMiddleware.js";
import { NotFoundError } from "../utils/errors.js";
import { createRecordSchema, updateRecordSchema } from "../validators/recordSchema.js";
import { validateRequest } from "../middleware/validatorMiddleware.js";


const router = express.Router();

const idParamSchema = z.object({
    id: z.string().regex(/^\d+$/, 
    { message: 'Invalid ID format'})
    });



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

// fetch single user record
router.get("/:id", authMiddleware, validateRequest(idParamSchema), async (req: AuthRequest, res) => {
    try {
        const record = await fetchRecordById(
            Number(req.params.id),
            req.user!.id
        )

        res.json({
            success: true,
            data: record,
            message: 'Record fetched successfully'
        })
        } catch (error) {
            if (error instanceof NotFoundError) {
                res.status(404).json({
                    success: false,
                    message: error.message
                })
            } else {
                res.status(500).json({
                    success: false,
                    message: 'An error occurred while fetching the record'
                })
            }
        }
})

// Create records w/ access control to admin and analyst
router.post("/", authMiddleware, roleType('admin', 'analyst'), validateRequest(createRecordSchema),
async (req: AuthRequest, res) => {
    try {
        const data = createRecordSchema.parse(req.body)

        const record = await createFinancialRecord(
            req.user!.id,
            data
        )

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

// update financial records
router.put("/:id", authMiddleware, roleType('admin', 'analyst'), validateRequest(updateRecordSchema) ,
async (req: AuthRequest, res) => {
    try {
        const record = await updateFinancialRecord(
            Number(req.params.id),
            req.user!.id,
            req.body
        )

        res.json({
            success: true,
            data: record,
            message: 'Record updated successfully'
        })
    } catch (error) {
        if (error instanceof NotFoundError) {
            res.json({
                success: false,
                message: error.message
            })
        } else {
            res.status(500).json({
                success: false,
                message: 'An error occurred while updating the record'
            
            })
        }
    }
}
)

// delete records
router.delete("/:id", authMiddleware, roleType('admin', 'analyst'), async (req: AuthRequest, res) => {
    try {
        const record = await deleteFinancialRecord(
            Number(req.params.id),
            req.user!.id
        )

        res.json({
            success: true,
            data: record,
            message: 'Record deleted successfully'
        })

    }
    catch (error) {
        if (error instanceof NotFoundError) {
            res.json({
                success: false,
                message: error.message
            })
        } else {
            res.json({
                success: false,
                message: 'An error occurred while deleting the record'
            })  
        }
    }
})


export default router;