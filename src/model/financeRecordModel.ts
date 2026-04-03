import { pool } from "../config/db";

export const createFinanceRecord = async (
    userId: number,
    type: string,
    category: string,
    amount: number,
    description?: string
) => {
    const result = await pool.query(
        `INSERT INTO financial_records
        (user_id, type, category, amount, description)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *`,
        [userId, type, category, amount, description]
    )
    return result.rows[0];
}