import Product from "../models/Product.js";
import cloudinary from "../services/cloudinary.js";
import fs from "fs";

export const createProduct = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: "Şəkil(ər) göndərilməyib" });
    }

    // Bütün şəkilləri Cloudinary-yə yüklə
    const uploadedImageUrls = [];

    for (const file of files) {
      const result = await cloudinary.uploader.upload(file.path);
      uploadedImageUrls.push(result.secure_url);
      fs.unlinkSync(file.path); // Yüklənəndən sonra faylı sil
    }

    const newProduct = await Product.create({
      title,
      description,
      category,
      imageUrls: uploadedImageUrls,
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server xətası" });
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

    res.json({ message: "Məhsul silindi", deletedProduct: product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateProductById = async (req, res) => {
  try {
    const { title, description, category } = req.body;
    const files = req.files;

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product tapılmadı" });

    let imageUrls = product.imageUrls || [];

    let deletedImages = req.body.deletedImages;

    if (deletedImages) {
      if (!Array.isArray(deletedImages)) {
        deletedImages = [deletedImages];
      }

      for (const url of deletedImages) {
        const parts = url.split("/");
        const fileName = parts[parts.length - 1];
        const publicId = fileName.split(".")[0];

        await cloudinary.uploader.destroy(`products/${publicId}`);

        imageUrls = imageUrls.filter((imgUrl) => imgUrl !== url);
      }
    }

    if (files && files.length > 0) {
      for (const file of files) {
        const result = await cloudinary.uploader.upload(file.path);
        imageUrls.push(result.secure_url);
        fs.unlinkSync(file.path);
      }
    }

    product.title = title || product.title;
    product.description = description || product.description;
    product.category = category || product.category;
    product.imageUrls = imageUrls;

    const updatedProduct = await product.save();

    res.json(updatedProduct);
  } catch (err) {
    console.error("Update error:", err.message);
    res.status(500).json({ message: "Yeniləmə zamanı xəta baş verdi" });
  }
};

export const getRandomProducts = async (req, res) => {
  try {
    const products = await Product.aggregate([{ $sample: { size: 5 } }]);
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

export const searchProducts = async (req, res) => {
  try {
    const { query, limit } = req.query;

    if (!query || query.trim() === "") {
      return res.status(400).json({ message: "Axtarış sorğusu boşdur" });
    }

    const escapeRegex = (string) =>
      string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const escapedQuery = escapeRegex(query);
    const regex = new RegExp(escapedQuery, "i");

    let searchQuery = Product.find({
      $or: [{ title: { $regex: regex } }, { description: { $regex: regex } }],
    }).sort({ createdAt: -1 });

    if (limit) {
      const resultLimit = parseInt(limit);
      if (!isNaN(resultLimit) && resultLimit > 0) {
        searchQuery = searchQuery.limit(resultLimit);
      }
    }

    const products = await searchQuery;

    res.status(200).json(products);
  } catch (err) {
    console.error("Search Error:", err.message);
    res.status(500).json({ message: "Serverdə axtarış zamanı xəta baş verdi" });
  }
};
