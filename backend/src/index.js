import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import productRoutes from "./routes/product.routes.js";
import authRoutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin:
      process.env.NODE_ENV === "development"
        ? "http://localhost:5173"
        : "https://sumtekstil.az",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

app.get("/_ping", (req, res) => {
  res.status(200).send("alive");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server port ${PORT}-da işləyir`));
  })
  .catch((err) => console.error("DB bağlantı xətası:", err));
