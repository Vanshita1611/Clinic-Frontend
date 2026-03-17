import React from "react";

function Page({ title, subtitle, children }) {
  return (
    <div className="ui-page">
      <div className="ui-container">
        {title ? (
          <>
            <h1 className="ui-title">{title}</h1>
            {subtitle ? <p className="ui-subtitle">{subtitle}</p> : null}
          </>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export default Page;

