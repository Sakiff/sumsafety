import LocationMap from "../../storefront/LocationMap";
import { useState } from "react";
import { FiArrowUpRight, FiClock, FiMail, FiMapPin, FiPhone, FiSend } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import { toast } from "react-hot-toast";
import { contact } from "../../storefront/catalog";
import { Meta, PageHero } from "../../storefront/ui";

function ContactForm({ product }) {
  const { t } = useTranslation();
  const [sending, setSending] = useState(false);
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [captcha, setCaptcha] = useState(null);
  const [captchaVersion, setCaptchaVersion] = useState(0);
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const configured = Boolean(serviceId && templateId && publicKey);
  const needsCaptcha = submittedOnce && Boolean(siteKey);

  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    if (needsCaptcha && !captcha) {
      toast.error(t("redesign.captcha"));
      return;
    }

    const form = event.currentTarget;
    const fields = new FormData(form);
    if (!configured) {
      const subject = product ? t("redesign.quoteMessage", { product }) : t("contact.sendMessage");
      const body = `${fields.get("name")} (${fields.get("email")})\n\n${fields.get("message")}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setSending(true);
    try {
      await emailjs.send(serviceId, templateId, {
        from_name: fields.get("name"),
        from_email: fields.get("email"),
        message: fields.get("message"),
      }, { publicKey });
      toast.success(t("redesign.sent"));
      form.reset();
      setSubmittedOnce(true);
      setCaptcha(null);
      setCaptchaVersion((version) => version + 1);
    } catch {
      toast.error(t("redesign.sendError"));
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="sf-contact-form" onSubmit={submit}>
      <h2>{t("contact.sendMessage")}</h2>
      <label>{t("contact.fullName")}<input name="name" autoComplete="name" placeholder={t("contact.enterName")} required /></label>
      <label>{t("contact.email")}<input name="email" type="email" autoComplete="email" placeholder={t("contact.enterEmail")} required /></label>
      <label>{t("contact.message")}<textarea name="message" rows="6" required placeholder={t("contact.enterMessage")} defaultValue={product ? `${t("redesign.quoteMessage", { product })}\n\n` : ""} /></label>
      {needsCaptcha && <ReCAPTCHA key={captchaVersion} sitekey={siteKey} onChange={setCaptcha} />}
      <button className="sf-button" type="submit" disabled={sending}>{t(sending ? "redesign.loading" : configured ? "contact.send" : "redesign.emailUs")}<FiSend aria-hidden="true" /></button>
    </form>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const product = params.get("product") || "";
  return (
    <>
      <Meta title={t("contact.title")} description={t("contact.subtitle")} />
      <PageHero title={t(product ? "redesign.quote" : "contact.title")} description={t("contact.subtitle")} image="/assets/collection/st-49.webp" />
      <div className="sf-wrap sf-section sf-contact-grid">
        <div className="sf-contact-info">
          <h2>{t("navbar.contact")}</h2>
          <a href={`tel:${contact.phone}`}><FiPhone /><span><small>{t("contact.phoneLabel")}</small>{t("topBar.phone")}</span></a>
          <a href={`mailto:${contact.email}`}><FiMail /><span><small>{t("contact.emailLabel")}</small>{contact.email}</span></a>
          <a href={contact.map}><FiMapPin /><span><small>{t("contact.addressTitle")}</small>{t("topBar.location")}</span><FiArrowUpRight /></a>
          <div><FiClock /><span><small>{t("contact.workHours")}</small>{t("contact.workHoursText")}</span></div>
          <a className="sf-button" href={contact.whatsapp}>WhatsApp <FiArrowUpRight /></a>
        </div>
        <ContactForm key={product} product={product} />
      </div>
      <section className="sf-wrap st-contact-location"><h2>{t("contact.addressTitle")}</h2><LocationMap /></section>
    </>
  );
}
