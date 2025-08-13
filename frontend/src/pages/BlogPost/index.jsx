import { useParams, Link } from "react-router-dom";
import { blogPosts } from "../../data/blogPosts.js";
import { motion } from "framer-motion";
import { FiArrowLeft, FiClock } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

export default function BlogPost() {
  const { id } = useParams();
  const { i18n } = useTranslation();
  const lang = i18n.language || "az";

  const post = blogPosts.find((p) => p.id === parseInt(id));
  if (!post) return <div className="p-8 text-center">Post tapılmadı.</div>;

  const otherPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 4);

  // Animasiya variantları
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>SumTekstil | Blog Yazısı {id}</title>
        <meta
          name="description"
          content={`Blog yazısı ${id} haqqında ətraflı məlumat və faydalı məzmun.`}
        />
        <meta name="keywords" content="react, helmet, seo, meta" />
      </Helmet>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="min-h-screen bg-gradient-to-br from-gray-50 to-white"
      >
        {/* Üst Nav */}
        <nav className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <Link
                to="/blog"
                className="flex items-center text-gray-700 hover:text-[#FFBA00] transition-colors"
              >
                <FiArrowLeft className="mr-2" />
                {lang === "az" && "Geri"}
                {lang === "en" && "Back"}
                {lang === "ru" && "Назад"}
              </Link>
            </div>
          </div>
        </nav>

        {/* Əsas Məzmun */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Post */}
          <motion.article
            variants={itemVariants}
            className="lg:col-span-3 bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100"
          >
            <motion.img
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
              src={post.image}
              alt={post.title[lang]}
              className="w-full h-96 object-cover"
            />

            <div className="p-8">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="px-3 py-1 bg-indigo-100 text-[#FFBA00] text-sm font-medium rounded-full">
                  {post.category[lang]}
                </span>
                <div className="flex items-center text-gray-500 text-sm">
                  <FiClock className="mr-1" />
                  <span>{post.date[lang]}</span>
                </div>
                <span className="text-sm text-gray-500">
                  {lang === "az" && "5 dəq. oxu"}
                  {lang === "en" && "5 min read"}
                  {lang === "ru" && "5 мин чтения"}
                </span>
              </div>

              <motion.h1
                variants={itemVariants}
                className="text-4xl font-bold text-gray-900 mb-6 leading-tight"
              >
                {post.title[lang]}
              </motion.h1>

              <motion.div
                variants={itemVariants}
                className="prose prose-lg max-w-none text-gray-700"
              >
                {post.content[lang].split("\n").map((paragraph, i) => (
                  <p key={i} className="mb-6 last:mb-0">
                    {paragraph}
                  </p>
                ))}
              </motion.div>
            </div>
          </motion.article>

          {/* Digər postlar */}
          <motion.aside
            variants={itemVariants}
            className="lg:col-span-1 space-y-8"
          >
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">
                {lang === "az" && "Digər yazılar"}
                {lang === "en" && "Other posts"}
                {lang === "ru" && "Другие статьи"}
              </h3>
              <div className="space-y-4">
                {otherPosts.map((p) => (
                  <motion.div whileHover={{ y: -2 }} key={p.id}>
                    <Link to={`/blog/${p.id}`} className="block group">
                      <div className="overflow-hidden rounded-lg mb-2">
                        <img
                          src={p.image}
                          alt={p.title[lang]}
                          className="w-full h-32 object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div>
                        <span className="text-xs font-medium text-indigo-600">
                          {p.category[lang]}
                        </span>
                        <h4 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                          {p.title[lang]}
                        </h4>
                        <p className="text-xs text-gray-500 mt-1">
                          {p.date[lang]}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.aside>
        </main>
      </motion.div>
    </>
  );
}
