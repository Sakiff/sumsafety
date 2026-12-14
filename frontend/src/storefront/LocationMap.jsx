import { FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { contact } from "./catalog";

export default function LocationMap() {
  const { t } = useTranslation();
  return (
    <div className="st-map">
      <iframe title={t("contact.addressTitle")} src="https://maps.google.com/maps?q=40.4143807,49.8596585&z=16&output=embed" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
      <a href={contact.map} target="_blank" rel="noreferrer"><FiMapPin />{t("topBar.location")}<FiArrowUpRight /></a>
    </div>
  );
}
