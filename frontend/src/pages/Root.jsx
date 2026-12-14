import { motion, useReducedMotion, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiMenu, FiPhone, FiSearch, FiShield, FiX } from "react-icons/fi";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useFetch from "../hooks/useFetch";
import { categories, contact } from "../storefront/catalog";
import "../storefront/storefront.css";

const pages = [
  ["/", "navbar.home"], ["/mehsullar", "navbar.catalog"], ["/haqqimizda", "navbar.about"],
  ["/blog", "navbar.blog"], ["/elaqe", "navbar.contact"],
];

function Brand() {
  return (
    <Link className="sf-brand" to="/" aria-label="SumTekstil & Safety">
      <span className="sf-brand__icon"><FiShield aria-hidden="true" /></span>
      <span>SumTekstil<span className="sf-brand__sub">&amp; SAFETY</span></span>
    </Link>
  );
}

function HeaderSearch({ onClose }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const input = useRef(null);
  const [query, setQuery] = useState("");
  const [requestedQuery, setRequestedQuery] = useState("");
  const trimmedQuery = query.trim();
  useEffect(() => input.current?.focus(), []);
  useEffect(() => {
    const timer = setTimeout(() => setRequestedQuery(trimmedQuery), 240);
    return () => clearTimeout(timer);
  }, [trimmedQuery]);

  const endpoint = requestedQuery.length >= 2
    ? "/products/search?" + new URLSearchParams({ query: requestedQuery, limit: "4" })
    : null;
  const { data } = useFetch(endpoint);
  const suggestions = trimmedQuery === requestedQuery && Array.isArray(data) ? data.slice(0, 4) : [];

  function search(event) {
    event.preventDefault();
    if (!trimmedQuery) return;
    navigate("/mehsullar?" + new URLSearchParams({ search: trimmedQuery }));
    onClose();
  }

  return (
    <div className="sf-wrap sf-header__search-panel">
      <form className="sf-header__search" role="search" onSubmit={search}>
        <input ref={input} type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("search.placeholder")} aria-label={t("search.placeholder")} />
        <button className="sf-button" type="submit">{t("redesign.search")}<FiSearch aria-hidden="true" /></button>
      </form>
      {suggestions.length > 0 && <ul className="sf-search-results">
        {suggestions.map((item) => <li key={item._id}>
          <Link to={"/mehsullar/" + item._id} onClick={onClose}>{item.title}<FiArrowUpRight aria-hidden="true" /></Link>
        </li>)}
      </ul>}
    </div>
  );
}

function Header() {
  const { t, i18n } = useTranslation();
  const [panel, setPanel] = useState("");
  const searchToggle = useRef(null);

  return (
    <header className="sf-header" onKeyDown={(event) => {
      if (event.key === "Escape") {
        if (panel === "search") searchToggle.current?.focus();
        setPanel("");
      }
    }}>
      <div className="sf-wrap sf-header__row">
        <Brand />
        <nav className="sf-desktop-nav" aria-label={t("redesign.navigation")}>
          {pages.map(([path, label]) => <NavLink key={path} to={path} end={path === "/"} onClick={() => setPanel("")}>{t(label)}</NavLink>)}
        </nav>
        <div className="sf-header__actions">
          <button ref={searchToggle} type="button" className="sf-icon-button" aria-label={t("search.placeholder")} aria-expanded={panel === "search"} onClick={() => setPanel(panel === "search" ? "" : "search")}><FiSearch /></button>
          <select className="sf-language" aria-label={t("redesign.language")} value={i18n.resolvedLanguage || "az"} onChange={(event) => i18n.changeLanguage(event.target.value)}>
            <option value="az">AZ</option><option value="en">EN</option><option value="ru">RU</option>
          </select>
          <Link className="sf-button sf-header__quote" to="/elaqe" onClick={() => setPanel("")}>{t("redesign.quote")}<FiArrowUpRight aria-hidden="true" /></Link>
          <button type="button" className="sf-icon-button sf-menu-button" aria-label={t("redesign.navigation")} aria-expanded={panel === "menu"} onClick={() => setPanel(panel === "menu" ? "" : "menu")}>{panel === "menu" ? <FiX /> : <FiMenu />}</button>
        </div>
      </div>
      {panel === "search" && <HeaderSearch onClose={() => setPanel("")} />}
      {panel === "menu" && <nav className="sf-wrap sf-mobile-nav" aria-label={t("redesign.navigation")}>
        {pages.map(([path, label]) => <NavLink key={path} to={path} end={path === "/"} onClick={() => setPanel("")}>{t(label)}<FiArrowUpRight aria-hidden="true" /></NavLink>)}
      </nav>}
    </header>
  );
}

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="sf-footer">
      <div className="sf-wrap">
        <div className="sf-footer__grid">
          <div><Brand /><p>{t("redesign.intro")}</p></div>
          <div><h2>{t("redesign.navigation")}</h2>{pages.slice(1).map(([path, label]) => <Link key={path} to={path}>{t(label)}</Link>)}</div>
          <div><h2>{t("products.categoriesTitle")}</h2>{categories.slice(0, 4).map((category) => <Link key={category} to={`/mehsullar?cat=${category}`}>{t(`categories.${category}`)}</Link>)}</div>
          <div><h2>{t("navbar.contact")}</h2><a href={`tel:${contact.phone}`}><FiPhone aria-hidden="true" />{t("topBar.phone")}</a><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.whatsapp}>WhatsApp <FiArrowUpRight aria-hidden="true" /></a></div>
        </div>
        <p className="sf-footer__legal">© {new Date().getFullYear()} SumTekstil &amp; Safety. {t("footer.rights")}</p>
      </div>
    </footer>
  );
}

export default function Root() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const { t } = useTranslation();
  return (
    <div className="sf-site">
      <a className="sf-skip" href="#site-content">{t("redesign.skip")}</a>
      <Header />
      {!reduced && <motion.div aria-hidden="true" className="sf-read-progress" style={{ scaleX: scrollYProgress }} />}
      <main key={pathname} id="site-content" tabIndex={-1}><Outlet /></main>
      <Footer />
    </div>
  );
}
