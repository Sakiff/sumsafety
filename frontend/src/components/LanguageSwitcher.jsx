import React from "react";
import { useTranslation } from "react-i18next";

const languages = [
  {
    code: "az",
    name: "Azərbaycan",
    flag: "/assets/flags/az.svg",
  },
  {
    code: "en",
    name: "English",
    flag: "/assets/flags/en.svg",
  },
  {
    code: "ru",
    name: "Русский",
    flag: "/assets/flags/ru.png",
  },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language || "az";

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("i18nextLng", lang);
  };

  return (
    <div className="flex gap-2 items-center">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => changeLanguage(lang.code)}
          className={`w-8 h-5 border-2 rounded-sm overflow-hidden hover:scale-105 transition ${
            currentLanguage === lang.code
              ? "border-blue-500"
              : "border-gray-300"
          }`}
          title={lang.name}
        >
          <img
            src={lang.flag}
            alt={lang.name}
            className="w-full h-full object-cover"
          />
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
