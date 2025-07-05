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
  searchProducts,
} from "../controllers/product.controller.js";
import { verifyToken } from "../middlewares/auth.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.array("images", 5), verifyToken, createProduct);
router.get("/", getAllProducts);
router.get("/random", getRandomProducts);
router.get("/search", searchProducts);
router.get("/category/:category", getProductsByCategory);
router.get("/:id", getProductById);
router.delete("/:id", verifyToken, deleteProductById);
router.put("/:id", upload.array("images", 5), verifyToken, updateProductById);

export default router;
