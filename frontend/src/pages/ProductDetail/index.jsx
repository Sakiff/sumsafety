import { useState } from "react";
import { FiArrowLeft, FiArrowRight, FiImage, FiMessageCircle } from "react-icons/fi";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useFetch from "../../hooks/useFetch";
import { contact } from "../../storefront/catalog";
import { departments, inDepartment } from "../../storefront/taxonomy";
import { Action, Meta, ProductCard, SectionHeading, State } from "../../storefront/ui";

const apparelDepartments = departments.filter(({ id }) =>
  ["uniforma", "godekce", "jilet"].includes(id)
);

function Gallery({ images, title, apparel }) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const current = images[index];
  return (
    <div className="sf-gallery" data-apparel={apparel}>
      <div className="sf-gallery__hero">
        {current ? <img key={current} src={current} alt={title} fetchPriority="high" /> : <FiImage aria-hidden="true" />}
      </div>
      {images.length > 1 && (
        <div className="sf-gallery__navigation">
          <div className="sf-gallery__thumbs">
            {images.map((image, position) => (
              <button type="button" key={`${image}-${position}`} aria-pressed={position === index} aria-label={t("redesign.photo", { number: position + 1 })} onClick={() => setIndex(position)}>
                <img src={image} alt="" loading="lazy" />
              </button>
            ))}
          </div>
          <div className="sf-gallery__controls">
            <button type="button" className="sf-icon-button" aria-label={t("redesign.previousPhoto")} onClick={() => setIndex((value) => (value + images.length - 1) % images.length)}><FiArrowLeft aria-hidden="true" /></button>
            <button type="button" className="sf-icon-button" aria-label={t("redesign.nextPhoto")} onClick={() => setIndex((value) => (value + 1) % images.length)}><FiArrowRight aria-hidden="true" /></button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { t } = useTranslation();
  const { data: product, loading, error } = useFetch(`/products/${encodeURIComponent(id)}`);
  const { data: group } = useFetch(product?.category ? `/products/category/${encodeURIComponent(product.category)}` : null);

  if (loading) return <div className="sf-wrap sf-section"><State busy>{t("redesign.loading")}</State></div>;
  if (error || !product) return <div className="sf-wrap sf-section"><State error>{t(error?.response?.status === 404 ? "products.notFound" : "products.error")}</State><Action to="/mehsullar">{t("redesign.viewCatalog")}</Action></div>;

  const related = Array.isArray(group) ? group.filter((item) => item._id !== product._id).slice(0, 4) : [];
  const apparel = apparelDepartments.some((department) => inDepartment(product, department));
  const quote = new URLSearchParams({ product: product.title });
  const message = t("redesign.quoteMessage", { product: product.title });

  return (
    <div className="sf-wrap sf-section sf-detail">
      <Meta title={product.title} description={product.description} />
      <Link className="sf-back" to={product.category ? `/mehsullar?cat=${encodeURIComponent(product.category)}` : "/mehsullar"}><FiArrowLeft aria-hidden="true" />{t("navbar.catalog")}</Link>
      <section className="sf-detail__grid">
        <Gallery key={product._id} images={product.imageUrls || []} title={product.title} apparel={apparel} />
        <div className="sf-detail__copy">
          <p className="sf-kicker">{t(`categories.${product.category}`, { defaultValue: product.category || "" })}</p>
          <h1>{product.title}</h1>
          {product.description && <p className="sf-detail__description">{product.description}</p>}
          <div className="sf-actions">
            <Action to={`/elaqe?${quote}`}>{t("redesign.quote")}</Action>
            <a className="sf-button sf-button--quiet" href={`${contact.whatsapp}?text=${encodeURIComponent(message)}`}>WhatsApp <FiMessageCircle aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      {related.length > 0 && <section className="sf-section sf-related">
        <SectionHeading title={t("productDetails.relatedProducts")} />
        <div className="sf-product-grid sf-product-grid--home">{related.map((item) => <ProductCard product={item} key={item._id} />)}</div>
      </section>}
    </div>
  );
}
