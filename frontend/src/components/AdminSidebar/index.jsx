import React from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../../api/axios";
import { FiLogOut, FiSettings, FiPackage } from "react-icons/fi";

const AdminSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/auth/logout");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <div className="w-64 h-screen bg-gray-800 text-white fixed left-0 top-0 shadow-lg">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">Admin Paneli</h1>
      </div>

      <nav className="mt-6">
        <div className="px-4 py-2">
          <Link
            to="/admin/mehsullar"
            className="flex items-center px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
          >
            <FiPackage className="mr-3" />
            <span>Məhsullar</span>
          </Link>
        </div>

        <div className="px-4 py-2 mt-2">
          <div className="group">
            <button className="flex items-center w-full px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md transition-colors">
              <FiSettings className="mr-3" />
              <span>Parametrlər</span>
            </button>
            <div className="mt-1 ml-8 hidden group-hover:block">
              <Link
                to="/admin/sifreni-deyismek"
                className="block px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                Parolu dəyişmək
              </Link>
            </div>
          </div>
        </div>

        <div className="px-4 py-2 mt-2">
          <button
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white rounded-md transition-colors"
          >
            <FiLogOut className="mr-3" />
            <span>Çıxış</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default AdminSidebar;
