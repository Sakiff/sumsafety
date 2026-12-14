import { useEffect, useState } from "react";
import { FiSearch, FiSliders } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useFetch from "../../hooks/useFetch";
import { categories, collections } from "../../storefront/catalog";
import { Meta, PageHero, ProductCard, State } from "../../storefront/ui";

export default function Products() {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();
  const requestedCollection = params.get("collection");
  const collection = Object.hasOwn(collections, requestedCollection) ? requestedCollection : "";
  const visibleCategories = collection ? collections[collection] : categories;
  const requestedCategory = params.get("cat");
  const category = visibleCategories.includes(requestedCategory) ? requestedCategory : "";
  const query = params.get("search")?.trim() || "";
  const [text, setText] = useState(query);
  useEffect(() => setText(query), [query]);

  const endpoint = query ? `/products/search?query=${encodeURIComponent(query)}`
    : category ? `/products/category/${category}` : "/products";
  const { data, loading, error } = useFetch(endpoint);
  const products = Array.isArray(data)
    ? data.filter((product) => category ? product.category === category : !collection || visibleCategories.includes(product.category)) : [];
  const heading = category ? t(`categories.${category}`) : t(collection ? `redesign.${collection}` : "products.allProducts");

  function update(nextCategory, nextQuery) {
    const next = new URLSearchParams();
    if (collection) next.set("collection", collection);
    if (nextCategory) next.set("cat", nextCategory);
    if (nextQuery) next.set("search", nextQuery);
    setParams(next);
  }

  return (
    <>
      <Meta title={heading} description={t("redesign.catalogDescription")} />
      <PageHero title={collection ? t(`redesign.${collection}`) : t("navbar.catalog")} description={t("redesign.catalogDescription")} image="/assets/images/hero_2-1320.webp" />
      <div className="sf-wrap sf-section sf-catalog">
        <aside className="sf-filter">
          <label className="sf-filter__title" htmlFor="sf-category"><FiSliders aria-hidden="true" />{t("products.categoriesTitle")}</label>
          <select id="sf-category" value={category} onChange={(event) => update(event.target.value, query)}>
            <option value="">{t("categories.all")}</option>
            {visibleCategories.map((item) => <option key={item} value={item}>{t(`categories.${item}`)}</option>)}
          </select>
          {collection && <Link className="sf-filter__reset" to="/mehsullar">{t("products.allProducts")}</Link>}
          <div className="sf-filter__list">
            {["", ...visibleCategories].map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => update(item, query)}>{t(`categories.${item || "all"}`)}</button>)}
          </div>
        </aside>
        <section className="sf-catalog__results" aria-busy={loading}>
          <form className="sf-product-search" role="search" onSubmit={(event) => {
            event.preventDefault();
            update(category, text.trim());
          }}>
            <input type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder={t("search.placeholder")} aria-label={t("search.placeholder")} />
            <button type="submit" className="sf-button">{t("redesign.search")}<FiSearch aria-hidden="true" /></button>
          </form>
          <div className="sf-catalog__title">
            <h2>{query ? t("products.searchResults", { query }) : heading}</h2>
            {!loading && !error && <p>{t("redesign.resultCount", { count: products.length })}</p>}
          </div>
          {loading ? <State busy>{t("redesign.loading")}</State>
            : error ? <State error>{t("products.error")}</State>
              : products.length ? <div className="sf-product-grid">{products.map((product) => <ProductCard key={product._id} product={product} />)}</div>
                : <State>{t(query ? "search.noResults" : "products.noProductsInCategory")}</State>}
        </section>
      </div>
    </>
  );
}
