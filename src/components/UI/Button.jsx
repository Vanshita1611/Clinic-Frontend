import React from "react";

const variantClass = (variant) => {
  switch (variant) {
    case "primary":
      return "ui-btnPrimary";
    case "secondary":
      return "ui-btnSecondary";
    case "danger":
      return "ui-btnDanger";
    case "ghost":
      return "ui-btnGhost";
    default:
      return "ui-btnSecondary";
  }
};

function Button({ variant = "secondary", className = "", ...props }) {
  return (
    <button
      className={`ui-btn ${variantClass(variant)} ${className}`.trim()}
      {...props}
    />
  );
}

export default Button;

