import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiChevronUp, FiSearch, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

const MobileMenu = ({
  mobileMenuOpen,
  setMobileMenuOpen,
  productCategories,
}) => {
  const [mobileShopOpen, setMobileShopOpen] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 },
  };

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "100vh", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden  bg-white border-t border-b overflow-auto fixed top-[84px] left-0 w-full z-40"
        >
          <div className="p-4 space-y-4">
            {/* Search input - mobile */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="relative"
            >
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-4 py-2 rounded-full border border-gray-300 bg-amber-50 text-black focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
              />
              <FiSearch className="absolute top-2.5 right-3 text-gray-500" />
            </motion.div>

            {/* Basic links */}
            <motion.ul
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col space-y-2 text-gray-800 font-medium"
            >
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                <motion.li
                  variants={itemVariants}
                  className="hover:text-amber-500 transition-all py-1.5"
                >
                  Əsas Səhifə
                </motion.li>
              </Link>

              <Link to="/haqqimizda" onClick={() => setMobileMenuOpen(false)}>
                <motion.li
                  variants={itemVariants}
                  className="hover:text-amber-500 transition-all py-1.5"
                >
                  Haqqımızda
                </motion.li>
              </Link>

              <div className="flex justify-between items-center py-1.5">
                <Link
                  to="/mehsullar"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-amber-500 transition-all"
                >
                  Kataloq
                </Link>

                <button
                  onClick={() => setMobileShopOpen(!mobileShopOpen)}
                  className="text-gray-800"
                >
                  {mobileShopOpen ? <FiChevronUp /> : <FiChevronDown />}
                </button>
              </div>

              <AnimatePresence>
                {mobileMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-50 bg-white/95 backdrop-blur-sm overflow-y-auto"
                  >
                    <div className="p-4">
                      {/* Close button (top-right) */}
                      <div className="flex justify-end">
                        <motion.button
                          onClick={() => setMobileMenuOpen(false)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="text-gray-700 hover:text-red-500 text-2xl"
                        >
                          <FiX />
                        </motion.button>
                      </div>

                      {/* İçliklər */}
                      <div className="mt-4 space-y-4">
                        {/* Search input */}
                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.1 }}
                          className="relative"
                        >
                          <input
                            type="text"
                            placeholder="Axtarış..."
                            className="w-full px-4 py-2 rounded-full border border-gray-300 bg-amber-50 text-black focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
                          />
                          <FiSearch className="absolute top-2.5 right-3 text-gray-500" />
                        </motion.div>

                        {/* Menü bağlantıları */}
                        <motion.ul
                          variants={containerVariants}
                          initial="hidden"
                          animate="show"
                          className="flex flex-col space-y-2 text-gray-800 font-medium"
                        >
                          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                            <motion.li
                              variants={itemVariants}
                              className="hover:text-amber-500 transition-all py-1.5"
                            >
                              Əsas Səhifə
                            </motion.li>
                          </Link>

                          <Link
                            to="/haqqimizda"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <motion.li
                              variants={itemVariants}
                              className="hover:text-amber-500 transition-all py-1.5"
                            >
                              Haqqımızda
                            </motion.li>
                          </Link>

                          {/* Kataloq və alt kateqoriyalar */}
                          <div className="flex justify-between items-center py-1.5">
                            <span className="hover:text-amber-500 transition-all">
                              Kataloq
                            </span>

                            <button
                              onClick={() => setMobileShopOpen(!mobileShopOpen)}
                              className="text-gray-800"
                            >
                              {mobileShopOpen ? (
                                <FiChevronUp />
                              ) : (
                                <FiChevronDown />
                              )}
                            </button>
                          </div>

                          <AnimatePresence>
                            {mobileShopOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="pl-4 overflow-hidden"
                              >
                                <ul className="space-y-1 text-sm text-gray-600 pl-2">
                                  {productCategories.map((cat) => (
                                    <motion.li
                                      key={cat.value}
                                      whileHover={{ x: 5 }}
                                      className="hover:text-amber-500 transition-all py-1"
                                    >
                                      <Link
                                        to={`/mehsullar?cat=${cat.value}`}
                                        onClick={() => {
                                          setMobileMenuOpen(false);
                                          setMobileShopOpen(false);
                                        }}
                                        className="block w-full"
                                      >
                                        {cat.label}
                                      </Link>
                                    </motion.li>
                                  ))}
                                </ul>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <Link
                            to="/blog"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <motion.li
                              variants={itemVariants}
                              className="hover:text-amber-500 transition-all py-1.5"
                            >
                              Blog
                            </motion.li>
                          </Link>

                          <Link
                            to="/elaqe"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            <motion.li
                              variants={itemVariants}
                              className="hover:text-amber-500 transition-all py-1.5"
                            >
                              Əlaqə
                            </motion.li>
                          </Link>
                        </motion.ul>

                        {/* WhatsApp düyməsi */}
                        <motion.a
                          href="https://wa.me/994102656145"
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.95 }}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center space-x-2 mt-6"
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
                          <span>WhatsApp ilə əlaqə</span>
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.ul>

            {/* WhatsApp button - mobile */}
            <motion.a
              href="https://wa.me/994102656145"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className=" bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center space-x-2 mt-4"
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
              <span>WhatsApp ilə əlaqə</span>
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
