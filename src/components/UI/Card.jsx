import React from "react";

function Card({ children, padded = true, paddedLg = false, className = "", style }) {
  const padClass = paddedLg ? "ui-cardPadLg" : padded ? "ui-cardPad" : "";
  return (
    <div className={`ui-card ${padClass} ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}

export default Card;

