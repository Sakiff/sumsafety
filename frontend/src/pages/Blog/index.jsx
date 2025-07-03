import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiArrowRight } from "react-icons/fi";
import { blogPosts } from "../../data/blogPosts";
import BlogCard from "../../components/BlogCard/index";

const categories = ["Hamısı", "Media", "Moda", "Ümumi"];

// Animasiya variantları
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("Hamısı");
  const [isHovered, setIsHovered] = useState(null);

  const filteredPosts =
    selectedCategory === "Hamısı"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  return (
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
            Bloq Yazıları
            <span className="block w-20 h-1 bg-[#FFBA00] mt-4"></span>
          </motion.h1>

          <motion.div
            variants={item}
            className="flex flex-wrap items-center gap-3 mb-8"
          >
            <span className="flex items-center text-gray-500">
              <FiFilter className="mr-2" />
              Kategoriya:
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
                <BlogCard post={post} />

                {/* Hover effekti */}
                {isHovered === post.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-black/20 rounded-xl pointer-events-none"
                  />
                )}

                {/* Hover zamanı görünən düymə */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{
                    opacity: isHovered === post.id ? 1 : 0,
                    y: isHovered === post.id ? 0 : 10,
                  }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-6 left-6"
                >
                  <button className="flex items-center bg-white text-[#FFBA00] px-4 py-2 rounded-full shadow-lg font-medium">
                    Oxu <FiArrowRight className="ml-2" />
                  </button>
                </motion.div>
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
              Bu kateqoriyada yazı tapılmadı
            </h3>
          </motion.div>
        )}
      </div>
    </div>
  );
}
