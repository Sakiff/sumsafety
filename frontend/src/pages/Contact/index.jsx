import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <section
      className="py-20 px-4 sm:px-8 lg:px-16 bg-gradient-to-b from-gray-50 to-white"
      id="contact"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 to-yellow-600">
              {t("contact.title")}
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            className="bg-white rounded-xl shadow-lg overflow-hidden"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="p-8">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                {t("contact.sendMessage")}
              </h3>
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    {t("contact.fullName")}
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                    placeholder={t("contact.enterName")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    {t("contact.email")}
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                    placeholder={t("contact.enterEmail")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    {t("contact.message")}
                  </label>
                  <textarea
                    id="message"
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                    placeholder={t("contact.enterMessage")}
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => e.preventDefault()}
                >
                  <FiSend />
                  {t("contact.send")}
                </motion.button>
              </form>
            </div>
          </motion.div>

          <div className="space-y-8">
            <motion.div
              className="bg-white rounded-xl shadow-lg overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="h-64 w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=..."
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-t-xl"
                ></iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {t("contact.addressTitle")}
                </h3>
                <p className="text-gray-600 mb-2">
                  {t("contact.addressLine1")}
                </p>
                <p className="text-gray-600">{t("contact.addressLine2")}</p>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-white p-4 rounded-xl shadow-lg flex items-start gap-4">
                <div className="bg-yellow-100 p-3 rounded-full">
                  <FiMail className="text-yellow-600 text-xl" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">
                    {t("contact.emailLabel")}
                  </h4>
                  <a
                    href="mailto:contact@sumsafety.com"
                    className="text-yellow-600 hover:underline"
                  >
                    contact@sumsafety.com
                  </a>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl shadow-lg flex items-start gap-4">
                <div className="bg-yellow-100 p-3 rounded-full">
                  <FiPhone className="text-yellow-600 text-xl" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">
                    {t("contact.phoneLabel")}
                  </h4>
                  <a
                    href="tel:+994556516947"
                    className="text-yellow-600 hover:underline"
                  >
                    +994 55 651 69 47
                  </a>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg flex items-start gap-4 md:col-span-2">
                <div className="bg-yellow-100 p-3 rounded-full">
                  <FiMapPin className="text-yellow-600 text-xl" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">
                    {t("contact.workHours")}
                  </h4>
                  <p className="text-gray-600">{t("contact.workHoursText")}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
