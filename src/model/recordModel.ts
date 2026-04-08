import { pool } from "../config/db.js";

// create new financial record model function
export const createRecord = async (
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

    const countQuery = `SELECT COUNT(*) FROM (${query}) AS count_query`;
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

// get single record by id model function
export const getRecordById = async (
    id: number, 
    userId: number
) => {
        const result = await pool.query(
            `SELECT * FROM financial_records
            WHERE id = $1 
            AND user_id = $2 AND deleted_at IS NULL`,
            [id, userId]
        )

        return result.rows[0]
    }

// update record model function
export const updateRecord = async (
    id: number,
    userId: number,
    updates: any
) => {
        const fields = []
        const values = []
        let index = 1

        for (const key in updates) {
            fields.push(`${key} = $${index++}`)
            values.push(updates[key])
        }

        values.push(id, userId)

        const query = `
            UPDATE financial_records
            SET ${fields.join(', ')}
            WHERE id = $${index++} AND user_id = $${index}
            RETURNING *
        `

        const result = await pool.query(query, values)

        return result.rows[0]
    }

// delete record model function
export const deleteRecord = async (
    id: number, 
    userId: number
) => {
        const result = await pool.query(
            `UPDATE financial_records
            SET deleted_at = NOW()
            WHERE id = $1 AND user_id = $2
            RETURNING *`,
            [id, userId]
        )

        return result.rows[0]
    }