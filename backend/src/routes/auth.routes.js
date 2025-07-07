import express from "express";
import {
  changePassword,
  login,
  logout,
} from "../controllers/auth.controller.js";
import { verifyToken } from "../middlewares/auth.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", logout);
router.post("/change-password", verifyToken, changePassword);

router.get("/verify-token", verifyToken, (req, res) => {
  res.json({ message: "Token doğrulandı", admin: req.admin });
});

export default router;
