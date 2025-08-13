import React from "react";
import { motion } from "framer-motion";
import {
  FiShield,
  FiTrendingUp,
  FiGlobe,
  FiAward,
  FiUsers,
  FiCheckCircle,
} from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

export default function AboutSection() {
  const primaryColor = "#FFBA00"; // Qızılı rəng
  const primaryLight = "#FFF0CC"; // Açıq qızılı
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>SumTekstil | Haqqımızda</title>
        <meta
          name="description"
          content="SumTekstil haqqında — tarixçəmiz, missiyamız və dəyərlərimiz."
        />
        <meta name="keywords" content="react, helmet, seo, meta" />
      </Helmet>
      <section
        className="bg-gradient-to-b from-white to-gray-50 py-20 px-4 md:px-8 lg:px-20"
        id="about"
      >
        <div className="max-w-7xl mx-auto">
          {/* Header */}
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
              {t("about.tag")}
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
                {t("about.title")}
              </span>
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              {t("about.description")}
            </motion.p>
          </motion.div>

          {/* Main Content */}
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
                  alt={t("about.tag")}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-3 bg-white p-6 rounded-2xl shadow-xl w-3/4">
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
                    {t("about.experience")}
                  </h3>
                </div>
                <p className="text-gray-600">{t("about.experienceDesc")}</p>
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
                  {t("about.whoWeAre")}
                </span>
                <h3 className="text-3xl font-bold text-gray-900 mt-2 mb-4">
                  {t("about.whoWeAreTitle")}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {t("about.whoWeAreDesc")}
                </p>
              </div>

              <div className="space-y-6">
                <Feature
                  icon={<FiCheckCircle />}
                  title={t("about.quality")}
                  desc={t("about.qualityDesc")}
                  primaryColor={primaryColor}
                  primaryLight={primaryLight}
                />
                <Feature
                  icon={<FiUsers />}
                  title={t("about.customer")}
                  desc={t("about.customerDesc")}
                  primaryColor={primaryColor}
                  primaryLight={primaryLight}
                />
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
                    label: t("about.stats.customers"),
                    icon: (
                      <FiUsers className="mx-auto text-white text-2xl mb-2" />
                    ),
                  },
                  {
                    number: "5000+",
                    label: t("about.stats.products"),
                    icon: (
                      <FiAward className="mx-auto text-white text-2xl mb-2" />
                    ),
                  },
                  {
                    number: "10+",
                    label: t("about.stats.experience"),
                    icon: (
                      <FiTrendingUp className="mx-auto text-white text-2xl mb-2" />
                    ),
                  },
                  {
                    number: "100%",
                    label: t("about.stats.quality"),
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
              <h3 className="text-3xl font-bold text-gray-900 mb-6 relative inline-block">
                <span
                  className="absolute bottom-0 left-0 w-full h-2 opacity-50 -z-1"
                  style={{ backgroundColor: primaryColor, bottom: "8px" }}
                />
                <span className="relative">{t("about.valuesTitle")}</span>
              </h3>
              <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                {t("about.valuesDesc")}
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {["innovation", "reliability", "global"].map((key, index) => {
                const icons = {
                  innovation: (
                    <FiTrendingUp
                      className="text-3xl"
                      style={{ color: primaryColor }}
                    />
                  ),
                  reliability: (
                    <FiShield
                      className="text-3xl"
                      style={{ color: primaryColor }}
                    />
                  ),
                  global: (
                    <FiGlobe
                      className="text-3xl"
                      style={{ color: primaryColor }}
                    />
                  ),
                };
                return (
                  <motion.div
                    key={key}
                    className="p-8 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300"
                    style={{ backgroundColor: primaryLight }}
                    whileHover={{ y: -10 }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <div className="mb-6">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-sm">
                        {icons[key]}
                      </div>
                    </div>
                    <h4 className="text-xl font-bold text-gray-800 mb-3">
                      {t(`about.values.${key}.title`)}
                    </h4>
                    <p className="text-gray-600">
                      {t(`about.values.${key}.desc`)}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Feature({ icon, title, desc, primaryColor, primaryLight }) {
  return (
    <div className="flex">
      <div className="flex-shrink-0 mr-4">
        <div
          className="p-3 rounded-full"
          style={{ backgroundColor: primaryLight }}
        >
          {React.cloneElement(icon, {
            className: "text-xl",
            style: { color: primaryColor },
          })}
        </div>
      </div>
      <div>
        <h4 className="text-lg font-semibold text-gray-800">{title}</h4>
        <p className="text-gray-600 mt-1">{desc}</p>
      </div>
    </div>
  );
}
