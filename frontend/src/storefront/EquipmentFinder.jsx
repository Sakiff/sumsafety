import { useState } from "react";
import { FiArrowUpRight, FiPlus } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const items = [
  { category: "papaqlar", x: "23%", y: "43%" },
  { category: "qulaqliqlar", x: "50%", y: "47%" },
  { category: "eynekler", x: "78%", y: "53%" },
  { category: "elcekler", x: "58%", y: "76%" },
];

export default function EquipmentFinder() {
  const { t } = useTranslation();
  const [active, setActive] = useState(items[0].category);
  return (
    <section className="sf-wrap sf-section sf-finder">
      <div className="sf-finder__photo">
        <img src="/assets/images/hero_2-1320.webp" width="1320" height="943" alt={t("redesign.equipmentPhoto")} loading="lazy" />
        {items.map(({ category, x, y }) => (
          <button type="button" key={category} className="sf-finder__pin"
            style={{ left: x, top: y }} aria-label={t("categories." + category)}
            aria-pressed={active === category} onClick={() => setActive(category)}>
            <FiPlus aria-hidden="true" />
          </button>
        ))}
        <Link className="sf-finder__selection" to={"/mehsullar?cat=" + active}>
          <span key={active}>{t("categories." + active)}</span><FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div>
        <h2>{t("redesign.findEquipment")}</h2>
        <p>{t("redesign.findEquipmentHint")}</p>
        <ul>{items.map(({ category }) => (
          <li key={category}>
            <Link data-active={active === category} to={"/mehsullar?cat=" + category}
              onFocus={() => setActive(category)} onMouseEnter={() => setActive(category)}>
              {t("categories." + category)}<FiArrowUpRight aria-hidden="true" />
            </Link>
          </li>
        ))}</ul>
      </div>
    </section>
  );
}
