import React from "react";
import { motion } from "framer-motion";

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-white ">
      <motion.div
        className="relative w-20 h-20"
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 1.5,
        }}
      >
        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-transparent border-blue-500 rounded-full animate-spin"></div>
        <div className="absolute top-2 left-2 w-16 h-16 border-4 border-b-transparent border-purple-500 rounded-full animate-spin-slow"></div>
        <div className="absolute top-4 left-4 w-12 h-12 border-4 border-r-transparent border-pink-500 rounded-full animate-spin-reverse"></div>
      </motion.div>
    </div>
  );
};

export default LoadingSpinner;
