import { useId, useLayoutEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import {
  GiMonclerJacket, GiShirt, GiSleevelessJacket, GiSteeltoeBoots, GiToolbox, GiWinterGloves,
} from "react-icons/gi";
import { PiHardHatFill } from "react-icons/pi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { catalogPath, departments } from "./taxonomy";

const departmentIcons = {
  uniforma: GiShirt,
  godekce: GiMonclerJacket,
  jilet: GiSleevelessJacket,
  qoruma: PiHardHatFill,
  ayaqqabi: GiSteeltoeBoots,
  elcek: GiWinterGloves,
  aksesuar: GiToolbox,
};

function DepartmentIcon({ id }) {
  const Icon = departmentIcons[id];
  return Icon && <Icon className="catalog-tree__icon" aria-hidden="true" focusable="false" />;
}

export default function CatalogMenu({ selected, selectedSub, filters, onChoose }) {
  const { i18n,t } = useTranslation();
  const lang = i18n.resolvedLanguage || "az";
  const [open, setOpen] = useState(() =>
    window.matchMedia("(max-width: 760px)").matches ? selected || "" : ""
  );
  const menuId = useId();
  const trigger = useRef(null);

  const panel = useRef(null);

  useLayoutEffect(() => {
    const list = panel.current;
    if (!list || !list.closest(".st-catalog-sidebar")) return;
    function positionPanel() {
      const rowTop = list.parentElement.getBoundingClientRect().top;
      const headerBottom = document.querySelector(".sf-header")?.getBoundingClientRect().bottom || 0;
      const maxTop = window.innerHeight - list.offsetHeight - 8;
      const top = Math.max(headerBottom + 4, Math.min(rowTop, maxTop));
      list.style.setProperty("--submenu-offset", (top - rowTop) + "px");
    }
    positionPanel();
    window.addEventListener("scroll", positionPanel, { passive: true });
    window.addEventListener("resize", positionPanel);
    return () => {
      window.removeEventListener("scroll", positionPanel);
      window.removeEventListener("resize", positionPanel);
    };
  }, [open]);

  function choose() {
    setOpen("");
    onChoose?.();
  }
  return (
    <div className="catalog-tree"
      onPointerLeave={event => {
        if (event.pointerType === "mouse" && !event.currentTarget.querySelector(".catalog-tree__children :focus")) setOpen("");
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen("");
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          if (event.currentTarget.querySelector(".catalog-tree__children :focus")) trigger.current?.focus();
          setOpen("");
        }
      }}>
      <Link className="catalog-tree__all" to={catalogPath(null, null, filters)} onClick={choose}>{t("products.allProducts")}</Link>
      {departments.map(group => (
        <div key={group.id} className="catalog-tree__group" onPointerEnter={e => { if(e.pointerType === "mouse") setOpen(group.id); }}>
          <div className="catalog-tree__row" data-selected={selected === group.id}>
            <Link to={catalogPath(group.id, null, filters)} onClick={choose}>
              <DepartmentIcon id={group.id} />
              <span>{group[lang]}</span>
            </Link>
            <button type="button" aria-label={group[lang]} aria-expanded={open === group.id} aria-controls={open === group.id ? menuId + group.id : undefined}
              ref={open === group.id ? trigger : null}
              onClick={() => setOpen(open === group.id ? "" : group.id)}><FiChevronDown /></button>
          </div>
          {open === group.id && <div className="catalog-tree__children" ref={panel} id={menuId + group.id}>{group.subs.map(sub => <Link key={sub.id} to={catalogPath(group.id, sub.id, filters)} aria-current={selected === group.id && selectedSub === sub.id ? "page" : undefined} onClick={choose}>{sub[lang]}</Link>)}</div>}
        </div>
      ))}
    </div>
  );
}
