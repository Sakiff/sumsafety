import express from "express";
import multer from "multer";
import {
  createProduct,
  getAllProducts,
  getProductById,
  deleteProductById,
  updateProductById,
  getRandomProducts,
  getProductsByCategory,
} from "../controllers/product.controller.js";
import { verifyToken } from "../middlewares/auth.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("image"), verifyToken, createProduct);
router.get("/", getAllProducts);
router.get("/random", getRandomProducts);
router.get("/category/:category", getProductsByCategory);
router.get("/:id", getProductById);
router.delete("/:id", verifyToken, deleteProductById);
router.put("/:id", upload.single("image"), verifyToken, updateProductById);

export default router;
