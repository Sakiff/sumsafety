import React, { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";
import useFetch from "../../hooks/useFetch";
import { motion } from "framer-motion";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

const ProductPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("cat") || "all";
  const searchQuery = searchParams.get("search");

  const categories = [
    { label: t("categories.all"), value: "all" },
    { label: t("categories.kostyumlar"), value: "kostyumlar" },
    { label: t("categories.eynekler"), value: "eynekler" },
    { label: t("categories.papaqlar"), value: "papaqlar" },
    { label: t("categories.qulaqliqlar"), value: "qulaqliqlar" },
    { label: t("categories.ayaqqabilar"), value: "ayaqqabilar" },
    { label: t("categories.kurtkalar"), value: "kurtkalar" },
    { label: t("categories.elcekler"), value: "elcekler" },
    { label: t("categories.nisanlar"), value: "nisanlar" },
    { label: t("categories.koynekler"), value: "koynekler" },
    { label: t("categories.muhafize"), value: "muhafize" },
    { label: t("categories.jiletler"), value: "jiletler" },
  ];

  const [selectedValue, setSelectedValue] = useState(initialCategory);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setSelectedValue(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const selectedLabel =
    categories.find((cat) => cat.value === selectedValue)?.label ||
    t("categories.all");

  const url = searchQuery
    ? `/products/search?query=${encodeURIComponent(searchQuery)}`
    : selectedValue === "all"
    ? "/products"
    : `/products/category/${selectedValue}`;

  const { data: products, loading, error } = useFetch(url);

  useEffect(() => {
    if (products) {
      window.scrollTo({ top: 0 });
    }
  }, [products]);

  return (
    <>
      <Helmet>
        <title>SumTekstil | Kataloq</title>
        <meta
          name="description"
          content="Sizin brendin məhsullar kataloqu — bütün məhsullar bir yerdə."
        />
        <meta name="keywords" content="react, helmet, seo, meta" />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
        {/* Floating Category Selector (Mobile) */}
        <motion.div
          className={`lg:hidden fixed z-20 w-full px-4 transition-all duration-300 ${
            isScrolled
              ? "pt-2 pb-3 bg-white shadow-md"
              : "pt-4 pb-4 bg-transparent"
          }`}
          initial={{ y: -100 }}
          animate={{ y: 0 }}
        >
          <div className="w-full">
            <p className="text-sm font-semibold mb-2 text-gray-700 pl-1">
              {t("products.selectCategory")}
            </p>
            <div className="relative">
              <select
                value={selectedValue}
                onChange={(e) => {
                  const newValue = e.target.value;
                  setSelectedValue(newValue);
                  setSearchParams(newValue === "all" ? {} : { cat: newValue });
                }}
                className={`block w-full p-3 text-sm rounded-xl shadow-lg appearance-none focus:outline-none focus:ring-2 pr-10 transition-all ${
                  isScrolled
                    ? "border border-gray-200 bg-white text-gray-700 focus:ring-yellow-400"
                    : "border-2 border-yellow-400 bg-yellow-50 text-gray-800 focus:ring-yellow-500"
                }`}
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <svg
                  className={`w-5 h-5 ${
                    isScrolled ? "text-yellow-500" : "text-yellow-600"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="pt-24 lg:pt-10 px-4 sm:px-6 lg:px-10 pb-10">
          <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
            {/* Sidebar */}
            <div className="hidden lg:block w-64 flex-shrink-0">
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white/20">
                <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  {t("products.categoriesTitle")}
                </h2>
                <ul className="space-y-2">
                  {categories.map((cat) => (
                    <li key={cat.value}>
                      <button
                        onClick={() => {
                          setSelectedValue(cat.value);
                          setSearchParams(
                            cat.value === "all" ? {} : { cat: cat.value }
                          );
                        }}
                        className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          selectedValue === cat.value
                            ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-md"
                            : "bg-white/90 hover:bg-gray-100 text-gray-700 shadow-sm"
                        }`}
                      >
                        {cat.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Product Grid */}
            <div className="flex-1">
              <motion.div
                className="my-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                  {searchQuery
                    ? t("products.searchResults", { query: searchQuery })
                    : selectedLabel === t("categories.all")
                    ? t("products.allProducts")
                    : selectedLabel}
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full"></div>
              </motion.div>

              {loading ? (
                <LoadingSpinner />
              ) : error ? (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
                  <p className="text-red-700 font-medium">
                    {t("products.error")}: {error.message}
                  </p>
                </div>
              ) : products?.length === 0 ? (
                <div className="text-center py-12">
                  <div className="inline-block p-6 bg-white rounded-full shadow-lg mb-4">
                    <svg
                      className="w-12 h-12 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-medium text-gray-700 mb-2">
                    {t("products.notFound")}
                  </h3>
                  <p className="text-gray-500">
                    {t("products.noProductsInCategory")}
                  </p>
                </div>
              ) : (
                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductPage;
