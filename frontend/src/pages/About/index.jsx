import { motion } from "framer-motion";
import {
  FiShield,
  FiTrendingUp,
  FiGlobe,
  FiAward,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";

export default function AboutSection() {
  const primaryColor = "#FFBA00"; // Qızılı rəng
  const primaryLight = "#FFF0CC"; // Açıq qızılı

  return (
    <section
      className="bg-gradient-to-b from-white to-gray-50 py-20 px-4 md:px-8 lg:px-20"
      id="about"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4"
            style={{ backgroundColor: primaryLight, color: primaryColor }}
          >
            SumSafety
          </span>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(to right, ${primaryColor}, #FF8C00)`,
              }}
            >
              Təhlükəsizliyə Yeni Baxış
            </span>
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            SumSafety olaraq, iş geyimləri və qoruyucu vasitələr bazarında
            innovativ həllər təqdim edərək təhlükəsizlik standartlarını yenidən
            müəyyən edirik.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-96">
              <img
                src="/assets/images/blogUmumi3.jpg"
                alt="İş təhlükəsizliyi"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl w-3/4">
              <div className="flex items-center mb-2">
                <div
                  className="p-2 rounded-full mr-3"
                  style={{ backgroundColor: primaryLight }}
                >
                  <FiShield
                    className="text-xl"
                    style={{ color: primaryColor }}
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800">
                  10+ İllik Təcrübə
                </h3>
              </div>
              <p className="text-gray-600">
                Sənayedə uzun illərə dayanan təcrübəmiz
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <span
                className="text-sm font-semibold uppercase tracking-wider"
                style={{ color: primaryColor }}
              >
                Biz Kimik?
              </span>
              <h3 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
                Təhlükəsizliyin Gələcəyini Qururuq
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                SumSafety olaraq, Azərbaycan və region üzrə işçilərin
                təhlükəsizliyini və rahatlığını təmin edən innovativ həllər
                təqdim edirik. Beynəlxalq standartlara uyğun, yüksək keyfiyyətli
                məhsullarımızla sənaye sahələrində təhlükəsizlik mədəniyyətinin
                inkişafına töhfə veririk.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex">
                <div className="flex-shrink-0 mr-4">
                  <div
                    className="p-3 rounded-full"
                    style={{ backgroundColor: primaryLight }}
                  >
                    <FiCheckCircle
                      className="text-xl"
                      style={{ color: primaryColor }}
                    />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">
                    Keyfiyyət Zəmanəti
                  </h4>
                  <p className="text-gray-600 mt-1">
                    Bütün məhsullarımız beynəlxalq sertifikatlar və yerli
                    standartlara uyğunluq təsdiqinə malikdir.
                  </p>
                </div>
              </div>

              <div className="flex">
                <div className="flex-shrink-0 mr-4">
                  <div
                    className="p-3 rounded-full"
                    style={{ backgroundColor: primaryLight }}
                  >
                    <FiUsers
                      className="text-xl"
                      style={{ color: primaryColor }}
                    />
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">
                    Müştəri Mərkəzli Yanaşma
                  </h4>
                  <p className="text-gray-600 mt-1">
                    Hər bir müştərimizin ehtiyaclarına xüsusi həllər təqdim
                    edirik.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="rounded-3xl p-8 md:p-12 shadow-2xl mb-20"
          style={{
            background: `linear-gradient(to right, ${primaryColor}, #FF8C00)`,
          }}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                {
                  number: "200+",
                  label: "Müştəri",
                  icon: (
                    <FiUsers className="mx-auto text-white text-2xl mb-2" />
                  ),
                },
                {
                  number: "5000+",
                  label: "Məhsul",
                  icon: (
                    <FiAward className="mx-auto text-white text-2xl mb-2" />
                  ),
                },
                {
                  number: "10+",
                  label: "İl Təcrübə",
                  icon: (
                    <FiTrendingUp className="mx-auto text-white text-2xl mb-2" />
                  ),
                },
                {
                  number: "100%",
                  label: "Keyfiyyət",
                  icon: (
                    <FiCheckCircle className="mx-auto text-white text-2xl mb-2" />
                  ),
                },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  {stat.icon}
                  <h3 className="text-3xl md:text-4xl font-bold mb-2">
                    {stat.number}
                  </h3>
                  <p className="text-white opacity-90 font-medium">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Values Section */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              <span className="relative inline-block">
                <span
                  className="absolute bottom-0 left-0 w-full h-2 opacity-50 -z-1"
                  style={{
                    bottom: "8px",
                    backgroundColor: primaryColor,
                  }}
                ></span>
                <span className="relative">Dəyərlərimiz</span>
              </span>
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg">
              Bizim üçün vacib olan prinsiplər və iş mədəniyyətimiz
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "İnnovasiya",
                description: "Sənayedə ən son texnologiyaları tətbiq edirik",
                icon: (
                  <FiTrendingUp
                    className="text-3xl"
                    style={{ color: primaryColor }}
                  />
                ),
                bgColor: primaryLight,
              },
              {
                title: "Etibarlılıq",
                description:
                  "Məhsullarımızın keyfiyyətinə tam etibar edə bilərsiniz",
                icon: (
                  <FiShield
                    className="text-3xl"
                    style={{ color: primaryColor }}
                  />
                ),
                bgColor: primaryLight,
              },
              {
                title: "Qlobal Standartlar",
                description:
                  "Beynəlxalq təhlükəsizlik standartlarına ciddi riayət",
                icon: (
                  <FiGlobe
                    className="text-3xl"
                    style={{ color: primaryColor }}
                  />
                ),
                bgColor: primaryLight,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="p-8 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300"
                style={{ backgroundColor: item.bgColor }}
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-sm">
                    {item.icon}
                  </div>
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-3">
                  {item.title}
                </h4>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
