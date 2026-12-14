import { FiArrowLeft } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { blogPosts } from "../../data/blogPosts";
import { Action, ArticleCard, Meta, PageHero, SectionHeading } from "../../storefront/ui";

export default function BlogPost() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const language = i18n.resolvedLanguage || "az";
  const post = blogPosts.find((item) => String(item.id) === id);
  if (!post) return <div className="sf-wrap sf-section"><h1>{t("redesign.articleMissing")}</h1><Action to="/blog">{t("redesign.articles")}</Action></div>;

  return (
    <>
      <Meta title={post.title[language]} description={post.content[language].slice(0, 155)} />
      <PageHero title={post.title[language]} image={post.image}>
        <Link className="sf-back" to="/blog"><FiArrowLeft aria-hidden="true" />{t("redesign.articles")}</Link>
      </PageHero>
      <article className="sf-wrap sf-section sf-article">
        <p className="sf-kicker">{post.category[language]} · {post.date[language]}</p>
        {post.content[language].split("\n").filter((line) => line.trim()).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </article>
      <section className="sf-band">
        <div className="sf-wrap sf-section">
          <SectionHeading title={t("redesign.relatedArticles")} />
          <div className="sf-articles">{blogPosts.filter((item) => item.id !== post.id).slice(0, 3).map((item) => <ArticleCard key={item.id} post={item} language={language} />)}</div>
        </div>
      </section>
    </>
  );
}
