import { useEffect, useState } from "react";
import { FiSearch, FiSliders } from "react-icons/fi";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useFetch from "../../hooks/useFetch";
import CatalogMenu from "../../storefront/CatalogMenu";
import { departments, inDepartment, inSubcategory } from "../../storefront/taxonomy";
import { categories, collections } from "../../storefront/catalog";
import { Meta, PageHero, ProductCard, State } from "../../storefront/ui";

export default function Products() {
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage || "az";
  const [params, setParams] = useSearchParams();
  const requestedCollection = params.get("collection");
  const collection = Object.hasOwn(collections, requestedCollection) ? requestedCollection : "";
  const visibleCategories = collection ? collections[collection] : categories;
  const requestedCategory = params.get("cat");
  const category = visibleCategories.includes(requestedCategory) ? requestedCategory : "";
  const query = params.get("search")?.trim() || "";
  const [text, setText] = useState(query);
  useEffect(() => setText(query), [query]);

  const encoded = (requestedCategory || "").split("/");
  const group = departments.find(item => item.id === (params.get("group") || encoded[0]));
  const sub = group?.subs.find(item => item.id === (params.get("sub") || encoded[1]));
  const sort = params.get("sort") || "default";
  const endpoint = query ? "/products/search?" + new URLSearchParams({ query }) : "/products";
  const { data, loading, error } = useFetch(endpoint);
  const products = (Array.isArray(data) ? data : []).filter(product => {
    if (sub) return inSubcategory(product, group, sub);
    if (group) return inDepartment(product, group);
    if (category) return product.category === category;
    if (!collection || visibleCategories.includes(product.category)) return true;
    return departments.some(dept => dept.legacy.some(code => visibleCategories.includes(code)) && inDepartment(product, dept));
  });
  if (sort === "az" || sort === "za") {
    products.sort((a,b) => a.title.localeCompare(b.title, lang) * (sort === "az" ? 1 : -1));
  }
  const heading = sub?.[lang] || group?.[lang] || (category ? t("categories." + category) : t(collection ? "redesign." + collection : "products.allProducts"));
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key,value);
    else next.delete(key);
    setParams(next);
  }

  return (
    <>
      <Meta title={heading} description={t("redesign.catalogDescription")} />
      <PageHero title={group?.[lang] || (collection ? t("redesign." + collection) : t("navbar.catalog"))} description={t("redesign.catalogDescription")} image="/assets/collection/st-19.webp" />
      <div className="sf-wrap sf-section sf-catalog">
        <aside className="st-catalog-sidebar">
          <h2><FiSliders />{t("products.categoriesTitle")}</h2>
          <CatalogMenu key={group?.id || "all"} selected={group?.id} selectedSub={sub?.id} filters={params} />
        </aside>
        <section className="sf-catalog__results" aria-busy={loading}>
          <form className="sf-product-search" role="search" onSubmit={(event) => {
            event.preventDefault();
            update("search", text.trim());
          }}>
            <input type="search" value={text} onChange={(event) => setText(event.target.value)} placeholder={t("search.placeholder")} aria-label={t("search.placeholder")} />
            <button type="submit" className="sf-button">{t("redesign.search")}<FiSearch aria-hidden="true" /></button>
          </form>
          <div className="st-sort"><label>{t("edition.sort")} <select value={sort} onChange={event => update("sort",event.target.value)}>
            <option value="default">{t("edition.newest")}</option><option value="az">A → Z</option><option value="za">Z → A</option>
          </select></label>{(group || category || collection || query || sort !== "default") && <Link to="/mehsullar">{t("edition.reset")}</Link>}</div>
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
