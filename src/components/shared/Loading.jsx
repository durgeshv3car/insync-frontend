import React from "react";

const Loading = ({ title = "Loading Insync", subtitle = "Preparing your workspace" }) => {
  return (
    <div className="app-loading-screen">
      <div className="app-loading-card">
        {/* Simple Minimal Spinner */}
        <div className="app-loading-spinner" />

        {/* Text and animated dots */}
        {title && <h4 className="app-loading-title">{title}</h4>}
        {subtitle && (
          <p className="app-loading-subtitle">
            <span>{subtitle}</span>
            <span className="app-loading-dots" />
          </p>
        )}
      </div>
    </div>
  );
};

export default Loading;