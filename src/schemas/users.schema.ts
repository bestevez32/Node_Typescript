import {z} from "zod";

export const createUserSchema = z.object({
    name: z.string().min(1, "name is required"),
    role: z.enum(["admin", "user"]).default("user")
});

export type CreateUserDto = z.infer<typeof createUserSchema>;

// z.infer<typeof createUserSchema> is the same as writing type CreateUserDTO = {name:string; role: "admin" | "user"}

// ** GET /api/users?limit=... */
export const listUsersQuerySchema = z.object({
    limit: z.coerce.number().int().min(1).max(100).optional()
})

export type ListUsersQuery = z.infer<typeof listUsersQuerySchema>;