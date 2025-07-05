import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import useFetch from "../../hooks/useFetch";

const SearchInput = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const {
    data: searchResults,
    loading,
    error,
  } = useFetch(
    debouncedTerm.length >= 3
      ? `/products/search?query=${encodeURIComponent(debouncedTerm)}&limit=4`
      : null
  );

  const searchRef = useRef(null);

  // Debounce searchTerm (400ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedTerm(searchTerm.trim());
    }, 400);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Açıq dropdown-u bağlamaq üçün
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Məhsula kliklənəndə
  const handleProductClick = (id) => {
    setSearchOpen(false);
    setSearchTerm("");
    navigate(`/mehsullar/${id}`);
  };

  // Daha çox nəticəyə baxmaq
  const handleSeeMore = () => {
    setSearchOpen(false);
    navigate(`/mehsullar?search=${encodeURIComponent(debouncedTerm)}`);
    setSearchTerm("");
  };

  // Dropdown-un açılması üçün focus və ya searchResults gələndə aç
  useEffect(() => {
    if (
      (searchResults && searchResults.length > 0) ||
      (debouncedTerm && !loading)
    ) {
      setSearchOpen(true);
    } else {
      setSearchOpen(false);
    }
  }, [searchResults, debouncedTerm, loading]);

  return (
    <div ref={searchRef} className="relative ml-6 w-56">
      <input
        type="text"
        className="w-full px-4 py-2 rounded-full text-black bg-amber-50 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm transition-all"
        placeholder="Axtarış..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onFocus={() => {
          if ((searchResults && searchResults.length > 0) || debouncedTerm) {
            setSearchOpen(true);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" && debouncedTerm.length >= 3) {
            handleSeeMore();
          }
        }}
      />
      <FiSearch className="absolute top-2.5 right-3 text-gray-500" />

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white text-black rounded-md shadow-lg max-h-80 overflow-y-auto z-50"
          >
            {loading && (
              <div className="p-4 text-center text-gray-600">Yüklənir...</div>
            )}

            {!loading && error && (
              <div className="p-4 text-center text-red-600">
                Xəta baş verdi, zəhmət olmasa yenidən cəhd edin.
              </div>
            )}

            {!loading &&
              !error &&
              searchResults &&
              searchResults.length === 0 && (
                <div className="p-4 text-center text-gray-600">
                  Axtarışınıza uyğun məhsul tapılmadı
                </div>
              )}

            {!loading &&
              !error &&
              searchResults &&
              searchResults.length > 0 && (
                <>
                  <ul>
                    {searchResults.map((product) => (
                      <li
                        key={product._id}
                        className="cursor-pointer hover:bg-amber-100 px-4 py-2 border-b border-gray-200"
                        onClick={() => handleProductClick(product._id)}
                      >
                        {product.title}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={handleSeeMore}
                    className="w-full text-center bg-amber-400 hover:bg-amber-300 py-2 rounded-b-md font-semibold"
                  >
                    Daha çox nəticəyə bax →
                  </button>
                </>
              )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchInput;
