import { pool } from "../config/db.js";

export const getDashboardData = async (
    userId: number,
    from?: string,
    to?: string
) => {
    try {
        let dateFilter = ""

        const values: any[] = [userId]
        let index = 2

        if (from) {
            dateFilter += ` AND created_at >= $${index++}`
            values.push(from)
        }

        if (to) {
            dateFilter += ` AND created_at <= $${index++}`
            values.push(to)
        }

        // total income & expenses
        const totalQuery = `
            SELECT
                SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS total_income,
                SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS total_expense
                FROM financial_records
                WHERE user_id = $1
                AND deleted_at IS NULL
                ${dateFilter}
        `;

        const categoryQuery = `
            SELECT category, SUM(amount) as total
            FROM financial_records
            WHERE user_id = $1
            AND deleted_at IS NULL
            ${dateFilter}
            GROUP BY category
            ORDER BY total DESC
            LIMIT 5
        `;

        // monthly breakdown for income and expense
        const monthlyQuery = `
            SELECT
            TO_CHAR(created_at, 'YYYY-MM') AS month,
            SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END) AS income,
            SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END) AS expense
            FROM financial_records
            WHERE user_id = $1
            AND deleted_at IS NULL
            ${dateFilter}
            GROUP BY month
            ORDER BY month ASC
        `;

        const [totalQuery_Result, categoryQuery_Result, monthlyQuery_Result] = await Promise.all([
            pool.query(totalQuery, values),
            pool.query(categoryQuery, values),
            pool.query(monthlyQuery, values)
        ])

        return {
            totals: totalQuery_Result.rows[0],
            topCategories: categoryQuery_Result.rows,
            monthlyBreakdown: monthlyQuery_Result.rows
        }

    } catch (error) {
        throw new Error("Error fetching dashboard data");
    }
}