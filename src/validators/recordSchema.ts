import { z } from 'zod';

export const recordTypes = ['income', 'expense'] as const


export const createRecordSchema = z.object({
    type: z.enum(recordTypes, {
        message: "Type must be either 'income' or 'expense'"
    }),

    category: z.string().min(2, { message: "Category must be at least 2 characters long" }),

    amount: z.number().positive({ message: "Amount must be a positive number" }),
    
    description: z.string().optional(),


    created_at: z.date().optional()
})

export const updateRecordSchema = createRecordSchema.partial()

