"use client";

import React, { useState, useRef, useEffect } from "react";
import { FiLogOut, FiChevronDown } from "react-icons/fi";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { jwtDecode } from "jwt-decode";

const ProfileModal = () => {
  const router = useRouter();
  const { data: session } = useSession();

  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  // Authentic Website Theme Colors
  const colors = {
    background: "rgb(250, 250, 247)",
    secondaryBackground: "#F5F5EE",
    border: "#EEE1D4",
    borderSubtle: "#EAE3D9",
    text: "#1D1D1D",
    secondaryText: "#5C5550",
    accent: "#0C45C2",
    accentSoft: "#EEF3FC",
    danger: "#DC2626",
    dangerSoft: "#FDF2F2",
    dangerBorder: "#FECDD3",
    shadow: "0 12px 32px rgba(50, 48, 47, 0.12)",
  };

  let userDetails = {
    email: "",
    name: "",
    userId: "",
  };

  if (session?.user?.token) {
    const decoded = jwtDecode(session.user.token);

    userDetails = {
      email: decoded.email,
      name: decoded.name,
      userId: decoded.id,
    };
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    localStorage.clear();
    sessionStorage.clear();

    await signOut({
      redirect: false,
    });

    router.push("/");
  };

  const userInitial = userDetails.name
    ? userDetails.name.charAt(0).toUpperCase()
    : "U";

  const dropdownStyles = {
    display: isOpen ? "block" : "none",
    position: "absolute",
    right: 0,
    top: "calc(100% + 8px)",
    width: "270px",
    borderRadius: "14px",
    overflow: "hidden",
    border: `1px solid ${colors.border}`,
    background: colors.background,
    boxShadow: colors.shadow,
    animation: "dropdown .2s ease",
    zIndex: 9999,
    padding: "12px",
  };

  const buttonStyles = {
    width: "100%",
    height: "36px",
    border: `1px solid ${colors.dangerBorder}`,
    borderRadius: "8px",
    background: colors.dangerSoft,
    color: colors.danger,
    WebkitTextFillColor: colors.danger,
    fontWeight: 600,
    fontSize: "var(--font-size-sm)",
    lineHeight: 1.4,
    fontFamily: "var(--font-primary)",
    cursor: "pointer",
    transition: "all .2s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  };

  return (
    <div
      style={{ position: "relative" }}
      ref={wrapperRef}
      className="profile-modal-root"
    >
      <div
        className="header-pill-btn profile-modal-trigger header-profile-pill"
        aria-label="User Profile Menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        style={{ minWidth: "120px" }}
      >
        <div
          style={{
            width: "22px",
            height: "22px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#ffffff",
            WebkitTextFillColor: "#ffffff",
            fontWeight: 700,
            fontSize: "11px",
            flexShrink: 0,
            boxShadow: "0 1px 3px rgba(37, 99, 235, 0.3)",
          }}
        >
          {userInitial}
        </div>

        <span
          className="header-pill-label"
          title={userDetails.name || "User"}
        >
          {userDetails.name || "User"}
        </span>

        <FiChevronDown
          size={13}
          style={{
            color: "#7a7169",
            flexShrink: 0,
            marginLeft: "auto",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform .2s ease",
          }}
        />
      </div>

      <div className="profile-modal-dropdown" style={dropdownStyles}>
        {/* User Profile Card with Theme Background */}
        <div
          style={{
            background: colors.secondaryBackground,
            border: `1px solid ${colors.border}`,
            borderRadius: "10px",
            padding: "12px 14px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 42,
              height: 42,
              flexShrink: 0,
            }}
          >
            <div
              className="profile-avatar"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 15,
                color: "#ffffff",
                boxShadow: "0 2px 6px rgba(37, 99, 235, 0.25)",
              }}
            >
              <span>{userInitial}</span>
            </div>

            <span
              style={{
                position: "absolute",
                right: 0,
                bottom: 0,
                width: 10,
                height: 10,
                background: "#10b981",
                borderRadius: "50%",
                border: `2px solid ${colors.secondaryBackground}`,
              }}
            />
          </div>

          <div
            className="profile-modal-info"
            style={{
              overflow: "hidden",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minHeight: "42px",
              margin: 0,
              padding: 0,
            }}
          >
            <div
              style={{
                margin: 0,
                fontSize: "var(--font-size-base)",
                fontWeight: 600,
                color: colors.text,
                fontFamily: "var(--font-primary)",
                lineHeight: 1.4,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {userDetails.name || "User"}
            </div>

            <div
              className="profile-modal-email"
              style={{
                marginTop: "3px",
                fontSize: "var(--font-size-sm)",
                color: colors.secondaryText,
                fontFamily: "var(--font-primary)",
                fontWeight: 400,
                lineHeight: 1.4,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
              title={userDetails.email}
            >
              {userDetails.email}
            </div>
          </div>
        </div>

        <div style={{ marginTop: "10px" }}>
          <button
            onClick={handleLogout}
            className="profile-modal-signout"
            style={buttonStyles}
          >
            <FiLogOut size={14} className="logout-icon" />
            <span className="profile-modal-signout-text">Sign Out</span>
          </button>
        </div>

        <style jsx>{`
          .profile-modal-dropdown {
            animation: dropdown 0.22s ease;
          }

          .profile-modal-signout {
            background: #fdf2f2 !important;
            color: #dc2626 !important;
            -webkit-text-fill-color: #dc2626 !important;
            border: 1px solid #fecdd3 !important;
            letter-spacing: 0.02em;
            font-weight: 600;
          }

          .profile-modal-signout,
          .profile-modal-signout *,
          .profile-modal-signout span,
          .profile-modal-signout-text {
            color: #dc2626 !important;
            -webkit-text-fill-color: #dc2626 !important;
          }

          .profile-modal-signout svg,
          .profile-modal-signout .logout-icon {
            color: #dc2626 !important;
            stroke: #dc2626 !important;
          }

          .profile-modal-signout:hover {
            transform: translateY(-1px);
            background: #fee2e2 !important;
            border-color: #fca5a5 !important;
            box-shadow: 0 4px 12px rgba(220, 38, 38, 0.12);
          }

          .profile-modal-signout:hover,
          .profile-modal-signout:hover *,
          .profile-modal-signout:hover span,
          .profile-modal-signout:hover .profile-modal-signout-text {
            color: #b91c1c !important;
            -webkit-text-fill-color: #b91c1c !important;
          }

          .profile-modal-signout:hover svg,
          .profile-modal-signout:hover .logout-icon {
            color: #b91c1c !important;
            stroke: #b91c1c !important;
          }

          .profile-modal-signout:active {
            transform: translateY(0px);
          }

          .profile-modal-email {
            opacity: 0.85;
          }

          @keyframes dropdown {
            0% {
              opacity: 0;
              transform: translateY(12px) scale(0.96);
            }

            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @media (max-width: 768px) {
            .profile-modal-dropdown {
              width: 300px !important;
              min-width: 300px !important;
            }
          }

          @media (max-width: 480px) {
            .profile-modal-dropdown {
              right: 0;
              width: 240px !important;
              min-width: 240px !important;
            }

            .profile-modal-trigger span {
              max-width: 100px;
            }
          }

          /* Dropdown avatar letter */
          .profile-avatar,
          .profile-avatar * {
            color: #ffffff !important;
            -webkit-text-fill-color: #ffffff !important;
          }
        `}</style>
      </div>
    </div>
  );
};

export default ProfileModal;
