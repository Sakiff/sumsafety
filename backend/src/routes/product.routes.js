import express from "express";
import multer from "multer";
import {
  createPost,
  getAllPosts,
  getPostById,
  deletePostById,
  updatePostById,
} from "../controllers/product.controller.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("image"), createPost);
router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.delete("/:id", deletePostById);
router.put("/:id", upload.single("image"), updatePostById);

export default router;
