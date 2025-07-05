import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiChevronDown, FiChevronUp } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";
import SearchInput from "../SearchInput";

const MainNavbar = ({
  shopDropdownOpen,
  setShopDropdownOpen,
  productCategories,
  setMobileMenuOpen,
  mobileMenuOpen,
}) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-black text-white relative"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-2">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-4 cursor-pointer"
          >
            <motion.span
              whileHover={{ rotate: [0, -5, 5, -5, 0] }}
              transition={{ duration: 0.5 }}
              className="bg-amber-400 px-3 py-1.5 font-bold text-black text-xl rounded-md"
            >
              SSumSafety
            </motion.span>
            <span className="text-sm tracking-wide uppercase hidden sm:block">
              Uniform
            </span>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-6 relative">
          <Link to="/">
            <motion.div className="transition-all hover:text-[#f59e0b] hover:-translate-y-0.5">
              Əsas Səhifə
            </motion.div>
          </Link>

          <Link to="/haqqimizda">
            <motion.div className="transition-all hover:text-[#f59e0b] hover:-translate-y-0.5">
              Haqqımızda
            </motion.div>
          </Link>

          {/* Kataloq Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <Link
              to="/mehsullar"
              className="transition-all flex items-center hover:text-[#f59e0b] hover:-translate-y-0.5"
            >
              Kataloq
              {shopDropdownOpen ? (
                <FiChevronUp className="ml-1" />
              ) : (
                <FiChevronDown className="ml-1" />
              )}
            </Link>

            <AnimatePresence>
              {shopDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[900px] bg-white text-black shadow-xl z-50 p-6 rounded-md grid grid-cols-3 gap-6 border border-gray-200"
                >
                  {productCategories.map((cat) => (
                    <Link
                      key={cat.value}
                      to={`/mehsullar?cat=${cat.value}`}
                      className="text-sm text-gray-700 hover:text-amber-500 transition-all"
                    >
                      {cat.label}
                    </Link>
                  ))}

                  <div className="relative rounded-md overflow-hidden col-span-3 mt-4">
                    <img
                      src="https://demo2.wpopal.com/axetor/wp-content/uploads/2024/02/menu_shop.jpg"
                      alt="catalog"
                      className="w-full h-32 object-cover rounded-md"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex flex-col justify-center px-4">
                      <span className="text-white font-bold text-xl">
                        Kataloq {new Date().getFullYear()}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate("/mehsullar")}
                        className="mt-2 bg-amber-400 text-black px-4 py-1.5 rounded-full text-sm font-bold hover:bg-amber-300 transition-all w-max"
                      >
                        İndi bax →
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/blog">
            <motion.div className="transition-all hover:text-[#f59e0b] hover:-translate-y-0.5">
              Blog
            </motion.div>
          </Link>

          <Link to="/elaqe">
            <motion.div className="transition-all hover:text-[#f59e0b] hover:-translate-y-0.5">
              Əlaqə
            </motion.div>
          </Link>

          <motion.a
            href="https://wa.me/994102656145"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold transition-all flex items-center space-x-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M16.657 13.414c-.257-.128-1.52-.75-1.755-.837-.234-.087-.406-.128-.578.128-.171.257-.662.837-.813 1.008-.15.171-.3.192-.556.064-.257-.128-1.084-.4-2.064-1.277-.763-.68-1.277-1.52-1.428-1.777-.15-.257-.017-.396.111-.524.114-.113.257-.3.385-.45.128-.15.17-.257.257-.428.086-.171.043-.321-.021-.45-.064-.128-.578-1.392-.792-1.914-.208-.5-.42-.428-.578-.437l-.492-.008c-.17 0-.45.064-.686.321s-.9.879-.9 2.14c0 1.26.922 2.48 1.05 2.647.128.171 1.813 2.77 4.396 3.886.615.265 1.094.423 1.468.54.616.196 1.177.169 1.62.103.494-.072 1.52-.621 1.734-1.222.214-.6.214-1.113.15-1.222-.064-.107-.236-.171-.492-.3z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.121.555 4.087 1.524 5.802L0 24l6.364-1.682A11.957 11.957 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818c-1.905 0-3.675-.496-5.196-1.36l-.372-.208-3.78 1.001.986-3.837-.24-.393C2.8 15.758 2.182 13.934 2.182 12c0-5.42 4.398-9.818 9.818-9.818S21.818 6.58 21.818 12 17.42 21.818 12 21.818z" />
            </svg>
            <span>WhatsApp</span>
          </motion.a>

          <SearchInput />
        </div>

        {/* Mobile Menu Icon */}
        <div className="flex items-center space-x-4 lg:hidden">
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default MainNavbar;
