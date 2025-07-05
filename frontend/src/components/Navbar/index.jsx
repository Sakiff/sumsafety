import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiSearch, FiChevronDown, FiChevronUp } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import TopBar from "../TopBar";
import MainNavbar from "../MainNavbar";
import MobileMenu from "../MobileMenu";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);

  const productCategories = [
    { label: "Kostyumlar", value: "kostyumlar" },
    { label: "Eynəklər", value: "eynekler" },
    { label: "Papaqlar", value: "papaqlar" },
    { label: "Qulaqlıqlar", value: "qulaqliqlar" },
    { label: "Ayaqqabılar", value: "ayaqqabilar" },
    { label: "Kurtkalar", value: "kurtkalar" },
    { label: "Əlcəklər", value: "elcekler" },
    { label: "Nişanlar və kəmərlər", value: "nisanlar" },
    { label: "Köynəklər", value: "koynekler" },
    { label: "Mühafizə və tibb geyimləri", value: "muhafize" },
    { label: "Jiletlər və aşbaz geyimləri", value: "jiletler" },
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
