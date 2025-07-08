import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";
import { FiSearch, FiX } from "react-icons/fi";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

const SearchInput = ({ mobileVersion = false, onClose = () => {} }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef();
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (query.trim().length < 3) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    const delayDebounce = setTimeout(() => {
      axiosInstance
        .get(`/products/search?query=${query}&limit=4`)
        .then((res) => {
          setResults(res.data);
          setShowDropdown(true);
        })
        .catch(() => {
          setResults([]);
          setShowDropdown(false);
        });
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/mehsullar?search=${query}`);
    setShowDropdown(false);
  };

  const handleMoreClick = () => {
    navigate(`/mehsullar?search=${query}`);
    setShowDropdown(false);
  };

  return (
    <div
      className={`relative ${
        mobileVersion ? "w-full" : "w-[300px] max-w-md mx-auto"
      }`}
      ref={dropdownRef}
    >
      <form onSubmit={handleSubmit} className="relative">
        {mobileVersion && (
          <motion.button
            type="button"
            onClick={onClose}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <FiX size={20} />
          </motion.button>
        )}
        <input
          type="text"
          placeholder={t("search.placeholder")}
          className={`w-full ${
            mobileVersion ? "pl-10 pr-4" : "pl-12 pr-4"
          } py-2 rounded-full border border-gray-300 shadow-sm focus:ring-2 focus:ring-yellow-500 focus:outline-none transition-all`}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus={mobileVersion}
        />
        {!mobileVersion && (
          <FiSearch
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={18}
          />
        )}
      </form>

      {showDropdown && (
        <div className="absolute w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
          {results.length > 0 ? (
            <>
              <ul className="divide-y divide-gray-100 max-h-80 overflow-y-auto">
                {results.map((item) => (
                  <li
                    key={item._id}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm text-gray-800 transition"
                    onClick={() => {
                      navigate(`/mehsullar/${item._id}`);
                      setShowDropdown(false);
                    }}
                  >
                    <img
                      src={item.imageUrls[0] || "/no-image.png"}
                      alt={item.title}
                      className="w-20 h-20 object-contain rounded"
                    />
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={handleMoreClick}
                className="w-full px-4 py-3 text-center text-yellow-600 hover:bg-gray-50 text-sm font-medium"
              >
                {t("search.viewMore")} →
              </button>
            </>
          ) : (
            <div className="px-4 py-3 text-sm text-gray-500">
              {t("search.noResults")}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchInput;
