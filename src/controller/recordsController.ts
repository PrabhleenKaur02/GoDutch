import { createFinanceRecord, getRecords } from "../model/financeRecordModel.js";

// Post /records route logic for creating a new financial record
export const createRecord = async (
    userId: number,
    type: string,
    category: string,
    amount: number,
    description: string
) => {
    if (!['income', 'expense'].includes(type)) {
        throw new Error('Invalid record type');
    }

    if (amount <= 0) {
        throw new Error('Amount must be greater than zero');
    }
    const financeRecord = await createFinanceRecord(
        userId,
        type,
        category,
        amount,
        description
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