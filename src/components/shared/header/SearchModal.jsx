import React, { useState, useEffect, useRef } from "react";
import {
  FiChevronRight,
  FiChevronDown,
  FiSearch,
  FiUsers,
  FiX,
  FiTarget,
} from "react-icons/fi";

const SearchModal = ({
  audienceList,
  setSelectedAudience,
  selectedAudience,
}) => {
  const colors = {
    background: "rgb(250, 250, 247)",
    secondaryBackground: "#f5f5ee",
    cardBackground: "rgb(250, 250, 247)",
    border: "#eee1d4",
    borderSubtle: "#eae3d9",
    text: "#1d1d1d",
    secondaryText: "#5c5550",
    accent: "#2563eb",
    accentSoft: "#eef3fc",
    shadow: "0 12px 32px rgba(50, 48, 47, 0.12)",
  };
  const [tempAudience, setTempAudience] = useState(selectedAudience || null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredAudienceList = audienceList.filter(
    (audience) =>
      audience.reportName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audience.insertionOrderId
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()),
  );

  return (
    <div
      ref={wrapperRef}
      style={{ position: "relative", display: "inline-block" }}
    >
      {/* Toggle Button */}
      <button
        className="header-pill-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Select Campaign"
        aria-expanded={isOpen}
        style={{ minWidth: "140px" }}
      >
        <FiTarget
          size={14}
          style={{
            color: "#2563eb",
            flexShrink: 0,
          }}
        />

        <span
          className="header-pill-label"
          title={selectedAudience?.reportName || "Select Campaign"}
        >
          {selectedAudience?.reportName || "Select Campaign"}
        </span>

        <FiChevronDown
          size={13}
          style={{
            color: "#7a7169",
            flexShrink: 0,
            marginLeft: "auto",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div
          style={{
            display: isOpen ? undefined : "none",
            position: "absolute",
            right: 0,
            top: "calc(100% + 8px)",
            zIndex: 9999,
            minWidth: "400px",
            maxWidth: "460px",
            borderRadius: "12px",
            overflow: "hidden",
            background: colors.background,
            border: `1px solid ${colors.border}`,
            boxShadow: colors.shadow,
            fontFamily: "var(--font-primary)",
          }}
        >
          {/* Header */}
          <div
            style={{
              background: colors.secondaryBackground,
              padding: "16px 20px 14px 20px",
              borderBottom: `1px solid ${colors.border}`,
              position: "relative",
            }}
          >
            <button
              onClick={() => setIsOpen(false)}
              style={{
                position: "absolute",
                top: "14px",
                right: "14px",
                background: "transparent",
                border: "none",
                color: colors.secondaryText,
                width: "28px",
                height: "28px",
                borderRadius: "6px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.15s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(133, 36, 43, 0.08)";
                e.currentTarget.style.color = colors.text;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = colors.secondaryText;
              }}
            >
              <FiX size={16} />
            </button>

            <h6
              style={{
                margin: "0 0 12px 0",
                color: colors.text,
                fontWeight: 600,
                fontSize: "var(--font-size-lg)",
                lineHeight: 1.4,
                fontFamily: "var(--font-primary)",
                letterSpacing: "var(--letter-spacing-section)",
              }}
            >
              Select Campaign
            </h6>

            {/* Search */}
            <div style={{ position: "relative" }}>
              <FiSearch
                size={15}
                style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: colors.secondaryText,
                  zIndex: 1,
                }}
              />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: "100%",
                  height: "36px",
                  padding: "0 12px 0 36px",
                  borderRadius: "8px",
                  border: `1px solid ${colors.border}`,
                  background: colors.background,
                  fontSize: "var(--font-size-base)",
                  fontWeight: 400,
                  lineHeight: 1.4,
                  outline: "none",
                  transition: "all 0.15s ease",
                  color: colors.text,
                  fontFamily: "var(--font-primary)",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = colors.accent;
                  e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.12)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = colors.border;
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>
          </div>

          {/* List */}
          <div
            style={{
              maxHeight:
                searchQuery.length > 0
                  ? filteredAudienceList.length > 3
                    ? "210px"
                    : "340px"
                  : filteredAudienceList.length > 4
                    ? "280px"
                    : "340px",
              overflowY: "auto",
              padding: "12px 16px",
              background: colors.background,
            }}
          >
            {filteredAudienceList.length > 0 ? (
              filteredAudienceList.map((audience) => (
                <AudienceCard
                  key={audience._id}
                  title={audience.reportName}
                  subTitle={`ID: ${audience.insertionOrderId}`}
                  isSelected={tempAudience?._id === audience._id}
                  onSelect={() => setTempAudience(audience)}
                />
              ))
            ) : (
                <div
                  style={{
                    padding: "36px 20px",
                    textAlign: "center",
                    color: colors.secondaryText,
                  }}
                >
                <FiSearch
                  size={28}
                  style={{ marginBottom: "10px", opacity: 0.4 }}
                />
                <p style={{ fontSize: "var(--font-size-base)", fontWeight: 500, margin: 0 }}>
                  No campaigns found
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div
            style={{
              padding: "12px 16px",
              borderTop: `1px solid ${colors.border}`,
              background: colors.secondaryBackground,
            }}
          >
            <button
              className="confirm-selection-btn"
              style={{
                width: "100%",
                height: "36px",
                padding: "0 16px",
                background: "#2563eb",
                color: "#ffffff",
                WebkitTextFillColor: "#ffffff",
                borderRadius: "8px",
                border: "1px solid #2563eb",
                fontWeight: 600,
                fontSize: "var(--font-size-sm)",
                lineHeight: 1.4,
                fontFamily: "var(--font-primary)",
                cursor: !tempAudience ? "not-allowed" : "pointer",
                transition: "all 0.15s ease",
                opacity: !tempAudience ? 0.5 : 1,
                boxShadow: "0 2px 6px rgba(37, 99, 235, 0.25)",
              }}
              disabled={!tempAudience}
              onClick={() => {
                setSelectedAudience(tempAudience);
                setIsOpen(false);
              }}
              onMouseEnter={(e) => {
                if (tempAudience) {
                  e.currentTarget.style.background = "#1d4ed8";
                }
              }}
              onMouseLeave={(e) => {
                if (tempAudience) {
                  e.currentTarget.style.background = "#2563eb";
                }
              }}
            >
              Confirm Selection
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchModal;

// Card Component
const AudienceCard = ({ title, subTitle, onSelect, isSelected }) => {
  return (
    <div
      onClick={onSelect}
      style={{
        padding: "10px 14px",
        borderRadius: "8px",
        border: isSelected ? "1.5px solid #2563eb" : "1px solid #eee1d4",
        marginBottom: "8px",
        cursor: "pointer",
        background: isSelected ? "#eef3fc" : "rgb(250, 250, 247)",
        transition: "all 0.15s ease",
        display: "flex",
        flexDirection: "column",
        gap: "2px",
        position: "relative",
        overflow: "hidden",
      }}
      onMouseEnter={(e) => {
        if (!isSelected) {
          e.currentTarget.style.borderColor = "#e2d5c5";
          e.currentTarget.style.background = "#f5f5ee";
        }
      }}
      onMouseLeave={(e) => {
        if (!isSelected) {
          e.currentTarget.style.borderColor = "#eee1d4";
          e.currentTarget.style.background = "rgb(250, 250, 247)";
        }
      }}
    >
      {isSelected && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "3px",
            background: "#2563eb",
          }}
        />
      )}
      <div
        style={{
          fontWeight: 500,
          color: isSelected ? "#0c45c2" : "#1d1d1d",
          fontSize: "var(--font-size-base)",
          lineHeight: 1.4,
          fontFamily: "var(--font-primary)",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: "var(--font-size-xs)",
          color: isSelected ? "#2563eb" : "#5c5550",
          fontWeight: 400,
          lineHeight: 1.4,
          letterSpacing: "var(--letter-spacing-mono)",
          fontFamily: "var(--font-mono)",
        }}
      >
        {subTitle}
      </div>
    </div>
  );
};
