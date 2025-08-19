import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import { toast } from "react-hot-toast";
import { useState } from "react";

const Contact = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (hasSubmittedOnce && !recaptchaToken) {
      toast.error("Zəhmət olmasa 'robot deyiləm' seçimindən keçin.");
      return;
    }

    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID, // Service ID
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, // Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY // Public Key
      )
      .then(() => {
        toast.success("Mesaj uğurla göndərildi!");
        setFormData({ name: "", email: "", message: "" });
        setRecaptchaToken(null);
        setHasSubmittedOnce(true);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Xəta baş verdi:", error);
        toast.error("Mesaj göndərilmədi. Zəhmət olmasa yenidən cəhd edin.");
        setLoading(false);
      });
  };

  return (
    <>
      <Helmet>
        <title>SumTekstil | Əlaqə</title>
        <meta
          name="description"
          content="Bizimlə əlaqə saxlayın — telefon, e-poçt və ünvan məlumatları."
        />
        <meta name="keywords" content="react, helmet, seo, meta" />
      </Helmet>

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
                <form className="space-y-6" onSubmit={handleSubmit}>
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
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                      placeholder={t("contact.enterName")}
                      required
                      disabled={loading}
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
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                      placeholder={t("contact.enterEmail")}
                      required
                      disabled={loading}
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
                      name="message"
                      rows="4"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent outline-none transition"
                      placeholder={t("contact.enterMessage")}
                      required
                      disabled={loading}
                    ></textarea>
                  </div>

                  {hasSubmittedOnce && (
                    <ReCAPTCHA
                      sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                      onChange={(token) => setRecaptchaToken(token)}
                      theme="light"
                    />
                  )}

                  <motion.button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading}
                  >
                    <FiSend />
                    {t("contact.send")}
                  </motion.button>
                </form>
              </div>
            </motion.div>

            {/* Ünvan və digər hissələr eyni qalır */}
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
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d693.4674107562527!2d49.85961379745069!3d40.41437701568884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1saz!2saz!4v1755081814589!5m2!1saz!2saz"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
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
                      href="mailto:info@sumtekstil.com"
                      className="text-yellow-600 hover:underline"
                    >
                      info@sumtekstil.com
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
                    <p className="text-gray-600">
                      {t("contact.workHoursText")}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
