import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { catalogPath } from "./taxonomy";
import { SectionHeading } from "./ui";

const outfits = [
  { group: "godekce", photos: ["14","19","20","48","49","50"] },
  { group: "jilet", photos: ["23","25","26"] },
  { group: "ayaqqabi", photos: ["04","32","36","44","45"] },
];

export default function Lookbook() {
  const { t } = useTranslation();
  const [group,setGroup] = useState(outfits[0]);
  return (
    <section className="st-lookbook">
      <div className="sf-wrap sf-section">
        <SectionHeading title={t("edition.lookbook")} />
        <div className="sf-tabs">{outfits.map(item => <button key={item.group} aria-pressed={group === item} onClick={() => setGroup(item)}>{t("categories." + item.group)}</button>)}</div>
        <div key={group.group} className="st-lookbook__rail">{group.photos.map(id => (
          <Link to={catalogPath(group.group)} key={id} className="st-sample">
            <img src={"/assets/collection/st-" + id + ".webp"} loading="lazy" alt="" />
            <span>{t("edition.models." + id)}<FiArrowUpRight /></span>
          </Link>
        ))}</div>
      </div>
    </section>
  );
}

export function OutfitPair() {
  const { t } = useTranslation();
  return <section className="sf-wrap sf-section st-pair">
    <div><h2>{t("edition.pairTitle")}</h2><p>{t("edition.pairText")}</p></div>
    {["20","32"].map((id,i) => <Link key={id} to={catalogPath(i ? "ayaqqabi" : "godekce")}>
      <img src={"/assets/collection/st-" + id + ".webp"} alt="" loading="lazy" />
      <span>{t("edition.models." + id)} <FiArrowUpRight /></span>
    </Link>)}
  </section>;
}
