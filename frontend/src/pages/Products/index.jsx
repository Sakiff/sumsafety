import React, { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";
import useFetch from "../../hooks/useFetch";
import { motion } from "framer-motion";
import LoadingSpinner from "../../components/LoadingSpinner";

// Frontend görünən ad (label), backendə uyğun dəyər (value/slug)
const categories = [
  { label: "Hamısı", value: "all" },
  { label: "Kostyumlar", value: "kostyumlar" },
  { label: "Eynəklər", value: "eynekler" },
  { label: "Papaqlar", value: "papaqlar" },
  { label: "Qulaqlıqlar", value: "qulaqliqlar" },
  { label: "Ayaqqabılar", value: "ayaqqabilar" },
  { label: "Kurtkalar", value: "kurtkalar" },
  { label: "Əlcəklər", value: "elcekler" },
  { label: "Nişanlar və kəmərlər", value: "nisanlar" },
  { label: "Köynəklər", value: "koynekler" },
  { label: "Mühafizə və tibb geyimləri", value: "muhafize" },
  { label: "Jiletlər və aşbaz geyimləri", value: "jiletler" },
];

const ProductPage = () => {
  const [selectedValue, setSelectedValue] = useState("all");

  const selectedLabel =
    categories.find((cat) => cat.value === selectedValue)?.label || "Hamısı";

  const url =
    selectedValue === "all"
      ? "/products"
      : `/products/category/${selectedValue}`;

  const { data: products, loading, error } = useFetch(url);

  useEffect(() => {
    if (products) {
      window.scrollTo({ top: 0 });
    }
  }, [products]);

  return (
    <div className="px-4 sm:px-6 lg:px-10 py-10 bg-gray-50 min-h-screen">
      {/* Mobile Select */}
      <div className="lg:hidden mb-6">
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Kateqoriya seçin
        </label>
        <select
          value={selectedValue}
          onChange={(e) => setSelectedValue(e.target.value)}
          className="block w-full p-3 text-sm border border-gray-300 rounded-md shadow-sm focus:ring-yellow-500 focus:border-yellow-500"
        >
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar - only on lg+ */}
        <div className="hidden lg:block w-1/5">
          <h2 className="text-xl font-bold mb-4 text-gray-700">
            Kateqoriyalar
          </h2>
          <ul className="flex flex-col gap-2">
            {categories.map((cat) => (
              <li
                key={cat.value}
                onClick={() => setSelectedValue(cat.value)}
                className={`cursor-pointer px-4 py-2 rounded-lg text-sm text-gray-700 border border-gray-300 transition duration-200 ${
                  selectedValue === cat.value
                    ? "bg-[#FFB900] text-white border-yellow-500"
                    : "hover:bg-yellow-100"
                }`}
              >
                {cat.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Product Grid */}
        <div className="w-full lg:w-4/5">
          <motion.h2
            className="text-2xl font-bold text-gray-800 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {selectedLabel == "Hamısı" ? "Bütün məhsullar" : selectedLabel}
          </motion.h2>

          {loading ? (
            <LoadingSpinner />
          ) : error ? (
            <p className="text-red-600">Xəta baş verdi: {error.message}</p>
          ) : products?.length === 0 ? (
            <p className="text-gray-600">Məhsul tapılmadı.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
