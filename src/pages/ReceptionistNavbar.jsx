import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function ReceptionistNavbar() {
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
          <span className="ui-brandMeta">{localStorage.getItem("clinicName") || "My Clinic"}</span>
          <span className="ui-badge">receptionist</span>
        </div>

        <div className="ui-navActions">
        {navBtn("/receptionist-dashboard", "Queue (manage)")}
        {navBtn("/receptionist-tv", "TV display")}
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

export default ReceptionistNavbar;