import {Router, Response} from 'express';
import {validate} from '../middlewares/validate';
import { createUserSchema, listUsersQuerySchema, CreateUserDto, ListUsersQuery } from '../schemas/users.schema';
import {createUser, listUsers, getUserById, User} from '../services/users.service';
import {TypedRequest, TypedRequestBody, TypedRequestQuery} from "../types/http";

const router = Router();

/** POST /api/uers -> create user  */
router.post (
    "/", 
    validate(createUserSchema, "body"), 
    (req:TypedRequestBody<CreateUserDto>, res: Response) => {
        const {name, role} = req.body;
        const user = createUser(name, role);
        return res.status(201).json({data:user});
    }
)

/** GET /api/users -> list users with optional ?limit= */
router.get("/", (req, res) => {
    const parsed = listUsersQuerySchema.safeParse(req.query);
    if (!parsed.success) {
        return res.status(400).json({message: "Validation failed", errors: parsed.error.issues});
    }
    const {limit} = parsed.data;
    return res.json({data: listUsers(limit ?? 50)});
} )

router.get(
    "/:id", 
    (req: TypedRequest<{id:string}, unknown, unknown>, res:Response) => {
        const id = Number(req.params.id);
        if (Number.isNaN(id)) return res.status(400).json({error: "Users not found"});
           const user = getUserById(id); 
        if (!user) return res.status(404).json({error: "User not found"});
        return res.status(200).json({data: user as User});
    }
)

export default router;