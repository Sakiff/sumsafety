import React from "react";
import styles from "./Hero.module.css";
import { FaArrowRight } from "react-icons/fa6";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const GRID_SIZE = 6;
const tiles = Array.from({ length: GRID_SIZE * GRID_SIZE });

const Hero = () => {
  return (
    <div className={`relative px-16 ${styles.bg}`}>
      {/* Kvadrat animasiya overlay */}
      <div className="absolute inset-0 z-0 grid grid-cols-6 grid-rows-6 pointer-events-none">
        {tiles.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{
              duration: 0.6,
              delay: ((i % GRID_SIZE) + Math.floor(i / GRID_SIZE)) * 0.05,
            }}
            className="w-full h-full bg-black"
          />
        ))}
      </div>

      {/* Qaranlıq qat */}
      <div className={styles.overlay}></div>

      {/* Məzmun */}
      <div className="flex flex-col items-center sm:items-start justify-center text-white gap-5 py-[200px] sm:py-[220px] relative z-10">
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className=" text-sm sm:text-lg md:text-xl font-bold leading-relaxed"
        >
          İnşaatdan tibbi sahəyə – hər peşəyə uyğun geyimlər.
          <br />
          Təhlükəsizliyin və rahatlığın ünvanı.
        </motion.p>

        <motion.strong
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: "easeInOut" }}
          className="text-5xl sm:text-7xl md:text-8xl font-bold uppercase"
        >
          Sumsafety
        </motion.strong>

        <motion.button
          whileHover="hover"
          initial="initial"
          className="relative group overflow-hidden rounded-full p-3 bg-amber-300 text-black flex items-center justify-center w-56 h-14 cursor-pointer"
        >
          <motion.span
            variants={{
              initial: { y: "100%" },
              hover: {
                y: "0%",
                transition: { duration: 0.4, ease: "easeOut" },
              },
            }}
            className="absolute inset-0 flex items-center justify-center bg-black text-amber-300"
          >
            Kataloqu kəşf et <FaArrowRight className="ml-2" />
          </motion.span>

          <motion.span
            variants={{
              initial: { y: "0%" },
              hover: {
                y: "-100%",
                transition: { duration: 0.4, ease: "easeOut" },
              },
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            Kataloqu kəşf et <FaArrowRight className="ml-2" />
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
};

export default Hero;
