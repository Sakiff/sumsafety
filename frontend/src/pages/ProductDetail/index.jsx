import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useFetch from "../../hooks/useFetch";
import LoadingSpinner from "../../components/LoadingSpinner";
import { motion, AnimatePresence } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Helmet } from "react-helmet-async";

const ProductDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: product, loading, error } = useFetch(`/products/${id}`);
  const { data: products } = useFetch(
    product?.category ? `/products/category/${product.category}` : null
  );

  const [productImage, setProductImage] = useState("");
  const [imageKey, setImageKey] = useState(0);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const sliderSettings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: products ? Math.min(products.length, 5) : 1,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: products ? Math.min(products.length, 2) : 1 },
      },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  useEffect(() => {
    if (product?.imageUrls?.[0]) {
      setProductImage(product.imageUrls[0]);
      setImageKey((prev) => prev + 1);
    }
  }, [product]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [product]);

  const handleImageClick = (url) => {
    if (url !== productImage) {
      setProductImage(url);
      setImageKey((prev) => prev + 1);
    }
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 150;
    const y = ((e.clientY - top) / height - 0.5) * 150;
    setCoords({ x, y });
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <p>{t("errorOccurred")}</p>;

  return (
    <>
      <Helmet>
        <title>SumTekstil | Məhsul Detalları</title>
        <meta
          name="description"
          content="SumTekstilin ana səhifəsi — məhsullar, blog yazıları və əlaqə məlumatları."
        />
        <meta name="keywords" content="react, helmet, seo, meta" />
      </Helmet>
      <div className="p-6 lg:p-16">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-lg font-medium text-gray-700 hover:text-black transition cursor-pointer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
          {t("productDetails.back")}
        </button>

        <div className="flex flex-col lg:flex-row gap-8 items-center">
          {/* Image */}
          <div className="w-full lg:w-1/2">
            <div
              className="relative h-[400px] lg:h-[500px] border border-gray-200 rounded-md overflow-hidden"
              onMouseMove={handleMouseMove}
              onMouseLeave={() => {
                setCoords({ x: 0, y: 0 });
                setIsHovered(false);
              }}
              onMouseEnter={() => setIsHovered(true)}
            >
              <AnimatePresence mode="wait">
                {productImage && (
                  <motion.img
                    key={imageKey}
                    src={productImage}
                    alt={product.title}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{
                      opacity: 1,
                      scale: isHovered ? 1.5 : 1,
                      x: isHovered ? coords.x : 0,
                      y: isHovered ? coords.y : 0,
                    }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 w-full h-full object-contain p-4 pointer-events-none"
                  />
                )}
              </AnimatePresence>
            </div>

            {/* Small images */}
            <div className="flex gap-3 mt-4 flex-wrap relative z-10 pl-2">
              {product.imageUrls.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt={`${product.title} - ${index + 1}`}
                  className={`w-24 h-24 border ${
                    productImage === url ? "border-blue-500" : "border-gray-400"
                  } rounded-sm object-cover cursor-pointer`}
                  onClick={() => handleImageClick(url)}
                />
              ))}
            </div>
          </div>

          {/* Product info */}
          <motion.div
            className="w-full lg:w-1/2 flex flex-col gap-4"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <p className="text-3xl lg:text-5xl font-semibold">
              {product.title}
            </p>
            <p className="text-gray-600">{product.description}</p>
          </motion.div>
        </div>

        {/* Separator */}
        <div className="w-[calc(100vw-50px)] bg-gray-300 h-[1px] my-16"></div>

        {/* Related products */}
        <div>
          <h1 className="font-bold text-4xl mb-6">
            {t("productDetails.relatedProducts")}
          </h1>
          <Slider {...sliderSettings}>
            {products
              ?.filter((p) => p._id !== product._id)
              .map((item) => (
                <div
                  key={item._id}
                  className="p-2 cursor-pointer"
                  onClick={() => navigate(`/mehsullar/${item._id}`)}
                >
                  <div className="bg-white border border-gray-200 rounded-md p-2 hover:shadow-md transition">
                    <img
                      src={item.imageUrls[0]}
                      alt={item.title}
                      className="w-full h-40 object-contain rounded-md mb-2"
                    />
                    <p className="text-center font-semibold text-sm">
                      {item.title}
                    </p>
                  </div>
                </div>
              ))}
          </Slider>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
