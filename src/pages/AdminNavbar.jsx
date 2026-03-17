import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function AdminNavbar({ clinicName = "Clinic Queue" }) {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const navBtn = (to, label) => {
    const active = location.pathname === to;
    return (
      <Link
        to={to}
        className={`ui-navLink ${active ? "ui-navLinkActive" : ""}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="ui-navbar">
      <div className="ui-navbarInner">
        <div className="ui-brand">
          <h3 className="ui-brandTitle">Clinic Queue</h3>
          <span className="ui-brandMeta">{clinicName}</span>
          <span className="ui-badge">admin</span>
        </div>

        <div className="ui-navActions">
        {navBtn("/dashboard", "My Clinic")}
        {navBtn("/users", "Users")}
        <button
          onClick={logout}
          className="ui-btn ui-btnDanger"
          style={{ padding: "8px 12px" }}
        >
          Logout
        </button>
        </div>
      </div>
    </div>
  );
}

export default AdminNavbar;

