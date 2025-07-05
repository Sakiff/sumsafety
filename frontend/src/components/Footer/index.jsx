import { motion } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const productCategories = [
  { label: "Kostyumlar", value: "kostyumlar" },
  { label: "Eynəklər", value: "eynekler" },
  { label: "Papaqlar", value: "papaqlar" },
  { label: "Qulaqlıqlar", value: "qulaqliqlar" },
  { label: "Ayaqqabılar", value: "ayaqqabilar" },
  { label: "Kurtkalar", value: "kurtkalar" },
  { label: "Əlcəklər", value: "elcekler" },
  { label: "Nişanlar və kəmərlər", value: "nisanlar" },
  { label: "Köynəklər", value: "koynekler" },
  { label: "Mühafizə və tibb geyimləri", value: "muhafize" },
  { label: "Jiletlər və aşbaz geyimləri", value: "jiletler" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      variants={containerVariants}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-20 pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo and Description */}
          <motion.div variants={itemVariants} className="space-y-6">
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
            <p className="text-gray-400 leading-relaxed">
              Ən son xəbərlər, trendlər və fikirlərlə tanış olun. Bilik
              paylaşdıqca çoxalır.
            </p>
            <div className="flex space-x-4">
              <motion.a
                whileHover={{ y: -3 }}
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-blue-400 text-white p-2 rounded-full"
              >
                <FaTwitter className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-full"
              >
                <FaInstagram className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-blue-600 text-white p-2 rounded-full"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Sürətli Keçidlər
            </h3>
            <ul className="space-y-3">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `flex items-center text-gray-400 hover:text-white transition-colors ${
                      isActive ? "text-white" : ""
                    }`
                  }
                >
                  <FiArrowUpRight className="mr-2 text-xs" />
                  Əsas Səhifə
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/haqqimizda"
                  className={({ isActive }) =>
                    `flex items-center text-gray-400 hover:text-white transition-colors ${
                      isActive ? "text-white" : ""
                    }`
                  }
                >
                  <FiArrowUpRight className="mr-2 text-xs" />
                  Haqqımızda
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/blog"
                  className={({ isActive }) =>
                    `flex items-center text-gray-400 hover:text-white transition-colors ${
                      isActive ? "text-white" : ""
                    }`
                  }
                >
                  <FiArrowUpRight className="mr-2 text-xs" />
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/elaqe"
                  className={({ isActive }) =>
                    `flex items-center text-gray-400 hover:text-white transition-colors ${
                      isActive ? "text-white" : ""
                    }`
                  }
                >
                  <FiArrowUpRight className="mr-2 text-xs" />
                  Əlaqə
                </NavLink>
              </li>
            </ul>
          </motion.div>

          {/* Kateqoriyalar */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Kateqoriyalar
            </h3>
            <ul className="space-y-3">
              {productCategories.map((cat) => (
                <li key={cat.value}>
                  <Link
                    to={`/mehsullar?cat=${cat.value}`}
                    className="flex items-center text-gray-400 hover:text-white transition-colors"
                  >
                    <FiArrowUpRight className="mr-2 text-xs" />
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Əlaqə
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMapPin className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps?q=FixSafety+MMC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Bakı, Azərbaycan
                </a>
              </li>
              <li className="flex items-start">
                <FiMail className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
                <a
                  href="mailto:info@blogadi.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  info@blogadi.com
                </a>
              </li>
              <li className="flex items-start">
                <FiPhone className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
                <a
                  href="tel:+994556516947"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  +994 55 651 69 47
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom */}
        <motion.div
          variants={itemVariants}
          className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-sm">
            © {currentYear} SSumSafety. Bütün hüquqlar qorunur.
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
