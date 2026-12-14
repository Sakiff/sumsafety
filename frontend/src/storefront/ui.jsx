import { motion, useReducedMotion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { FiArrowDownRight, FiArrowRight, FiImage } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export function Meta({ title, description }) {
  const { i18n } = useTranslation();
  return (
    <Helmet htmlAttributes={{ lang: i18n.resolvedLanguage || "az" }}>
      <title>{title ? `${title} | SumTekstil & Safety` : "SumTekstil & Safety"}</title>
      {description && <meta name="description" content={description} />}
    </Helmet>
  );
}

export function Reveal({ children, className, delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay, duration: 0.45 }}
    >
      {children}
    </motion.div>
  );
}

export function Action({ to, children, secondary = false }) {
  return (
    <Link className={`sf-button${secondary ? " sf-button--quiet" : ""}`} to={to}>
      {children}<FiArrowRight aria-hidden="true" />
    </Link>
  );
}

export function PageHero({ title, description, image, children }) {
  return (
    <section className={`sf-page-hero${image ? " sf-page-hero--photo" : ""}`}>
      {image && <img className="sf-cover" src={image} alt="" />}
      <Reveal className="sf-wrap sf-page-hero__text">
        {children}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </Reveal>
    </section>
  );
}

export function SectionHeading({ title, children }) {
  return (
    <div className="sf-section-head">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function State({ children, busy, error }) {
  return (
    <div className="sf-state" role={error ? "alert" : "status"}>
      {busy && <span className="sf-spinner" aria-hidden="true" />}
      <p>{children}</p>
    </div>
  );
}

export function ProductCard({ product }) {
  const { t } = useTranslation();
  const image = product.imageUrls?.[0];
  return (
    <Link className="sf-product-card" to={`/mehsullar/${product._id}`}>
      <div className="sf-product-card__media">
        {image ? <img src={image} alt="" loading="lazy" decoding="async" /> : <FiImage aria-hidden="true" />}
      </div>
      <div className="sf-card-copy">
        <div>
          <p className="sf-kicker">{t(`categories.${product.category}`, { defaultValue: product.category || "" })}</p>
          <h3>{product.title}</h3>
        </div>
        <FiArrowDownRight aria-hidden="true" />
      </div>
    </Link>
  );
}

export function ArticleCard({ post, language }) {
  return (
    <Link className="sf-article-card" to={`/blog/${post.id}`}>
      <img src={post.image} alt="" loading="lazy" decoding="async" />
      <div className="sf-card-copy">
        <div>
          <p className="sf-kicker">{post.category[language]} · {post.date[language]}</p>
          <h3>{post.title[language]}</h3>
        </div>
        <FiArrowDownRight aria-hidden="true" />
      </div>
    </Link>
  );
}

export function ContactStrip() {
  const { t } = useTranslation();
  return (
    <section className="sf-contact-strip">
      <div className="sf-wrap">
        <h2>{t("redesign.teamQuestion")}</h2>
        <Action to="/elaqe">{t("redesign.quote")}</Action>
      </div>
    </section>
  );
}
