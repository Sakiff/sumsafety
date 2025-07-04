import React, { useState, useRef } from "react";
import { FaChevronDown, FaChevronUp, FaQuestionCircle } from "react-icons/fa";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "react-router-dom";

const faqData = [
  {
    question: "SumSafety hansı sahələr üçün iş geyimləri təklif edir?",
    answer:
      "SumSafety tikinti, sənaye, logistika, səhiyyə və daha bir çox sahələr üçün sertifikatlı iş geyimləri və təhlükəsizlik vasitələri təqdim edir. Məhsullarımız EN ISO 20471, EN ISO 11612 kimi beynəlxalq standartlara uyğundur.",
    category: "Ümumi suallar",
  },
  {
    question: "Minimum sifariş miqdarı varmı?",
    answer:
      "Bəli, korporativ sifarişlər üçün minimum miqdar tələbi tətbiq olunur. Ətraflı məlumat üçün satış komandamızla əlaqə saxlayın. Pərakəndə alıcılar üçün minimum miqdar tələbi yoxdur.",
    category: "Sifariş prosesi",
  },
  {
    question: "Brend loqosunun geyim üzərində çapı mümkündürmü?",
    answer:
      "Bəli, şirkət loqonuzun və ya adınızın geyim üzərində çapı mümkündür. Biz həm termal transfer, həm də tikmə üsulu ilə fərdiləşdirmə təklif edirik. Çap üçün vektor formatlı (AI, EPS) fayl təqdim etməyiniz tövsiyə olunur.",
    category: "Fərdiləşdirmə",
  },
  {
    question: "Çatdırılma müddəti nə qədərdir?",
    answer:
      "Stokda olan məhsullar üçün çatdırılma 1-3 iş günü ərzində baş tutur. Xüsusi sifarişlərdə müddət məhsul və miqdardan asılı olaraq 7-14 iş günü arasında dəyişir. Bakı şəhəri daxilində çatdırılma pulsuzdur.",
    category: "Çatdırılma",
  },
  {
    question: "Məhsulların keyfiyyət zəmanəti varmı?",
    answer:
      "Bəli, bütün məhsullarımız üçün 6 ay rəsmi zəmanət veririk. Material və tikiş qüsurlarına görə əvəzetmə və ya geri qaytarma hüququnuz qorunur. Zəmanət şərtləri məhsul növündən asılı olaraq dəyişə bilər.",
    category: "Zəmanət",
  },
  {
    question: "Ödəniş üsulları hansılardır?",
    answer:
      "Nağd, kartla ödəniş, bank köçürməsi və hissə-hissə ödəniş seçimləri təqdim edirik. Korporativ müştərilər üçün 30 günə qədər təxirə salınmış ödəniş imkanı var.",
    category: "Ödəniş",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [activeCategory, setActiveCategory] = useState("Hamısı");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const categories = [
    "Hamısı",
    ...new Set(faqData.map((item) => item.category)),
  ];
  const filteredFaqs =
    activeCategory === "Hamısı"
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
              FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-600">
                Tez-tez verilən suallar
              </span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              SumSafety ilə əlaqəli ən çox verilən suallar və cavabları
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category, index) => (
              <motion.button
                key={index}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-yellow-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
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
                        {faq.category === "Sifariş prosesi" && (
                          <div className="mt-4">
                            <button className="text-sm font-medium text-yellow-600 hover:text-yellow-700 underline">
                              Satış nümayəndəsi ilə əlaqə saxlayın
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
            <p className="text-gray-600 mb-6">
              Suallarınızın cavabını tapa bilmədiniz?
            </p>
            <button className="px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300">
              <Link to="/elaqe">Bizimlə əlaqə saxlayın</Link>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
