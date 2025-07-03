import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);

  const navLinks = [
    "Workwear",
    "Footwear",
    "Headwear",
    "Apparel",
    "Corporate",
    "Hospitality",
    "Shirts",
    "Safety Glasses",
    "Branding",
  ];

  const shopCategories = {
    "Shop Layout": [
      "Default",
      "Grid Small",
      "Grid Medium",
      "Grid Large",
      "Shop List",
      "Categories 01",
      "Categories 02",
    ],
    "Filter Style": [
      "Sidebar Filter",
      "Offcanvas",
      "Dropdown",
      "Drawing Filter",
    ],
    "Product Style": [
      "Default",
      "Accordion Description",
      "Gallery Thumb",
      "Sticky Details",
      "With Sidebar",
    ],
    "Product Type": [
      "Simple Product",
      "Variable Product",
      "Grouped Product",
      "External Product",
      "Count Down Timer",
    ],
  };

  // Animation variants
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
    <header className="shadow-md sticky top-0 z-50">
      {/* Topbar - üst informasiya zolağı */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="bg-[#161F2E] text-white text-sm py-2 px-4"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0">
          <motion.span
            whileHover={{ scale: 1.02 }}
            className="font-medium text-center md:text-left text-xs"
          >
            Daha təhlükəsiz, daha güvənli məhsullarımızla öndəyik.
          </motion.span>

          <div className="flex items-center space-x-4 text-xs">
            <motion.a
              href="tel:+994556516947"
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-1 hover:text-amber-300 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5h2l3.6 7.59a1 1 0 00.92.41h7.68a1 1 0 00.92-.41L21 5H5"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 13a4 4 0 11-8 0"
                />
              </svg>
              <span>055 651 69 47, 010 265 61 45</span>
            </motion.a>

            <motion.a
              href="https://www.google.com/maps/place/FixSafety+MMC/@40.4143807,49.8570836,707m/data=!3m2!1e3!4b1!4m6!3m5!1s0x40308701bf351377:0x587b829572132ab6!8m2!3d40.4143807!4d49.8596585!16s%2Fg%2F11vwn9sdl7?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-1 hover:text-amber-300 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 12l4.243-4.243m0 8.486L12 12m0 0l-4.243-4.243M12 12l4.243 4.243"
                />
              </svg>
              <span>Ahmad Rajabli, Baku, Azerbaijan</span>
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* Main Navbar */}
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
              <motion.a
                href="#"
                className="transition-all flex items-center hover:text-[#f59e0b] hover:-translate-y-0.5"
              >
                Kataloq
                {shopDropdownOpen ? (
                  <FiChevronUp className="ml-1" />
                ) : (
                  <FiChevronDown className="ml-1" />
                )}
              </motion.a>

              <AnimatePresence>
                {shopDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[900px] bg-white text-black shadow-xl z-50 p-6 rounded-md grid grid-cols-4 gap-6 border border-gray-200"
                  >
                    {Object.entries(shopCategories).map(([category, items]) => (
                      <div key={category}>
                        <h4 className="font-bold mb-2 text-amber-600">
                          {category}
                        </h4>
                        <ul className="space-y-1 text-sm text-gray-600">
                          {items.map((item) => (
                            <motion.li
                              key={item}
                              whileHover={{ x: 5, color: "#f59e0b" }}
                              className="transition-all cursor-pointer"
                            >
                              {item}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="relative rounded-md overflow-hidden col-span-4 mt-4">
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
                          className="mt-2 bg-amber-400 text-black px-4 py-1.5 rounded-full text-sm font-bold hover:bg-amber-300 transition-all w-max"
                        >
                          CHECK IT NOW →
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

            {/* Search input */}
            <motion.div whileHover={{ scale: 1.02 }} className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="px-4 py-2 rounded-full text-black bg-amber-50 w-52 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm transition-all"
              />
              <FiSearch className="absolute top-2.5 right-3 text-gray-500" />
            </motion.div>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex items-center space-x-4 lg:hidden">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FiSearch className="text-xl" />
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
      </motion.div>

      {/* Bottom Navbar (desktop) */}
      <motion.nav
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="bg-white border-t hidden lg:block"
      >
        <motion.ul
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-7xl mx-auto flex flex-wrap justify-center gap-6 py-3 text-sm text-gray-700 font-medium"
        >
          {navLinks.map((link) => (
            <motion.li
              key={link}
              variants={itemVariants}
              whileHover={{ y: -2, color: "#f59e0b" }}
              className="cursor-pointer transition-all"
            >
              {link}
            </motion.li>
          ))}
        </motion.ul>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-b overflow-hidden"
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
                <Link to="/">
                  <motion.li
                    variants={itemVariants}
                    className="hover:text-amber-500 transition-all py-1.5"
                  >
                    Əsas Səhifə
                  </motion.li>
                </Link>

                <Link to="/haqqimizda">
                  <motion.li
                    variants={itemVariants}
                    className="hover:text-amber-500 transition-all py-1.5"
                  >
                    Haqqımızda
                  </motion.li>
                </Link>

                <motion.li
                  variants={itemVariants}
                  onClick={() => setMobileShopOpen(!mobileShopOpen)}
                  className="flex justify-between items-center py-1.5 cursor-pointer"
                >
                  <span className="hover:text-amber-500 transition-all">
                    Kataloq
                  </span>
                  {mobileShopOpen ? <FiChevronUp /> : <FiChevronDown />}
                </motion.li>

                <AnimatePresence>
                  {mobileShopOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="pl-4 overflow-hidden"
                    >
                      {Object.entries(shopCategories).map(
                        ([category, items]) => (
                          <div key={category} className="mb-3">
                            <h4 className="font-bold text-sm text-amber-600 mb-1">
                              {category}
                            </h4>
                            <ul className="space-y-1 text-sm text-gray-600 pl-2">
                              {items.map((item) => (
                                <motion.li
                                  key={item}
                                  whileHover={{ x: 5 }}
                                  className="hover:text-amber-500 transition-all py-1"
                                >
                                  {item}
                                </motion.li>
                              ))}
                            </ul>
                          </div>
                        )
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <Link to="/blog">
                  <motion.li
                    variants={itemVariants}
                    className="hover:text-amber-500 transition-all py-1.5"
                  >
                    Blog
                  </motion.li>
                </Link>
                <Link to="/contact">
                  <motion.li
                    variants={itemVariants}
                    className="hover:text-amber-500 transition-all py-1.5"
                  >
                    Əlaqə
                  </motion.li>
                </Link>
              </motion.ul>

              {/* Nav links - grid */}
              <motion.ul
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 gap-2 pt-2 text-sm text-gray-700"
              >
                {navLinks.map((link) => (
                  <motion.li
                    key={link}
                    variants={itemVariants}
                    whileHover={{ x: 5, color: "#f59e0b" }}
                    className="cursor-pointer transition-all py-1.5"
                  >
                    {link}
                  </motion.li>
                ))}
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
    </header>
  );
}
