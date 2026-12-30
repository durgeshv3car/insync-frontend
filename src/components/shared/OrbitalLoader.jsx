"use client";
import React from "react";

const TRAIL_DOTS = [
  { angle: 330, r: 4.1, isLead: true, delay: "0s" },
  { angle: 304, r: 3.8, isLead: false, delay: "-0.18s" },
  { angle: 278, r: 3.2, isLead: false, delay: "-0.36s" },
  { angle: 252, r: 2.6, isLead: false, delay: "-0.54s" },
  { angle: 226, r: 2.0, isLead: false, delay: "-0.72s" },
  { angle: 202, r: 1.4, isLead: false, delay: "-0.9s" },
];

const toPoint = (angleDeg, radius = 31, center = 44) => {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    cx: +(center + radius * Math.cos(rad)).toFixed(2),
    cy: +(center + radius * Math.sin(rad)).toFixed(2),
  };
};

export const OrbitalSpinner = ({
  size = 132,
  percent = null,
  showPercent = false,
  className = "",
}) => {
  const stageSize = size + 4;
  return (
    <div
      className={`ks-orbital-stage ${className}`.trim()}
      style={{ width: `${stageSize}px`, height: `${stageSize}px` }}
    >
      <svg
        className="ks-orbital-svg"
        style={{ width: `${size}px`, height: `${size}px` }}
        viewBox="0 0 88 88"
        aria-hidden="true"
      >
        <circle
          cx="44"
          cy="44"
          r="31"
          fill="none"
          stroke="#efe7dc"
          strokeWidth="2"
        />
        <circle
          className="ks-orbital-arc"
          cx="44"
          cy="44"
          r="31"
          fill="none"
          stroke="#2563eb"
          strokeWidth="6"
          strokeLinecap="round"
          transform="rotate(-90 44 44)"
        />
        {TRAIL_DOTS.map((dot, idx) => {
          const { cx, cy } = toPoint(dot.angle);
          return (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={dot.r}
              fill={dot.isLead ? "#0d9488" : "#2563eb"}
              className={
                dot.isLead
                  ? "ks-orbital-dot ks-orbital-dot-lead"
                  : "ks-orbital-dot"
              }
              style={{
                animationDelay: dot.delay,
                opacity: dot.isLead ? 1 : Math.max(0.24, 0.9 - idx * 0.14),
              }}
            />
          );
        })}
      </svg>

      {showPercent && percent !== null && (
        <div className="ks-orbital-center">
          <span className="ks-orbital-percent">{Math.round(percent)}%</span>
        </div>
      )}
    </div>
  );
};

const OrbitalLoader = ({
  title = "Loading...",
  progress = null,
  realProgress = null,
  statusText = "",
  fullScreen = false,
}) => {
  let effectiveProgress = null;
  let processed = null;
  let total = null;

  if (realProgress) {
    processed = realProgress.processed ?? 0;
    total = Number(realProgress.total) || 0;
    const rawPercent =
      total > 0 ? Math.min(Math.floor((processed / total) * 100), 100) : 0;
    effectiveProgress =
      processed === 0 ? Math.max(realProgress.percent || 3, 3) : rawPercent;
  } else if (typeof progress === "number" && !Number.isNaN(progress)) {
    effectiveProgress = Math.max(0, Math.min(100, progress));
  }

  const hasProgress = effectiveProgress !== null;
  const hasVideoCounts = total > 0 && processed !== null;

  return (
    <div
      className={`ks-loader-wrapper ${fullScreen ? "ks-loader-fullscreen" : ""}`}
    >
      <div className="ks-loader-content">
        <OrbitalSpinner
          size={132}
          percent={effectiveProgress}
          showPercent={hasProgress}
        />

        {title && <h4 className="ks-loader-title">{title}</h4>}

        {(hasVideoCounts || statusText) && (
          <p className="ks-loader-plain-status">
            {hasVideoCounts ? (
              <>
                <strong>{processed}</strong> of {total} videos loaded
              </>
            ) : (
              statusText
            )}
          </p>
        )}
      </div>
    </div>
  );
};

export default OrbitalLoader;
