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

  // Theme Colors (Les Intranquilles Literary Design System)
  const colors = {
    background: "#FFFFFF",
    secondaryBackground: "#F5F5EE",
    border: "#EEE1D4",
    text: "#1D1D1D",
    secondaryText: "#5C5550",
    accent: "#0C45C2",
    accentSoft: "#EEE1D4",
    danger: "#85242B",
    dangerSoft: "#FDF0F0",
    shadow: "0 12px 32px rgba(50,48,47,.08)",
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
    background: "#FFFFFF",
    boxShadow: "0 16px 36px rgba(50,48,47,.12)",
    animation: "dropdown .22s ease",
    zIndex: 9999,
  };

  const cardStyles = {
    background: colors.secondaryBackground,
    border: `1px solid ${colors.border}`,
    borderRadius: "10px",
    padding: "14px",
    transition: ".25s",
  };

  const buttonStyles = {
    width: "100%",
    height: "38px",
    border: "1px solid #fecdd3",
    borderRadius: "8px",
    background: "#fdf2f2",
    color: "#dc2626",
    WebkitTextFillColor: "#dc2626",
    fontWeight: 600,
    fontSize: "13px",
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
        <div style={{ padding: "10px" }}>
          <div style={cardStyles} className="profile-modal-card">
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  position: "relative",
                  width: 46,
                  height: 46,
                }}
              >
                <div
                  className="profile-avatar"
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    background: "#0C45C2",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    fontSize: 17,
                    color: "#ffffff",
                  }}
                >
                  <span>{userInitial}</span>
                </div>

                <span
                  style={{
                    position: "absolute",
                    right: 2,
                    bottom: 2,
                    width: 12,
                    height: 12,
                    background: "#86A86C",
                    borderRadius: "50%",
                    border: `2px solid ${colors.background}`,
                  }}
                />
              </div>
              <div
                className="profile-modal-info"
                style={{ overflow: "hidden" }}
              >
                <h6
                  style={{
                    margin: 0,
                    fontSize: "16px",
                    fontWeight: 700,
                    color: colors.text,
                  }}
                >
                  {userDetails.name}
                </h6>

                <div
                  className="profile-modal-email"
                  style={{
                    marginTop: 4,
                    fontSize: 13,
                    color: colors.secondaryText,
                  }}
                >
                  {userDetails.email}
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: "0 14px 14px" }}>
            <div
              style={{
                height: 1,
                background: colors.border,
                margin: "12px 0",
              }}
            />
            <button
              onClick={handleLogout}
              className="profile-modal-signout"
              style={{
                ...buttonStyles,
                color: "#dc2626",
                WebkitTextFillColor: "#dc2626",
              }}
            >
              <FiLogOut size={15} className="logout-icon" />

              <span className="profile-modal-signout-text">Sign Out</span>
            </button>
          </div>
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

          .profile-modal-info {
            margin-bottom: 14px;
          }

          .profile-modal-info h6 {
            margin-bottom: 6px;
            letter-spacing: 0.01em;
          }

          .profile-modal-email {
            opacity: 0.75;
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

          .profile-modal-card {
            transition: 0.25s;
          }

          .profile-modal-card:hover {
            transform: translateY(-2px);
            box-shadow: 0 18px 45px rgba(37, 99, 235, 0.12);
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
