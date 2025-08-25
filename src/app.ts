import express from "express";
import usersRouter from "./routes/users.route";
import {errorHandler, notFound} from "./middlewares/error";

const app = express();
app.use(express.json());

// health check
app.get("/health", (req, res) => res.status(200).json({ok: true}));

app.use("/api/users", usersRouter);

// 404 + error
app.use(notFound);
app.use(errorHandler); 

export default app;