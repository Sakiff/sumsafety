import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      key={product._id}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-white rounded-sm border border-gray-200 overflow-hidden flex flex-col items-center p-2 hover:shadow-lg cursor-pointer relative"
      onClick={() => navigate(`/mehsullar/${product._id}`)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="w-full h-[400px] sm:h-[220px] flex items-center justify-center overflow-hidden rounded-md relative">
        {/* İlk şəkil */}
        <motion.img
          src={product.imageUrls[0]}
          alt={product.title}
          className="w-full h-full object-contain"
          initial={{ opacity: 1 }}
          animate={{ opacity: isHovered && product.imageUrls[1] ? 0 : 1 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        />

        {/* İkinci şəkil */}
        {product.imageUrls[1] && (
          <motion.img
            src={product.imageUrls[1]}
            alt={`${product.title} - ikinci şəkil`}
            className="w-full h-full object-contain absolute top-0 left-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        )}
      </div>

      <div className="mt-4 text-center">
        <p className="font-semibold text-gray-800">{product.title}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
