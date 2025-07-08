import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiClock } from "react-icons/fi";
import { useTranslation } from "react-i18next";

export default function BlogCard({ post }) {
  const { i18n } = useTranslation();
  const lang = i18n.language || "az";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 bg-white group h-[420px]"
    >
      <Link to={`/blog/${post.id}`} className="block h-full">
        {/* Şəkil hissəsi */}
        <div className="relative overflow-hidden h-56">
          <motion.img
            src={post.image}
            alt={post.title[lang]}
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Məzmun hissəsi */}
        <div className="p-6">
          <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded-full">
              {post.category[lang]}
            </span>
            <span className="flex items-center">
              <FiClock className="mr-1" size={14} />
              {post.date[lang]}
            </span>
          </div>

          <h2 className="text-xl font-bold text-gray-900 mb-3 leading-snug group-hover:text-indigo-600 transition-colors">
            {post.title[lang]}
          </h2>

          <p className="text-gray-600 line-clamp-2 mb-4">
            {post.content[lang]?.slice(0, 120) ||
              "Məqalənin qısa təsviri burada yer alır..."}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
