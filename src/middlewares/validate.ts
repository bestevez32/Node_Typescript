import {NextFunction, Request, Response} from "express";
import {ZodType} from "zod";

export const validate = (schema: ZodType, location: "body" | "query" = "body") => (req: Request, res: Response, next: NextFunction) => {
    const data = location === "body" ? req.body : req.query;
    const result = schema.safeParse(data);
    if (!result.success) {
        return res.status(400).json({message: "Validation Failed", errors: result.error.issues});
    }

    if(location === "body") req.body = result.data;
    else req.query = result.data as any;
    
    next();
};