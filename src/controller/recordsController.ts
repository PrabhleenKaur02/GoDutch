import { z } from "zod";

import { createRecordSchema } from "../validators/recordSchema.js"
import { createRecord, getRecords, updateRecord, deleteRecord, getRecordById } from "../model/recordModel.js";
import { NotFoundError } from "../utils/errors.js";

type CreateRecordInput = z.infer<typeof createRecordSchema>;

// Post /records route logic for creating a new financial record
export const createFinancialRecord = async (
    userId: number,
    data: CreateRecordInput
) => {
    const financeRecord = await createRecord(
        userId,
        data.type,
        data.category,
        data.amount,
        data.description
    );
    return financeRecord;

}

// Get /records route logic for fetching financial records with filtering and pagination
export const fetchRecords = async (
    userId: number,
    query: any
) => {
    try {
        const {
            type,
            category,
            from,
            to,
            page = 1,
            limit = 10
        } = query;

        const parsedLimit = Number(limit);
        const parsedPage = Number(page);
        const offset = (parsedPage - 1) * parsedLimit;

        const result = await getRecords({
            userId,
            type,
            category,
            from,
            to,
            limit: parsedLimit,
            offset
        })

        return {
            ...result,
            page: parsedPage,
            limit: parsedLimit
        }
    } catch (error) {
        throw new Error('Failed to fetch records');
    }

};

// GET /records/:id route logic for fetching a single financial record by ID
export const fetchRecordById = async (
    recordId: number, 
    userId: number
) => {
    const record = await getRecordById(recordId, userId);

    if (!record) {
        throw new NotFoundError('Record not found');
    }

    return record;
}

// PUT /records/:id route logic for updating a financial record
export const updateFinancialRecord = async (
    id: number,
    userId: number,
    updates: any
) => {
    const record = await updateRecord(id, userId, updates);

    if (!record) {
        throw new NotFoundError('Record not found');
    }
    return record;
}

// DELETE /records/:id route logic for deleting a financial record
export const deleteFinancialRecord = async (
    id: number, 
    userId: number
) => {
    const record = await deleteRecord(id, userId);

    if (!record) {
        throw new NotFoundError('Record not found');
        } 
        else {
        return record;
    }
}
