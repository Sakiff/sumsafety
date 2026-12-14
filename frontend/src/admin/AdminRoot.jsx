import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import "./admin.css";

export default function AdminRoot() {
  return (
    <div className="sum-admin">
      <aside className="sum-admin__sidebar"><AdminSidebar /></aside>
      <main className="sum-admin__main"><Outlet /></main>
    </div>
  );
}
