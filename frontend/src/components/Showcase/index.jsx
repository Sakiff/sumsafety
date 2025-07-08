import React, { useEffect } from "react";
import { motion } from "framer-motion";
import useFetch from "../../hooks/useFetch";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../LoadingSpinner";
import { useTranslation } from "react-i18next";

const Showcase = () => {
  const { t } = useTranslation();
  const { data: products, loading, error } = useFetch("/products/random");
  const navigate = useNavigate();

  useEffect(() => {
    if (products) {
      window.scrollTo({ top: 0 });
    }
  }, [products]);

  if (loading) return <LoadingSpinner />;

  if (error)
    return (
      <p className="text-center py-10 text-red-500">{t("showcase.error")}</p>
    );

  return (
    <motion.div className="py-14 px-6 sm:px-16">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.3 }}
        className="text-2xl sm:text-3xl font-bold text-center bg-black text-white rounded-full py-2 px-6 inline-block mx-auto"
      >
        {t("showcase.title")}
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 py-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.1 }}
      >
        {products?.length > 0 ? (
          products.map((product) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-sm border border-gray-200 overflow-hidden flex flex-col items-center p-2 hover:shadow-lg cursor-pointer group relative"
            >
              <div
                className="w-full h-[400px] sm:h-[220px] flex items-center justify-center overflow-hidden rounded-md relative"
                onClick={() => navigate(`/mehsullar/${product._id}`)}
              >
                {/* İlk şəkil */}
                <img
                  src={product.imageUrls[0]}
                  alt={product.title}
                  className={`w-full h-full object-contain transition-opacity duration-500 ease-in-out ${
                    product.imageUrls[1] ? "group-hover:opacity-0" : ""
                  }`}
                />
                {/* İkinci şəkil */}
                {product.imageUrls[1] && (
                  <img
                    src={product.imageUrls[1]}
                    alt={`${product.title} - ikinci şəkil`}
                    className="w-full h-full object-contain absolute top-0 left-0 opacity-0 transition-opacity duration-500 ease-in-out group-hover:opacity-100 pointer-events-none"
                  />
                )}
              </div>

              <div className="mt-4 text-center">
                <p className="font-semibold text-gray-800">{product.title}</p>
              </div>
            </motion.div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            {t("showcase.noProducts")}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Showcase;
