import { Router } from "express";
import * as notesController from "../controllers/notes.controller.js";

const notesRouter = Router();

/*
 *POST /api/notes
 * @argument req.body.title string
 * @argument req.body.description string
 * @return 201 { message : "Note created successfully"}
 */

notesRouter.post("/", notesController.createNote);

export default notesRouter;
