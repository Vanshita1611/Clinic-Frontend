import React from "react";

function Select({ label, help, className = "", children, ...props }) {
  return (
    <div>
      {label ? <label className="ui-label">{label}</label> : null}
      <select className={`ui-select ${className}`.trim()} {...props}>
        {children}
      </select>
      {help ? <div className="ui-help">{help}</div> : null}
    </div>
  );
}

export default Select;

