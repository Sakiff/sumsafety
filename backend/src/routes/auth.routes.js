import express from "express";
import { login, logout } from "../controllers/auth.controller.js";
import { verifyToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);
router.get("/verify-token", verifyToken);

export default router;
