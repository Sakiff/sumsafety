import Lookbook, { OutfitPair } from "../../storefront/Lookbook";
import { FiArrowDownRight, FiCheckCircle, FiPackage, FiShield, FiTruck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import EquipmentFinder from "../../storefront/EquipmentFinder";
import CollectionHero from "../../storefront/CollectionHero";
import { blogPosts } from "../../data/blogPosts";
import useFetch from "../../hooks/useFetch";
import { Action, ArticleCard, ContactStrip, Meta, ProductCard, Reveal, SectionHeading } from "../../storefront/ui";

import { catalogPath, departments } from "../../storefront/taxonomy";

const collections = [
  ["godekce", "st-20.webp"],
  ["ayaqqabi", "st-32.webp"],
  ["jilet", "st-25.webp"],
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
      <CollectionHero />
      <nav className="sf-category-bar" aria-label={t("products.categoriesTitle")}>
        <div className="sf-wrap">
          {departments.map(({ id: category }) => (
            <Link key={category} to={catalogPath(category)}>{t("categories." + category)}<FiArrowDownRight aria-hidden="true" /></Link>
          ))}
        </div>
      </nav>
      <section className="sf-wrap sf-section">
        <Reveal><SectionHeading title={t("redesign.collections")}><Action secondary to="/mehsullar">{t("products.allProducts")}</Action></SectionHeading></Reveal>
        <div className="sf-collections">
          {collections.map(([collection, image], index) => (
            <Reveal key={collection} delay={index * 0.06}>
              <Link className={`sf-collection sf-collection--${collection}`} to={`/mehsullar?group=${collection}`}>
                <img className="sf-cover" src={`/assets/collection/${image}`} alt="" loading="lazy" />
                <div><h3>{t("categories." + collection)}</h3><FiArrowDownRight aria-hidden="true" /></div>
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
      <Lookbook />
      <EquipmentFinder />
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
        <div className="st-marquee"><div className="st-marquee__track">{[0,1,2,3].map(copy => <div className="st-marquee__set" key={copy} aria-hidden={copy > 0 || undefined}>{partners.map((file,i) => <img key={file} src={"/assets/images/partners/" + file} alt={copy ? "" : t("redesign.partner",{number:i+1})} loading="lazy" />)}</div>)}</div></div>
      </section>
      <section className="sf-band">
        <div className="sf-wrap sf-section">
          <SectionHeading title={t("navbar.blog")}><Action secondary to="/blog">{t("redesign.articles")}</Action></SectionHeading>
          <div className="sf-articles">{blogPosts.slice(0, 3).map((post) => <ArticleCard key={post.id} post={post} language={language} />)}</div>
        </div>
      </section>
      <OutfitPair />
      <section className="sf-wrap sf-section sf-faq">
        <h2>{t("faq.title")}</h2>
        <div>{questions.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      <ContactStrip />
    </>
  );
}
