import React, { useState, useEffect } from "react";
import styles from "./Hero.module.css";
import { FaArrowRight, FaTools, FaPaintBrush, FaCode } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const GRID_SIZE = 4;
const tiles = Array.from({ length: GRID_SIZE * GRID_SIZE });

const backgroundImages = [
  "/assets/images/hero.jpg",
  "/assets/images/hero_2.jpg",
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % backgroundImages.length,
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Marquee üçün məzmun
  const announcementText =
    "Veb saytımız yenilənir • Yeni dizayn • Daha sürətli təcrübə • Qısa müddətdə hazır olacaq";

  return (
    <div className={`relative px-4 md:px-16 ${styles.bg}`}>
      {/* 🔥 YENİ PEŞƏKAR TOP BANNER */}
      <div className={styles.proBanner}>
        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeTrack}>
            {/* Animasiyanın sonsuz və kəsintisiz görünməsi üçün məzmunu iki dəfə təkrar edirik */}
            {[...Array(2)].map((_, i) => (
              <div key={i} className={styles.marqueeItem}>
                <FaTools className={styles.icon} />
                <span>{announcementText}</span>
                <span className={styles.dot}></span>
                <FaPaintBrush className={styles.icon} />
                <span>{announcementText}</span>
                <span className={styles.dot}></span>
                <FaCode className={styles.icon} />
                <span>{announcementText}</span>
                <span className={styles.dot}></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Background images */}
      {backgroundImages.map((image, index) => (
        <motion.div
          key={image}
          className={`absolute inset-0 ${styles.bgImage}`}
          style={{
            backgroundImage: `url(${image})`,
            zIndex: -2,
          }}
          initial={{ opacity: index === 0 ? 1 : 0 }}
          animate={{
            opacity: currentImageIndex === index ? 1 : 0,
            x:
              currentImageIndex === index
                ? 0
                : index < currentImageIndex
                  ? -100
                  : 100,
          }}
          transition={{
            duration: 1,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 grid grid-cols-4 grid-rows-4 pointer-events-none">
        {tiles.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{
              duration: 1,
              delay: ((i % GRID_SIZE) + Math.floor(i / GRID_SIZE)) * 0.03,
            }}
            className="w-full h-full bg-black"
          />
        ))}
      </div>

      {/* Overlay */}
      <div className={styles.overlay}></div>

      {/* Content */}
      <div className="flex flex-col items-center sm:items-start justify-center text-white gap-5 py-[120px] sm:py-[200px] relative z-10">
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-sm sm:text-lg md:text-xl font-bold leading-relaxed"
        >
          {t("hero.subtitle")}
        </motion.p>

        <motion.strong
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="text-5xl sm:text-7xl md:text-8xl font-bold uppercase"
        >
          {t("hero.title")}
        </motion.strong>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          onClick={() => navigate("/mehsullar")}
          whileHover="hover"
          className="relative group overflow-hidden rounded-full p-3 flex items-center justify-center w-56 h-14 cursor-pointer bg-black text-amber-300"
        >
          <motion.span
            variants={{
              initial: { y: "100%" },
              hover: { y: "0%", transition: { duration: 0.4 } },
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            {t("hero.button")} <FaArrowRight className="ml-2" />
          </motion.span>

          <motion.span
            variants={{
              initial: { y: "200%" },
              hover: { y: "100%", transition: { duration: 0.4 } },
            }}
            className="absolute inset-0 flex items-center justify-center bg-amber-300 text-black"
          >
            {t("hero.button")} <FaArrowRight className="ml-2" />
          </motion.span>
        </motion.button>
      </div>
    </div>
  );
};

export default Hero;
