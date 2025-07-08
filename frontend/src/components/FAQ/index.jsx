import React, { useState, useRef } from "react";
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from "react-icons/fa";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const FAQ = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const categories = [
    { key: "all", label: t("faq.categories.all") },
    { key: "general", label: t("faq.categories.general") },
    { key: "order", label: t("faq.categories.order") },
    { key: "customization", label: t("faq.categories.customization") },
    { key: "delivery", label: t("faq.categories.delivery") },
    { key: "warranty", label: t("faq.categories.warranty") },
    { key: "payment", label: t("faq.categories.payment") },
  ];

  const faqData = t("faq.questions", { returnObjects: true });

  const filteredFaqs =
    activeCategory === "all"
      ? faqData
      : faqData.filter((faq) => faq.category === activeCategory);

  return (
    <section
      className="px-4 sm:px-8 lg:px-16 py-20 bg-gradient-to-b from-gray-50 to-white"
      ref={ref}
      id="faq"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center bg-yellow-100 text-yellow-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <FaQuestionCircle className="mr-2" />
              {t("faq.faqLabel")}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-600">
                {t("faq.title")}
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t("faq.subtitle")}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map(({ key, label }) => (
              <motion.button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === key
                    ? "bg-yellow-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {label}
              </motion.button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, index) => (
              <motion.div
                key={index}
                layout
                transition={{ layout: { duration: 0.4, ease: "easeInOut" } }}
                className={`bg-white rounded-xl shadow-md overflow-hidden border-l-4 ${
                  openIndex === index
                    ? "border-yellow-500"
                    : "border-transparent"
                }`}
                whileHover={{
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none"
                >
                  <span className="text-lg font-semibold text-gray-800">
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="ml-4 flex-shrink-0"
                  >
                    {openIndex === index ? (
                      <FaChevronUp className="text-yellow-500" />
                    ) : (
                      <FaChevronDown className="text-gray-400" />
                    )}
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                        {faq.answer}
                        {faq.category === "order" && (
                          <div className="mt-4">
                            <button className="text-sm font-medium text-yellow-600 hover:text-yellow-700 underline">
                              {t("faq.contact.salesContact")}
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <p className="text-gray-600 mb-6">{t("faq.contact.notFound")}</p>
            <button className="px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
              <Link to="/elaqe">{t("faq.contact.button")}</Link>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
