import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import Admin from "../models/Admin.js";
import dotenv from "dotenv";

dotenv.config();

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username });
    if (!admin) return res.status(404).json({ message: "Admin tapılmadı" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(401).json({ message: "Şifrə səhvdir" });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: true, // localhost üçün false, prod-da true olacaq
      sameSite: "none", // cross-origin üçün "none"
      maxAge: 24 * 60 * 60 * 1000, // 1 gün
    });

    res.json({ message: "Giriş uğurlu oldu!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "Strict",
  });

  res.json({ message: "Uğurla çıxış edildi" });
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    // Token-dən gələn admin id-sinə görə istifadəçini tap
    const admin = await Admin.findById(req.admin.id);
    if (!admin) {
      return res.status(404).json({ message: "Admin tapılmadı" });
    }

    // Mövcud parolu yoxla
    const isMatch = await bcrypt.compare(currentPassword, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Cari parol yanlışdır" });
    }

    // Yeni parolu hash et və saxla
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    admin.password = hashedNewPassword;
    await admin.save();

    res.status(200).json({ message: "Parol uğurla dəyişdirildi" });
  } catch (err) {
    console.error("Parol dəyişərkən xəta:", err);
    res.status(500).json({ message: "Server xətası" });
  }
};
