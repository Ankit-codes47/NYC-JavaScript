import { Router } from "express";
import * as authController from "../controllers/auth.controller.js";

const authRoutes = Router();

authRoutes.post("/register", authController.registerUser);

authRoutes.get("/me", authController.getCurrentUser);

authRoutes.post("/login", authController.loginUser);

export default authRoutes;
