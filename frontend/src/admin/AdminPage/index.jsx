import React from "react";
import { motion } from "framer-motion";
import { FiSmile } from "react-icons/fi";

const AdminPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-8"
    >
      <div className="bg-white rounded-3xl shadow-md border border-gray-100 p-10 max-w-4xl mx-auto text-center">
        <div className="flex flex-col items-center justify-center">
          <FiSmile className="text-blue-500 text-6xl mb-4" />
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Admin panelə xoş gəlmisiniz!
          </h1>
          <p className="text-gray-600 max-w-xl">
            Sol tərəfdəki menyudan idarəetmə funksiyalarına keçid edə
            bilərsiniz. Burada siz məhsulları əlavə edə, silə, düzəlişlər edə və
            sistemə nəzarət edə bilərsiniz.
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default AdminPage;
