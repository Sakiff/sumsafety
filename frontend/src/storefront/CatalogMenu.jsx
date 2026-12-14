import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { catalogPath, departments } from "./taxonomy";

export default function CatalogMenu({ selected, selectedSub, filters, onChoose }) {
  const { i18n,t } = useTranslation();
  const lang = i18n.resolvedLanguage || "az";
  const [open,setOpen] = useState(selected || "");
  return (
    <div className="catalog-tree">
      <Link className="catalog-tree__all" to={catalogPath(null, null, filters)} onClick={onChoose}>{t("products.allProducts")}</Link>
      {departments.map(group => (
        <div key={group.id} className="catalog-tree__group" onPointerEnter={e => { if(e.pointerType === "mouse") setOpen(group.id); }}>
          <div className="catalog-tree__row" data-selected={selected === group.id}>
            <Link to={catalogPath(group.id, null, filters)} onClick={onChoose}>{group[lang]}</Link>
            <button type="button" aria-label={group[lang]} aria-expanded={open === group.id} onClick={() => setOpen(open === group.id ? "" : group.id)}><FiChevronDown /></button>
          </div>
          {open === group.id && <div className="catalog-tree__children">{group.subs.map(sub => <Link key={sub.id} to={catalogPath(group.id, sub.id, filters)} aria-current={selected === group.id && selectedSub === sub.id ? "page" : undefined} onClick={onChoose}>{sub[lang]}</Link>)}</div>}
        </div>
      ))}
    </div>
  );
}
