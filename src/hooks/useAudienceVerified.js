"use client";

import { useEffect, useState } from "react";

/**
 * Waits until Header has verified the current user's permitted campaigns in localStorage
 * so report pages never fetch data for a stale campaign left by a previous user.
 */
export function useAudienceVerified() {
  const [audienceVerified, setAudienceVerified] = useState(
    () => typeof window !== "undefined" && Boolean(window.__insyncAudienceVerified)
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleVerified = () => setAudienceVerified(true);
    if (window.__insyncAudienceVerified) {
      setAudienceVerified(true);
    }

    window.addEventListener("insyncAudienceVerified", handleVerified);
    return () => window.removeEventListener("insyncAudienceVerified", handleVerified);
  }, []);

  return audienceVerified;
}
