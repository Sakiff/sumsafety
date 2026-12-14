import { FiArrowDownRight, FiCheckCircle, FiPackage, FiShield, FiTruck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { blogPosts } from "../../data/blogPosts";
import useFetch from "../../hooks/useFetch";
import { Action, ArticleCard, ContactStrip, Meta, ProductCard, Reveal, SectionHeading } from "../../storefront/ui";

const collections = [
  ["workwear", "blogModa2.jpg"],
  ["footwear", "catalogue-work-boot.webp"],
  ["protection", "hero_2-1320.webp"],
];
const partners = ["partner1.png", "partner2.png", "partner3.png", "partner4.svg"];
const benefits = [FiShield, FiPackage, FiTruck];

export default function Home() {
  const { t, i18n } = useTranslation();
  const { data: products } = useFetch("/products/random");
  const language = i18n.resolvedLanguage || "az";
  const questions = t("faq.questions", { returnObjects: true }).slice(0, 5);
  const features = t("advantages.items", { returnObjects: true }).slice(0, 3);

  return (
    <>
      <Meta description={t("redesign.intro")} />
      <section className="sf-home-hero">
        <img className="sf-cover" src="/assets/images/hero-1580.webp" srcSet="/assets/images/hero-840.webp 840w, /assets/images/hero-1580.webp 1580w" sizes="100vw" alt="" fetchPriority="high" />
        <Reveal className="sf-wrap sf-home-hero__body">
          <span className="sf-hero-mark"><FiShield aria-hidden="true" /> SumTekstil &amp; Safety</span>
          <h1>{t("redesign.heroFirst")}<br /><em>{t("redesign.heroSecond")}</em></h1>
          <p>{t("redesign.intro")}</p>
          <div className="sf-actions">
            <Action to="/mehsullar">{t("redesign.viewCatalog")}</Action>
            <Action secondary to="/elaqe">{t("redesign.quote")}</Action>
          </div>
        </Reveal>
      </section>
      <section className="sf-wrap sf-section">
        <Reveal><SectionHeading title={t("redesign.collections")}><Action secondary to="/mehsullar">{t("products.allProducts")}</Action></SectionHeading></Reveal>
        <div className="sf-collections">
          {collections.map(([collection, image], index) => (
            <Reveal key={collection} delay={index * 0.06}>
              <Link className={`sf-collection sf-collection--${collection}`} to={`/mehsullar?collection=${collection}`}>
                <img className="sf-cover" src={`/assets/images/${image}`} alt="" loading="lazy" />
                <div><h3>{t(`redesign.${collection}`)}</h3><FiArrowDownRight aria-hidden="true" /></div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      {Array.isArray(products) && products.length > 0 && (
        <section className="sf-band">
          <div className="sf-wrap sf-section">
            <SectionHeading title={t("redesign.featured")}><Action secondary to="/mehsullar">{t("redesign.viewCatalog")}</Action></SectionHeading>
            <div className="sf-product-grid sf-product-grid--home">
              {products.slice(0, 4).map((product) => <ProductCard key={product._id} product={product} />)}
            </div>
          </div>
        </section>
      )}
      <section className="sf-wrap sf-section sf-editorial">
        <img src="/assets/images/blogUmumi2.jpg" alt="" loading="lazy" />
        <Reveal>
          <h2>{t("about.whoWeAreTitle")}</h2>
          <p>{t("about.whoWeAreDesc")}</p>
          <Action secondary to="/haqqimizda">{t("navbar.about")}</Action>
        </Reveal>
      </section>
      <section className="sf-feature-band">
        <div className="sf-wrap sf-section">
          <SectionHeading title={t("advantages.title")} />
          <div className="sf-features">
            {features.map((feature, index) => {
              const Icon = benefits[index] || FiCheckCircle;
              return <Reveal className="sf-feature" key={feature.title} delay={index * 0.06}>
                <Icon aria-hidden="true" /><h3>{feature.title}</h3><p>{feature.description || feature.desc}</p>
              </Reveal>;
            })}
          </div>
        </div>
      </section>
      <section className="sf-wrap sf-section">
        <SectionHeading title={t("partners.title")} />
        <div className="sf-partners">{partners.map((file, index) => <img key={file} src={`/assets/images/partners/${file}`} alt={t("redesign.partner", { number: index + 1 })} loading="lazy" />)}</div>
      </section>
      <section className="sf-band">
        <div className="sf-wrap sf-section">
          <SectionHeading title={t("navbar.blog")}><Action secondary to="/blog">{t("redesign.articles")}</Action></SectionHeading>
          <div className="sf-articles">{blogPosts.slice(0, 3).map((post) => <ArticleCard key={post.id} post={post} language={language} />)}</div>
        </div>
      </section>
      <section className="sf-wrap sf-section sf-faq">
        <h2>{t("faq.title")}</h2>
        <div>{questions.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      <ContactStrip />
    </>
  );
}
