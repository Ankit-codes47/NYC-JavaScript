import { Router } from "express";
import notesRouter from "./notes.routes.js";

const indexRouter = Router();

indexRouter.use("/notes", notesRouter);

export default indexRouter;
