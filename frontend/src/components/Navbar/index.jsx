import { useState } from "react";
import { useTranslation } from "react-i18next"; // i18n hook
import TopBar from "../TopBar";
import MainNavbar from "../MainNavbar";
import MobileMenu from "../MobileMenu";

export default function Navbar() {
  const { t } = useTranslation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);

  // productCategories-də label sahəsini i18n vasitəsilə alırıq
  const productCategories = [
    { label: t("categories.kostyumlar"), value: "kostyumlar" },
    { label: t("categories.eynekler"), value: "eynekler" },
    { label: t("categories.papaqlar"), value: "papaqlar" },
    { label: t("categories.qulaqliqlar"), value: "qulaqliqlar" },
    { label: t("categories.ayaqqabilar"), value: "ayaqqabilar" },
    { label: t("categories.kurtkalar"), value: "kurtkalar" },
    { label: t("categories.elcekler"), value: "elcekler" },
    { label: t("categories.nisanlar"), value: "nisanlar" },
    { label: t("categories.koynekler"), value: "koynekler" },
    { label: t("categories.muhafize"), value: "muhafize" },
    { label: t("categories.jiletler"), value: "jiletler" },
  ];

  return (
    <header className="shadow-md sticky top-0 z-50">
      <TopBar />
      <MainNavbar
        mobileMenuOpen={mobileMenuOpen}
        productCategories={productCategories}
        setMobileMenuOpen={setMobileMenuOpen}
        setShopDropdownOpen={setShopDropdownOpen}
        shopDropdownOpen={shopDropdownOpen}
      />
      <MobileMenu
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        productCategories={productCategories}
      />
    </header>
  );
}
