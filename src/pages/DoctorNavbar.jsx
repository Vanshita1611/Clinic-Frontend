import React from "react";

function DoctorNavbar({ onShowForm }) {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="ui-navbar">
      <div className="ui-navbarInner">
        <div className="ui-brand">
          <h3 className="ui-brandTitle">Clinic Queue</h3>
          <span className="ui-brandMeta">{localStorage.getItem("clinicName") || "My Clinic"}</span>
          <span className="ui-badge">doctor</span>
        </div>

        <div className="ui-navActions">
          <button className="ui-btn ui-btnSecondary" style={{ padding: "8px 12px" }} onClick={() => onShowForm(null)}>
            Today's Queue
          </button>

          <button className="ui-btn ui-btnSecondary" style={{ padding: "8px 12px" }} onClick={() => onShowForm("prescription")}>
            Add Prescription
          </button>

          <button className="ui-btn ui-btnSecondary" style={{ padding: "8px 12px" }} onClick={() => onShowForm("report")}>
            Add Report
          </button>

          <button className="ui-btn ui-btnDanger" style={{ padding: "8px 12px" }} onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default DoctorNavbar;