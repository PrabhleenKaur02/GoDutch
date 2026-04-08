import { Request, Response, NextFunction } from "express"
import { ZodSchema, z} from "zod"

import { AppError } from "../utils/errors.js"


export const validateRequest = (schema: ZodSchema<any>,
    source: 'body' | 'query' | 'params' = 'body'
) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse(req[source])
            next()
        } catch (error: any) {
            return next(new AppError(error.errors[0].message, 400))
        }
        }
    }