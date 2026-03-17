import React from "react";

function Input({ label, help, className = "", ...props }) {
  return (
    <div>
      {label ? <label className="ui-label">{label}</label> : null}
      <input className={`ui-input ${className}`.trim()} {...props} />
      {help ? <div className="ui-help">{help}</div> : null}
    </div>
  );
}

export default Input;

