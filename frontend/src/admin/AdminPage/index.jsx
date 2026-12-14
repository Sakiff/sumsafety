import { FiArrowUpRight, FiPackage, FiSettings } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function AdminPage() {
  return (
    <>
      <header className="sum-admin__heading">
        <h1>Admin paneli</h1>
        <p>Məhsul kataloqunu və hesab parametrlərini idarə edin.</p>
      </header>
      <div className="sum-admin__cards">
        <Link to="/admin/mehsullar"><FiPackage aria-hidden="true" /><h2>Məhsullar</h2><p>Kataloqdakı modellərə və şəkillərə baxın.</p><FiArrowUpRight aria-hidden="true" /></Link>
        <Link to="/admin/sifreni-deyismek"><FiSettings aria-hidden="true" /><h2>Hesab parametrləri</h2><p>Admin hesabının parolunu dəyişin.</p><FiArrowUpRight aria-hidden="true" /></Link>
      </div>
    </>
  );
}
