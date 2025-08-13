import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter } from "react-icons/fi";
import { blogPosts } from "../../data/blogPosts";
import BlogCard from "../../components/BlogCard/index";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

// Dilə uyğun kateqoriyalar
const localizedCategories = {
  az: ["Hamısı", "Media", "Moda", "Ümumi"],
  en: ["All", "Media", "Fashion", "General"],
  ru: ["Все", "Медиа", "Мода", "Общее"],
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

export default function Blog() {
  const { i18n } = useTranslation();
  const lang = i18n.language || "az";
  const categories = localizedCategories[lang];
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [isHovered, setIsHovered] = useState(null);

  // 🌐 Dil dəyişdikdə 0-cı kateqoriyanı seç
  useEffect(() => {
    setSelectedCategory(localizedCategories[lang][0]);
  }, [lang]);

  const filteredPosts =
    selectedCategory === categories[0]
      ? blogPosts
      : blogPosts.filter((post) => post.category[lang] === selectedCategory);

  return (
    <>
      <Helmet>
        <title>SumTekstil | Blog</title>
        <meta
          name="description"
          content="Sizin brendin blog yazıları və xəbərləri."
        />
        <meta name="keywords" content="react, helmet, seo, meta" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Başlıq və Filter */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={container}
            className="mb-12"
          >
            <motion.h1
              variants={item}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            >
              {lang === "az" && "Bloq Yazıları"}
              {lang === "en" && "Blog Posts"}
              {lang === "ru" && "Блог Статьи"}
              <span className="block w-20 h-1 bg-[#FFBA00] mt-4"></span>
            </motion.h1>

            <motion.div
              variants={item}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <span className="flex items-center text-gray-500">
                <FiFilter className="mr-2" />
                {lang === "az" && "Kategoriya:"}
                {lang === "en" && "Category:"}
                {lang === "ru" && "Категория:"}
              </span>
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === cat
                      ? "bg-[#FFBA00] text-white shadow-md"
                      : "bg-white text-gray-700 shadow-sm hover:shadow-md"
                  }`}
                >
                  {cat}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>

          {/* Bloq Kartları */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredPosts.map((post) => (
                <motion.div
                  key={post.id}
                  variants={item}
                  layout
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                  onMouseEnter={() => setIsHovered(post.id)}
                  onMouseLeave={() => setIsHovered(null)}
                >
                  <BlogCard post={post} lang={lang} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Boş nəticə üçün */}
          {filteredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <h3 className="text-xl text-gray-500">
                {lang === "az" && "Bu kateqoriyada yazı tapılmadı"}
                {lang === "en" && "No posts found in this category"}
                {lang === "ru" && "Посты в этой категории не найдены"}
              </h3>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
