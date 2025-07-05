import React from "react";
import { motion } from "framer-motion";
import {
  FaShieldAlt,
  FaHandsHelping,
  FaRecycle,
  FaRegSmile,
  FaCertificate,
  FaHandshake,
  FaLeaf,
  FaHeadset,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: <FaShieldAlt className="text-3xl" />,
    title: "Təhlükəsizlik Standartları",
    description: "Beynəlxalq normativlərə uyğun sertifikatlı məhsullar",
    hoverIcon: <FaCertificate className="text-3xl" />,
  },
  {
    icon: <FaHandsHelping className="text-3xl" />,
    title: "Etibarlı Tərəfdaşlıq",
    description: "100+ yerli və xarici şirkətlə əməkdaşlıq",
    hoverIcon: <FaHandshake className="text-3xl" />,
  },
  {
    icon: <FaRecycle className="text-3xl" />,
    title: "Davamlı İstehsal",
    description: "Ekoloji materiallardan məsuliyyətli istehsal",
    hoverIcon: <FaLeaf className="text-3xl" />,
  },
  {
    icon: <FaRegSmile className="text-3xl" />,
    title: "Zəmanətli Məmnunluq",
    description: "Müştəri dəstəyi və sürətli həllər",
    hoverIcon: <FaHeadset className="text-3xl" />,
  },
];

const Features = () => {
  const navigate = useNavigate();

  return (
    <section className="px-4 sm:px-8 lg:px-16 py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            <span className="relative inline-block">
              <span
                className="absolute bottom-0 left-0 w-full h-2 bg-yellow-400 opacity-40 -z-1"
                style={{ bottom: "6px" }}
              ></span>
              <span className="relative">Üstünlüklərimiz</span>
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            SumSafety olaraq sizə təqdim etdiyimiz unikal xüsusiyyətlər
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((item, idx) => (
            <motion.div
              key={idx}
              className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              <div className="p-8 flex flex-col items-center text-center">
                <div className="relative w-20 h-20 mb-6">
                  <div className="absolute inset-0 bg-yellow-400 rounded-full opacity-10 group-hover:opacity-20 transition-all duration-300"></div>
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div className="text-yellow-500 group-hover:opacity-0 transition-all duration-300">
                      {item.icon}
                    </div>
                    <div className="absolute text-yellow-600 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      {item.hoverIcon}
                    </div>
                  </div>
                </div>
                <h3 className="font-bold text-xl text-gray-800 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 bg-yellow-50 rounded-2xl p-8 sm:p-10 border border-yellow-100"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Sizin təhlükəsizliyiniz bizim üçün ən vacibdir
            </h3>
            <p className="text-gray-600 mb-6">
              SumSafety olaraq, bütün məhsullarımızı yüksək keyfiyyət
              standartlarına uyğun hazırlayır və daim müştəri məmnuniyyətini
              qoruyuruq.
            </p>
            <button
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
              onClick={() => navigate("/haqqimizda")}
            >
              Ətraflı məlumat
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
