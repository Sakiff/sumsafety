import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Animasiya variantları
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
        {/* Üst Hissə */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Logo və Açıqlama */}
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
                className="bg-gray-700 hover:bg-blue-400 text-white p-2 rounded-full transition-colors"
              >
                <FaTwitter className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gradient-to-r from-purple-500 to-pink-500 text-white p-2 rounded-full transition-colors"
              >
                <FaInstagram className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-blue-600 text-white p-2 rounded-full transition-colors"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>

          {/* Sürətli Keçidlər */}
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
                  Ana Səhifə
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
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
                  Bloq
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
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
              <li>
                <NavLink
                  to="/category/fashion"
                  className={({ isActive }) =>
                    `flex items-center text-gray-400 hover:text-white transition-colors ${
                      isActive ? "text-white" : ""
                    }`
                  }
                >
                  <FiArrowUpRight className="mr-2 text-xs" />
                  Moda
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/category/technology"
                  className={({ isActive }) =>
                    `flex items-center text-gray-400 hover:text-white transition-colors ${
                      isActive ? "text-white" : ""
                    }`
                  }
                >
                  <FiArrowUpRight className="mr-2 text-xs" />
                  Texnologiya
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/category/sports"
                  className={({ isActive }) =>
                    `flex items-center text-gray-400 hover:text-white transition-colors ${
                      isActive ? "text-white" : ""
                    }`
                  }
                >
                  <FiArrowUpRight className="mr-2 text-xs" />
                  İdman
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/category/travel"
                  className={({ isActive }) =>
                    `flex items-center text-gray-400 hover:text-white transition-colors ${
                      isActive ? "text-white" : ""
                    }`
                  }
                >
                  <FiArrowUpRight className="mr-2 text-xs" />
                  Səyahət
                </NavLink>
              </li>
            </ul>
          </motion.div>

          {/* Əlaqə */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Əlaqə
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMapPin className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/place/FixSafety+MMC/@40.3961376,49.7857097,11310m/data=!3m1!1e3!4m6!3m5!1s0x40308701bf351377:0x587b829572132ab6!8m2!3d40.4143807!4d49.8596585!16s%2Fg%2F11vwn9sdl7?entry=ttu&g_ep=EgoyMDI1MDYzMC4wIKXMDSoASAFQAw%3D%3D"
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
                  href="tel:+994123456789"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  +994 55 651 69 47
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Alt Hissə */}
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
