// Footer.jsx
import { motion } from "framer-motion";
import { NavLink, Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const productCategories = [
  "kostyumlar",
  "eynekler",
  "papaqlar",
  "qulaqliqlar",
  "ayaqqabilar",
  "kurtkalar",
  "elcekler",
  "nisanlar",
  "koynekler",
  "muhafize",
  "jiletler",
];

const Footer = () => {
  const { t } = useTranslation();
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
      transition: { duration: 0.5 },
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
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
                  SSumTekstil
                </motion.span>
                <span className="text-sm tracking-wide uppercase hidden sm:block">
                  Uniform
                </span>
              </motion.div>
            </Link>
            <p className="text-gray-400 leading-relaxed">
              {t("footer.description")}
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

          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {t("footer.quickLinks.title")}
            </h3>
            <ul className="space-y-3">
              {[
                { to: "/", label: t("footer.quickLinks.home") },
                { to: "/haqqimizda", label: t("footer.quickLinks.about") },
                { to: "/blog", label: t("footer.quickLinks.blog") },
                { to: "/elaqe", label: t("footer.quickLinks.contact") },
              ].map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `flex items-center text-gray-400 hover:text-white transition-colors ${
                        isActive ? "text-white" : ""
                      }`
                    }
                  >
                    <FiArrowUpRight className="mr-2 text-xs" />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {t("footer.categories.title")}
            </h3>
            <ul className="space-y-3">
              {productCategories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/mehsullar?cat=${cat}`}
                    className="flex items-center text-gray-400 hover:text-white transition-colors"
                  >
                    <FiArrowUpRight className="mr-2 text-xs" />
                    {t(`productCategories.${cat}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {t("footer.contact.title")}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FiMapPin className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
                <span className="text-gray-400">Bakı, Azərbaycan</span>
              </li>
              <li className="flex items-start">
                <FiMail className="mt-1 mr-3 text-gray-400 flex-shrink-0" />
                <a
                  href="mailto:ssum.group@gmail.com"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  ssum.group@gmail.com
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

        <motion.div
          variants={itemVariants}
          className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-500 text-sm">
            © {currentYear} SSumSafety. {t("footer.rights")}
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
