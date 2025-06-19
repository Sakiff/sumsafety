import Post from "../models/Product.js";
import cloudinary from "../services/cloudinary.js";
import fs from "fs";

export const createPost = async (req, res) => {
  try {
    const { title, description } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ message: "Şəkil göndərilməyib" });
    }

    // Cloudinary-yə yüklə
    const result = await cloudinary.uploader.upload(file.path);

    // Məlumatı DB-yə yaz
    const newPost = await Post.create({
      title,
      description,
      imageUrl: result.secure_url, // Cloudinary link
    });

    // Şəkil serverdən silinsin (müvəqqəti fayl)
    fs.unlinkSync(file.path);

    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Şəkil tapılmadı" });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deletePostById = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "Şəkil tapılmadı" });

    res.json({ message: "Şəkil silindi", deletedPost: post });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updatePostById = async (req, res) => {
  try {
    const { title, description } = req.body;
    const file = req.file;

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post tapılmadı" });

    // Yeni şəkil yüklənibsə Cloudinary-ə göndər
    let imageUrl = post.imageUrl;
    if (file) {
      const result = await cloudinary.uploader.upload(file.path);
      imageUrl = result.secure_url;

      // Serverdəki müvəqqəti faylı sil
      fs.unlinkSync(file.path);
    }

    // Postu yenilə
    post.title = title || post.title;
    post.description = description || post.description;
    post.imageUrl = imageUrl;

    const updatedPost = await post.save();

    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
