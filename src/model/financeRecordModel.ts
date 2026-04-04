import { pool } from "../config/db.js";

// create new financial record model function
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


interface GetRecordsParams {
    userId: number;
    type?: string;
    category?: string;
    from?: string;
    to?: string;
    limit: number;
    offset: number;
}

// get records model function w/ pagination and filtering
export const getRecords = async (params: GetRecordsParams) => {
    const {
        userId,
        type,
        category,
        from,
        to,
        limit,
        offset
        } = params;

    let query = `
        SELECT * FROM financial_records
        WHERE user_id = $1
        AND deleted_at IS NULL
        `;

    const values: any[] = [userId];
    let index = 2;

    if (type) {
        query += ` AND type = $${index++}`;
        values.push(type);
    }

    if (category) {
        query += ` AND category = $${index++}`;
        values.push(category);
    }

    if (from) {
        query += ` AND created_at >= $${index++}`;
        values.push(from);
    }

    if (to) {
        query += ` AND created_at <= $${index++}`;
        values.push(to);
    }

    const countQuery = `SELECT COUNT(*) FROM (${query})`;
    const countResult = await pool.query(countQuery, values);
    const totalCount = Number(countResult.rows[0].count);

    const dataQuery = `
    SELECT * ${query}
    ORDER BY created_at DESC
    LIMIT $${index++} OFFSET $${index++}
    `;

    const dataValues = [...values, limit, offset];
    const dataResult = await pool.query(dataQuery, dataValues);

    return {
        data: dataResult.rows,
        totalCount
    };

};