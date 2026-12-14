import { useTranslation } from "react-i18next";
import { Action, Meta, PageHero } from "../storefront/ui";

export default function NotFound() {
  const { t } = useTranslation();
  return (
    <>
      <Meta title={t("redesign.pageMissing")} />
      <PageHero title={t("redesign.pageMissing")} />
      <div className="sf-wrap sf-section"><Action to="/">{t("navbar.home")}</Action></div>
    </>
  );
}
