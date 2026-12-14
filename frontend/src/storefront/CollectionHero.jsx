import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiPause, FiPlay } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Action } from "./ui";

const slides = [
  { collection: "godekce", photo: "st-49.webp", detail: "st-19.webp" },
  { collection: "ayaqqabi", photo: "st-04.webp", detail: "st-32.webp" },
  { collection: "jilet", photo: "st-23.webp", detail: "st-26.webp" },
];

export default function CollectionHero() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const frame = useRef(null);
  const inView = useInView(frame, { amount: 0.25 });
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(!document.hidden);
  const slide = slides[current];

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (reduced || paused || hovered || !visible || !inView) return;
    const timer = window.setTimeout(() => setCurrent((index) => (index + 1) % slides.length), 6500);
    return () => window.clearTimeout(timer);
  }, [current, reduced, paused, hovered, visible, inView]);

  return (
    <section className="sf-campaign">
      <div className="sf-wrap sf-campaign__layout">
        <div className="sf-campaign__copy">
          <h1><span>{t("redesign.heroFirst")}</span><em>{t("redesign.heroSecond")}</em></h1>
          <p>{t("redesign.intro")}</p>
          <div className="sf-actions">
            <Action to="/mehsullar">{t("redesign.viewCatalog")}</Action>
            <Action secondary to="/elaqe">{t("redesign.quote")}</Action>
          </div>
        </div>
        <div className="sf-campaign__viewer" ref={frame} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
          <div className="sf-campaign__frame">
            <AnimatePresence initial={false}>
              <motion.img
                key={slide.photo}
                src={`/assets/collection/${slide.photo}`}
                alt=""
                className={`sf-campaign__image sf-campaign__image--${slide.collection}`}
                initial={reduced ? false : { opacity: 0, scale: 1.045 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.65 }}
              />
            </AnimatePresence>
            <div className="st-campaign-inset" key={slide.detail} aria-hidden="true">
              <img src={"/assets/collection/" + slide.detail} alt="" />
            </div>
            <Link className="sf-campaign__caption" to={`/mehsullar?group=${slide.collection}`} onFocus={() => setPaused(true)}>
              {t("categories." + slide.collection)}<FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <div className="sf-campaign__controls" role="group" aria-label={t("redesign.collections")}>
            {slides.map((item, index) => (
              <button key={item.collection} type="button" className="sf-campaign__thumb"
                aria-label={t("categories." + item.collection)} aria-pressed={current === index}
                onFocus={() => setPaused(true)} onClick={() => { setPaused(true); setCurrent(index); }}>
                <img src={`/assets/collection/${item.thumbnail || item.photo}`} alt="" />
              </button>
            ))}
            {!reduced && <button className="sf-campaign__play" type="button"
              aria-label={t(paused ? "redesign.playGallery" : "redesign.pauseGallery")}
              onClick={() => setPaused(!paused)}>{paused ? <FiPlay /> : <FiPause />}</button>}
          </div>
        </div>
      </div>
    </section>
  );
}
