import { createFinanceRecord } from "../model/financeRecordModel";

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