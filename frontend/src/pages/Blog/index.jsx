import { useState } from "react";
import { useTranslation } from "react-i18next";
import { blogPosts } from "../../data/blogPosts";
import { ArticleCard, Meta, PageHero, State } from "../../storefront/ui";

export default function Blog() {
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage || "az";
  const [category, setCategory] = useState("");
  const groups = [...new Map(blogPosts.map((post) => [post.category.az, post.category])).values()];
  const posts = category ? blogPosts.filter((post) => post.category.az === category) : blogPosts;

  return (
    <>
      <Meta title={t("navbar.blog")} description={t("redesign.blogDescription")} />
      <PageHero title={t("redesign.articles")} description={t("redesign.blogDescription")} image="/assets/collection/st-50.webp" />
      <section className="sf-wrap sf-section">
        <div className="sf-tabs" aria-label={t("products.categoriesTitle")}>
          <button type="button" aria-pressed={!category} onClick={() => setCategory("")}>{t("categories.all")}</button>
          {groups.map((group) => <button key={group.az} type="button" aria-pressed={group.az === category} onClick={() => setCategory(group.az)}>{group[language]}</button>)}
        </div>
        {posts.length ? <div className="sf-articles">{posts.map((post) => <ArticleCard key={post.id} post={post} language={language} />)}</div> : <State>{t("redesign.articleMissing")}</State>}
      </section>
    </>
  );
}
