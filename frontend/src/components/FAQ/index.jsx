import React, { useState, useRef } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { motion, AnimatePresence, useInView } from "framer-motion";

const faqData = [
  {
    question: "SumSafety hansı sahələr üçün iş geyimləri təklif edir?",
    answer:
      "SumSafety tikinti, sənaye, logistika, səhiyyə və daha bir çox sahələr üçün sertifikatlı iş geyimləri və təhlükəsizlik vasitələri təqdim edir.",
  },
  {
    question: "Minimum sifariş miqdarı varmı?",
    answer:
      "Bəli, korporativ sifarişlər üçün minimum miqdar tələbi tətbiq olunur. Əlavə məlumat üçün satış komandamızla əlaqə saxlayın.",
  },
  {
    question: "Brend loqosunun geyim üzərində çapı mümkündürmü?",
    answer:
      "Bəli, şirkət loqonuzun və ya adınızın geyim üzərində çapı mümkündür. Biz həm termal transfer, həm də tikmə üsulu ilə fərdiləşdirmə təklif edirik.",
  },
  {
    question: "Çatdırılma müddəti nə qədərdir?",
    answer:
      "Stokda olan məhsullar üçün çatdırılma 1-3 iş günü ərzində baş tutur. Xüsusi sifarişlərdə müddət məhsul və miqdardan asılı olaraq dəyişir.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="px-6 sm:px-16 py-16 bg-[#F5F5F5]" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mx-auto "
      >
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-black mb-12">
          Tez-tez verilən suallar
        </h2>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <motion.div
              key={index}
              layout
              transition={{ layout: { duration: 0.4, ease: "easeInOut" } }}
              className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between px-6 py-4 text-left text-black font-medium text-lg focus:outline-none"
              >
                <span>{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaChevronDown
                    className={`ml-2 ${
                      openIndex === index ? "text-yellow-500" : "text-black"
                    }`}
                  />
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
                    <div className="px-6 pb-4 text-gray-600">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default FAQ;
