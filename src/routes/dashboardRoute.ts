import express from "express"
import { getDashboard } from "../controller/dashboardController.js"
import { authMiddleware, AuthRequest } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/summary", authMiddleware, async (req: AuthRequest, res) => {
    try {
        const data = await getDashboard(
            req.user!.id,
            req.query
        )

        res.json({
            success: true,
            data,
            message: 'Dashboard data fetched successfully'
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error instanceof Error ? error.message : 'An error occurred while fetching dashboard data'
        })
    }
})

export default router;