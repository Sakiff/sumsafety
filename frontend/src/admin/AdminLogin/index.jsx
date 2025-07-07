// src/admin/AdminLogin/index.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { FiEye, FiEyeOff, FiLock, FiUser } from "react-icons/fi";
import {
  showSuccessToast,
  showErrorToast,
} from "../../utils/toastNotifications";
import styles from "./AdminLogin.module.css";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [usernameError, setUsernameError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // Xəta vəziyyətlərini sıfırla
    setUsernameError(false);
    setPasswordError(false);

    // Validasiyalar
    if (!username.trim()) {
      showErrorToast("İstifadəçi adı boş ola bilməz");
      setUsernameError(true);
      return;
    }

    if (!password.trim()) {
      showErrorToast("Şifrə boş ola bilməz");
      setPasswordError(true);
      return;
    }

    setLoading(true);

    try {
      await axiosInstance.post("/auth/login", { username, password });
      showSuccessToast();
      setTimeout(() => navigate("/admin"), 1500);
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Giriş zamanı xəta baş verdi";

      // Xəta növünü müəyyən et
      if (errorMessage.toLowerCase().includes("istifadəçi")) {
        setUsernameError(true);
      } else if (errorMessage.toLowerCase().includes("şifrə")) {
        setPasswordError(true);
      }

      showErrorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800 flex items-center justify-center px-4">
      {/* Toast bildirişləri üçün container */}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 5000,
          style: {
            maxWidth: "500px",
          },
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring" }}
        className="bg-white shadow-2xl rounded-xl w-full max-w-md p-8 space-y-6 relative overflow-hidden"
      >
        {/* Dekorativ elementlər */}
        <motion.div
          className="absolute -top-20 -right-20 w-40 h-40 bg-yellow-400 rounded-full opacity-10"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500 rounded-full opacity-10"
          animate={{ scale: [1, 0.9, 1] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
        />

        <div className="relative z-10">
          {/* Başlıq */}
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
              Admin Panelə Giriş
            </h2>
            <div className="w-20 h-1 bg-yellow-500 mx-auto mb-6 rounded-full"></div>
          </motion.div>

          {/* Giriş Formu */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* İstifadəçi adı inputu */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-sm font-medium text-gray-600 mb-1">
                İstifadəçi adı
              </label>
              <div
                className={`relative flex items-center border rounded-md transition-all ${
                  usernameError ? styles.shake : "border-gray-300"
                }`}
              >
                <FiUser className="absolute left-3 text-gray-400" />
                <input
                  type="text"
                  className="w-full pl-10 pr-4 py-2 focus:outline-none bg-transparent rounded-md"
                  placeholder="Istifadəçi adınızı daxil edin"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setUsernameError(false);
                  }}
                />
              </div>
              <AnimatePresence>
                {usernameError && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-500 text-xs mt-1"
                  >
                    Düzgün istifadəçi adı daxil edin
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Şifrə inputu */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Şifrə
              </label>
              <div
                className={`relative flex items-center border rounded-md transition-all ${
                  passwordError ? styles.shake : "border-gray-300"
                }`}
              >
                <FiLock className="absolute left-3 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full pl-10 pr-12 py-2 focus:outline-none bg-transparent rounded-md"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError(false);
                  }}
                />
                <button
                  type="button"
                  className="absolute right-3 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
              <AnimatePresence>
                {passwordError && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-500 text-xs mt-1"
                  >
                    Düzgün şifrə daxil edin
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Giriş buttonu */}
            <motion.button
              type="submit"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className={`w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-semibold py-3 rounded-md transition-all ${
                loading ? "opacity-80" : ""
              }`}
            >
              {loading ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block"
                >
                  ⏳
                </motion.span>
              ) : (
                "Giriş et"
              )}
            </motion.button>
          </form>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center text-xs text-gray-400 mt-6"
          >
            © {new Date().getFullYear()} SSumSafety Admin Panel | Bütün hüquqlar
            qorunur
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
