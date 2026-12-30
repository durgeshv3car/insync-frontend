"use client";

import React, { useContext, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import DateSection from "./DateSection";
import SearchModal from "./SearchModal";
import ProfileModal from "./ProfileModal";
import { NavigationContext } from "@/contentApi/navigationProvider";
import { usePathname } from "next/navigation";
import { getAudienceByUser } from "@/services/createaudience";
import { useSession } from "next-auth/react";
import { jwtDecode } from "jwt-decode";

const Header = () => {
  const { navigationOpen, setNavigationOpen } = useContext(NavigationContext);

  const pathname = usePathname();
  const { data: session } = useSession();

  const [audienceList, setAudienceList] = useState([]);
  const [selectedAudience, setSelectedAudience] = useState(null);
  const [hasFetchedAudiences, setHasFetchedAudiences] = useState(false);
  // const [navigationExpand, setNavigationExpand] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  const isPathPresent = pathname === "/report" || pathname?.startsWith("/report");

  // Decode user
  let userDetails = { userId: "", role: "" };
  if (session?.user?.token) {
    const decoded = jwtDecode(session.user.token);
    userDetails = { userId: decoded.id, role: decoded.role };
  }

  const syncAudienceStorage = (audience) => {
    const updates = [
      { key: "audienceId", value: audience?._id || "" },
      { key: "audienceName", value: audience?.reportName || "" },
      { key: "insertionId", value: audience?.insertionOrderId || "" },
      { key: "count", value: audience?.cpcv || "" },
    ];

    updates.forEach(({ key, value }) => {
      if (value) {
        localStorage.setItem(key, value);
      } else {
        localStorage.removeItem(key);
      }
      window.dispatchEvent(
        new CustomEvent("storage", {
          detail: { key, newValue: value },
        })
      );
    });
  };

  // Fetch audiences
  useEffect(() => {
    const fetchAudiences = async () => {
      if (typeof window !== "undefined") {
        window.__insyncAudienceVerified = false;
      }
      setHasFetchedAudiences(false);
      try {
        const res = await getAudienceByUser(
          userDetails.userId,
          userDetails.role,
        );
        setAudienceList(Array.isArray(res?.data) ? res.data : []);
      } catch (err) {
        console.log(err);
        setAudienceList([]);
      } finally {
        setHasFetchedAudiences(true);
      }
    };

    if (userDetails.userId) fetchAudiences();
  }, [userDetails.userId, userDetails.role]);

  // Initialize or clear audience from localStorage once permitted campaigns are known
  useEffect(() => {
    if (!hasFetchedAudiences) return;

    if (!audienceList.length) {
      setSelectedAudience(null);
      syncAudienceStorage(null);
      setIsInitialized(true);
      if (typeof window !== "undefined") {
        window.__insyncAudienceVerified = true;
        window.dispatchEvent(new CustomEvent("insyncAudienceVerified"));
      }
      return;
    }

    const storedId = localStorage.getItem("audienceId");
    const found = audienceList.find((a) => a._id === storedId);
    const defaultAudience = found || audienceList[0];

    setSelectedAudience(defaultAudience);
    syncAudienceStorage(defaultAudience);
    setIsInitialized(true);
    if (typeof window !== "undefined") {
      window.__insyncAudienceVerified = true;
      window.dispatchEvent(new CustomEvent("insyncAudienceVerified"));
    }
  }, [audienceList, hasFetchedAudiences]);

  // Update localStorage when audience changes
  useEffect(() => {
    if (!isInitialized || !selectedAudience) return;

    syncAudienceStorage(selectedAudience);
  }, [selectedAudience, isInitialized]);

  // Sync desktop navigation minimenu class and persist preference
  useEffect(() => {
    const handleNavigationSync = () => {
      if (typeof window === "undefined" || typeof document === "undefined") return;
      const isDesktop = window.innerWidth >= 768;
      if (isDesktop) {
        if (navigationOpen) {
          document.documentElement.classList.remove("minimenu");
        } else {
          document.documentElement.classList.add("minimenu");
        }
      } else {
        // Mobile phones (< 768px): remove minimenu, drawer is controlled by mob-navigation-active
        document.documentElement.classList.remove("minimenu");
      }
    };

    handleNavigationSync();
    window.addEventListener("resize", handleNavigationSync);
    return () => window.removeEventListener("resize", handleNavigationSync);
  }, [navigationOpen]);

  // Handle mobile menu auto-close on navigation for small screens (< 768px)
  useEffect(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    if (isMobile && navigationOpen) {
      setNavigationOpen(false);
    }
  }, [pathname]);

  return (
    <header className="nxl-header">
      <div className="header-wrapper">
        {/* LEFT */}
        <div className="header-left d-flex align-items-center">
          {/* Sidebar Navigation Toggle */}
          <button
            type="button"
            className="header-toggle-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setNavigationOpen((prev) => !prev);
            }}
            aria-label={navigationOpen ? "Collapse sidebar" : "Expand sidebar"}
            title={navigationOpen ? "Collapse sidebar" : "Expand sidebar"}
          >
            {navigationOpen ? (
              <ArrowLeft size={18} strokeWidth={2} />
            ) : (
              <ArrowRight size={18} strokeWidth={2} />
            )}
          </button>
        </div>

        {/* RIGHT */}
        <div className="header-right ms-auto d-flex align-items-center gap-2">
          {isPathPresent && <DateSection />}
          {isPathPresent && selectedAudience && (
            <SearchModal
              audienceList={audienceList}
              setSelectedAudience={setSelectedAudience}
              selectedAudience={selectedAudience}
            />
          )}

          <ProfileModal />
        </div>
      </div>
    </header>
  );
};

export default Header;
