import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiChevronDown,
  FiChevronUp,
  FiSearch,
} from "react-icons/fi";
import SearchInput from "../SearchInput";
import { useTranslation } from "react-i18next";

const MainNavbar = ({
  shopDropdownOpen,
  setShopDropdownOpen,
  productCategories,
  setMobileMenuOpen,
  mobileMenuOpen,
}) => {
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-black text-white relative"
    >
      <div className=" mx-auto flex justify-between items-center px-6 sm:px-16 py-3">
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
              SSumTekstil
            </motion.span>
          </motion.div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-6 relative">
          <Link to="/">
            <motion.div className="transition-all hover:text-[#f59e0b] hover:-translate-y-0.5">
              {t("menu.home")}
            </motion.div>
          </Link>

          <Link to="/haqqimizda">
            <motion.div className="transition-all hover:text-[#f59e0b] hover:-translate-y-0.5">
              {t("menu.about")}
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
              {t("menu.catalog")}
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
                      {t(`categories.${cat.value}`)}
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
                        {t("menu.catalog")} {new Date().getFullYear()}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate("/mehsullar")}
                        className="mt-2 bg-amber-400 text-black px-4 py-1.5 rounded-full text-sm font-bold hover:bg-amber-300 transition-all w-max"
                      >
                        {t("menu.viewNow")} →
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/blog">
            <motion.div className="transition-all hover:text-[#f59e0b] hover:-translate-y-0.5">
              {t("menu.blog")}
            </motion.div>
          </Link>

          <Link to="/elaqe">
            <motion.div className="transition-all hover:text-[#f59e0b] hover:-translate-y-0.5">
              {t("menu.contact")}
            </motion.div>
          </Link>
        </div>

        {/* Search Input */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="hidden md:block w-full md:w-96"
        >
          <SearchInput />
        </motion.div>

        {/* Mobile Menu Icon */}
        <div className="flex items-center space-x-4 lg:hidden">
          <motion.button
            onClick={() => setShowMobileSearch(!showMobileSearch)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden"
          >
            <FiSearch size={24} />
          </motion.button>
          <motion.button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>
      </div>
      <AnimatePresence>
        {showMobileSearch && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black px-6 origin-top overflow-visible"
          >
            <div className="py-3">
              <SearchInput
                mobileVersion={true}
                onClose={() => setShowMobileSearch(false)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MainNavbar;
