import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";

const languages = [
  {
    code: "az",
    name: "AZ",
    fullName: "Azərbaycan",
    flag: "/assets/flags/az.svg",
  },
  {
    code: "en",
    name: "EN",
    fullName: "English",
    flag: "/assets/flags/en.svg",
  },
  {
    code: "ru",
    name: "RU",
    fullName: "Русский",
    flag: "/assets/flags/ru.png",
  },
];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language || "az";
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();
  const [isAnimating, setIsAnimating] = useState(false);

  const selectedLang = languages.find((lang) => lang.code === currentLanguage);

  const changeLanguage = (lang) => {
    setIsAnimating(true);
    setTimeout(() => {
      i18n.changeLanguage(lang);
      localStorage.setItem("i18nextLng", lang);
      setIsOpen(false);
      setIsAnimating(false);
    }, 300);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-1 rounded-full transition-all duration-300 ${
          isOpen
            ? "bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg"
            : "bg-white hover:bg-gray-100 shadow-md"
        }`}
      >
        <div
          className={`relative w-6 h-6 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <div
            className={`absolute inset-0 bg-white rounded-full ${
              isOpen ? "scale-0" : "scale-100"
            } transition-all duration-300`}
          >
            <img
              src={selectedLang.flag}
              alt={selectedLang.fullName}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div
            className={`absolute inset-0 flex items-center justify-center ${
              isOpen ? "scale-100" : "scale-0"
            } transition-all duration-300`}
          >
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              viewBox="0 0 24 24"
            >
              <path d="M5 15l7-7 7 7" />
            </svg>
          </div>
        </div>
        <span
          className={`text-sm font-medium transition-colors duration-300 ${
            isOpen ? "text-white" : "text-gray-800"
          }`}
        >
          {selectedLang.name}
        </span>
      </button>

      <div
        className={`absolute right-0 z-20 mt-2 origin-top-right transition-all duration-300 ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200 min-w-[120px]">
          <div className="py-1">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`flex items-center gap-3 w-full px-4 py-2 text-sm transition-all duration-200 ${
                  currentLanguage === lang.code
                    ? "bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 font-medium"
                    : "hover:bg-gray-50 text-gray-700"
                } ${
                  isAnimating && currentLanguage === lang.code
                    ? "animate-pulse"
                    : ""
                }`}
              >
                <div className="relative w-5 h-5">
                  <img
                    src={lang.flag}
                    alt={lang.fullName}
                    className="w-full h-full object-cover rounded-full"
                  />
                  {currentLanguage === lang.code && (
                    <div className="absolute -right-1 -bottom-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <span>{lang.name}</span>
                {currentLanguage === lang.code && (
                  <svg
                    className="ml-auto w-4 h-4 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSwitcher;
