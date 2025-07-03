import React from "react";
import { motion } from "framer-motion";
import styles from "./WhyUs.module.css";

const cardData = [
  {
    id: "01",
    image: "/assets/images/trophy.png",
    title: "İllərin təcrübəsinə əsaslanaraq",
    description:
      "Biz illərlə formalaşmış bilik və təcrübəmizlə müştəri məmnuniyyətini ön planda tutur ehtiyaclarını dərindən anlayır, keyfiyyətli məhsullar təqdim edirik.",
  },
  {
    id: "02",
    image: "/assets/images/award.png",
    title: "KEYFİYYƏTƏ ZƏMANƏT",
    description:
      "Bütün məhsullarımız uzunömürlü və yüksək keyfiyyətli materiallardan hazırlanır. Hər alışınız bizim zəmanətimiz altındadır.",
  },
  {
    id: "03",
    image: "/assets/images/price.png",
    title: "ƏN YAXŞI QİYMƏT ZƏMANƏTİ",
    description:
      "Eyni məhsulu daha ucuz qiymətə tapsanız, biz həmin qiyməti uyğunlaşdırırıq. Büdcənizi düşünürük.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const WhyUs = () => {
  return (
    <section className="px-6 sm:px-16">
      <motion.div
        className="bg-[#F5F5F5] rounded-xl relative px-6 sm:px-16 py-16 overflow-hidden"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Background Fade Text */}
        <div className="absolute inset-5 flex justify-center items-start pointer-events-none select-none z-0">
          <h1
            className={`text-4xl lg:text-6xl font-black text-gray-200 ${styles.maskFade}`}
          >
            BİZİ SEÇMƏK ÜÇÜN SƏBƏBLƏR
          </h1>
        </div>

        {/* Main Title */}
        <h1 className="relative z-10 text-center font-bold text-3xl sm:text-4xl text-black mb-16">
          SƏBƏBLƏR AŞAĞIDADIR
        </h1>

        {/* Cards */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cardData.map((card, index) => (
            <motion.div
              key={card.id}
              className="relative flex flex-col gap-4 rounded-lg bg-white p-8 pt-12 shadow-md min-h-[340px]"
              custom={index}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Card Number with Fade */}
              <div
                className={`absolute top-4 right-6 text-4xl font-black text-gray-200 ${styles.maskFade}`}
              >
                {card.id}
              </div>

              <img src={card.image} alt={card.title} className="w-16 h-16" />

              <h2 className="uppercase font-bold text-xl text-black">
                {card.title}
              </h2>
              <p className="text-gray-600">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default WhyUs;
