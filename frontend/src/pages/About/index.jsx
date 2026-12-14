import { createElement } from "react";
import { FiCheckCircle, FiGlobe, FiShield } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { Action, ContactStrip, Meta, PageHero, Reveal, SectionHeading } from "../../storefront/ui";

const values = [["innovation", FiGlobe], ["reliability", FiShield], ["global", FiCheckCircle]];

export default function About() {
  const { t } = useTranslation();
  return (
    <>
      <Meta title={t("navbar.about")} description={t("about.description")} />
      <PageHero title={t("navbar.about")} description={t("about.description")} image="/assets/images/blogUmumi2.jpg" />
      <section className="sf-wrap sf-section sf-editorial">
        <img src="/assets/images/blogModa3.jpg" alt="" />
        <Reveal>
          <h2>{t("about.whoWeAreTitle")}</h2>
          <p>{t("about.whoWeAreDesc")}</p>
          <Action secondary to="/mehsullar">{t("redesign.viewCatalog")}</Action>
        </Reveal>
      </section>
      <section className="sf-feature-band">
        <div className="sf-wrap sf-section">
          <SectionHeading title={t("about.valuesTitle")} />
          <div className="sf-features">{values.map(([key, Icon], i) => (
            <Reveal className="sf-feature" delay={i * 0.06} key={key}>
              {createElement(Icon, { "aria-hidden": true })}<h3>{t(`about.values.${key}.title`)}</h3><p>{t(`about.values.${key}.desc`)}</p>
            </Reveal>
          ))}</div>
        </div>
      </section>
      <section className="sf-wrap sf-section sf-editorial sf-editorial--reverse">
        <img src="/assets/images/hero_2-1320.webp" alt="" loading="lazy" />
        <Reveal>
          <h2>{t("about.customer")}</h2>
          <p>{t("about.customerDesc")}</p>
          <Action secondary to="/elaqe">{t("navbar.contact")}</Action>
        </Reveal>
      </section>
      <ContactStrip />
    </>
  );
}
