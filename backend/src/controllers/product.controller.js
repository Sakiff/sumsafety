import Product from "../models/Product.js";
import cloudinary from "../services/cloudinary.js";
import fs from "fs";

export const createProduct = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "Şəkil göndərilməyib" });
    }

    // Cloudinary-yə yüklə
    const result = await cloudinary.uploader.upload(file.path);

    // Məlumatı DB-yə yaz
    const newProduct = await Product.create({
      title,
      description,
      category,
      imageUrl: result.secure_url, // Cloudinary link
    });

    // Şəkil serverdən silinsin (müvəqqəti fayl)
    fs.unlinkSync(file.path);

    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Şəkil tapılmadı" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteProductById = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Şəkil tapılmadı" });

    res.json({ message: "Şəkil silindi", deletedProduct: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProductById = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const file = req.file;

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product tapılmadı" });

    // Yeni şəkil yüklənibsə Cloudinary-ə göndər
    let imageUrl = product.imageUrl;
    if (file) {
      const result = await cloudinary.uploader.upload(file.path);
      imageUrl = result.secure_url;

      // Serverdəki müvəqqəti faylı sil
      fs.unlinkSync(file.path);
    }

    // Productu yenilə
    product.title = title || product.title;
    product.description = description || product.description;
    product.category = category || product.category;
    product.imageUrl = imageUrl;

    const updatedProduct = await product.save();

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getRandomProducts = async (req, res) => {
  try {
    const products = await Product.aggregate([{ $sample: { size: 3 } }]);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find({ category }).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
