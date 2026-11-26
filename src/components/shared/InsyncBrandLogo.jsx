import React from "react";

const InsyncIconMark = ({ size = 34, idPrefix = "insync" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: "block", flexShrink: 0 }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id={`${idPrefix}-bg-grad`}
        x1="0"
        y1="0"
        x2="40"
        y2="40"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#059669" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
      <linearGradient
        id={`${idPrefix}-shine`}
        x1="0"
        y1="0"
        x2="0"
        y2="40"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.04" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Rounded Squircle Badge */}
    <rect width="40" height="40" rx="11" fill={`url(#${idPrefix}-bg-grad)`} />
    <rect
      x="0.75"
      y="0.75"
      width="38.5"
      height="38.5"
      rx="10.25"
      stroke={`url(#${idPrefix}-shine)`}
      strokeWidth="1.5"
    />

    {/* Outer Sync Play Frame */}
    <path
      d="M12.2 13.4C12.2 11.4 14.3 10.2 16 11.2L27.4 17.8C29.1 18.8 29.1 21.2 27.4 22.2L22.6 25"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Inner Crisp Play Triangle */}
    <path
      d="M16.2 16.4C16.2 15.6 17.1 15.1 17.8 15.5L23.2 18.7C23.9 19.1 23.9 20.1 23.2 20.5L17.8 23.7C17.1 24.1 16.2 23.6 16.2 22.8V16.4Z"
      fill="#FFFFFF"
    />

    {/* Bottom Dynamic Sync Arrow */}
    <path
      d="M12.2 17.5V26.6C12.2 28.4 14.1 29.5 15.7 28.7L24.5 24"
      stroke="#FDCA40"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21.2 23.1L25.2 23.6L23.5 27.3"
      stroke="#FDCA40"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const InsyncBrandLogo = ({
  variant = "sidebar-full",
  className = "",
}) => {
  if (variant === "sidebar-icon") {
    return (
      <span
        className={`insync-brand-icon ${className}`}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          filter: "drop-shadow(0 3px 10px rgba(5, 150, 105, 0.42))",
        }}
      >
        <InsyncIconMark size={36} idPrefix="insync-sm" />
      </span>
    );
  }

  const isLightSurface = variant === "header-light";

  return (
    <span
      className={`insync-brand-full ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: isLightSurface ? "9px" : "11px",
        userSelect: "none",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          filter: isLightSurface
            ? "drop-shadow(0 2px 6px rgba(5, 150, 105, 0.25))"
            : "drop-shadow(0 3px 10px rgba(5, 150, 105, 0.4))",
        }}
      >
        <InsyncIconMark
          size={isLightSurface ? 30 : 34}
          idPrefix={isLightSurface ? "insync-hdr" : "insync-lg"}
        />
      </span>
      <span
        style={{
          fontSize: isLightSurface ? "17px" : "19px",
          fontWeight: 800,
          letterSpacing: "0.06em",
          lineHeight: 1,
          display: "inline-flex",
          alignItems: "baseline",
        }}
      >
        <span style={{ color: isLightSurface ? "#059669" : "#FFFFFF" }}>IN</span>
        <span style={{ color: isLightSurface ? "#111827" : "#FFFFFF" }}>SYNC</span>
      </span>
    </span>
  );
};

export default InsyncBrandLogo;
