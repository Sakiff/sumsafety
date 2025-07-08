import React from "react";
import { motion } from "framer-motion";
import SearchInput from "../SearchInput";
import LanguageSwitcher from "../LanguageSwitcher";
import { useTranslation } from "react-i18next";

const TopBar = () => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-[#0f172a] text-white text-sm py-3 px-4 border-b border-gray-700"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
        <motion.div
          className="relative group w-full md:w-auto text-center md:text-left"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className="font-medium text-xs text-gray-300 group-hover:text-white transition-colors whitespace-pre-line">
            {t("topBar.slogan")}
          </p>
          <motion.div
            className="absolute bottom-0 left-0 h-[1px] bg-amber-400"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          />
        </motion.div>

        {/* Contact Info */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-xs text-gray-300"
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2">
            {/* Phone */}
            <motion.a
              href="tel:+994556516947"
              whileHover={{ y: -2 }}
              className="flex items-center gap-1 hover:text-amber-400 transition-colors"
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <svg
                  className="w-4 h-4 "
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
              </motion.div>
              <span>{t("topBar.phone")}</span>
            </motion.a>

            {/* Location */}
            <motion.a
              href="https://www.google.com/maps/place/FixSafety+MMC/@40.4143807,49.8570836,707m/data=!3m2!1e3!4b1!4m6!3m5!1s0x40308701bf351377:0x587b829572132ab6!8m2!3d40.4143807!4d49.8596585!16s%2Fg%2F11vwn9sdl7?entry=ttu&g_ep=EgoyMDI1MDYyMy4yIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="flex items-center gap-1 hover:text-amber-400 transition-colors"
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
              >
                <svg
                  className="w-4 h-4 "
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                  />
                </svg>
              </motion.div>

              <span>{t("topBar.location")}</span>
            </motion.a>
          </div>

          <div className="flex items-center gap-2">
            {/* Whatsapp iconu */}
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
            </motion.a>

            <LanguageSwitcher />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TopBar;
