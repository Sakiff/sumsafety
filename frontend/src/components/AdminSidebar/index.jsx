import { createElement } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiGrid, FiLogOut, FiPackage, FiSettings, FiShield } from "react-icons/fi";
import axiosInstance from "../../api/axios";

const links = [
  ["/admin", "İcmal", FiGrid],
  ["/admin/mehsullar", "Məhsullar", FiPackage],
  ["/admin/sifreni-deyismek", "Parolu dəyişmək", FiSettings],
];

export default function AdminSidebar() {
  const navigate = useNavigate();
  async function logout() {
    try {
      await axiosInstance.post("/auth/logout");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  }
  return (
    <>
      <NavLink end to="/admin" className="sum-admin__brand"><FiShield aria-hidden="true" /> SumTekstil</NavLink>
      <nav aria-label="Admin paneli">
        {links.map(([url, label, Icon]) => <NavLink end key={url} to={url}>{createElement(Icon, { "aria-hidden": true })}{label}</NavLink>)}
        <button type="button" onClick={logout}><FiLogOut aria-hidden="true" />Çıxış</button>
      </nav>
    </>
  );
}
