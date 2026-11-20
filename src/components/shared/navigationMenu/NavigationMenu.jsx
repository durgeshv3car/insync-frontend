import React, { useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import PerfectScrollbar from "react-perfect-scrollbar";
import { FiSunrise, FiX } from "react-icons/fi";
import Menus from "./Menus";
import { NavigationContext } from "@/contentApi/navigationProvider";

const NavigationManu = () => {
  const { navigationOpen, setNavigationOpen } = useContext(NavigationContext);
  const pathName = usePathname();

  return (
    <nav
      className={`nxl-navigation ${navigationOpen ? "mob-navigation-active" : ""}`}
    >
      <div className="navbar-wrapper">
        <div className="m-header">
          <Link href="/" className="b-brand">
            <Image
              width={140}
              height={40}
              src="/images/logo360-white.png"
              alt="logo"
              className="logo logo-lg"
              priority
            />
            <Image
              width={38}
              height={38}
              src="/images/logo-abbr.png"
              alt="logo"
              className="logo logo-sm"
              priority
            />
          </Link>
          <button
            type="button"
            className="mobile-nav-close-btn"
            onClick={() => setNavigationOpen(false)}
            aria-label="Close Navigation"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className={`navbar-content`}>
          <PerfectScrollbar>
            <div
              style={{
                justifyContent: "space-between",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <ul className="nxl-navbar">
                <Menus />
              </ul>
            </div>
          </PerfectScrollbar>
        </div>
      </div>
      <div
        onClick={() => setNavigationOpen(false)}
        className={`${navigationOpen ? "nxl-menu-overlay" : ""}`}
      ></div>
    </nav>
  );
};

export default NavigationManu;
