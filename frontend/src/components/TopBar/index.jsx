import React from "react";
import { motion } from "framer-motion";

const TopBar = () => {
  return (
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
  );
};

export default TopBar;
