"use client";

import React, { useRef, useState, useEffect } from "react";
import OverviewReport from "./overview/page";
import DeviceReport from "./device/page";
import DemographicsReport from "./demographics/page";
import { downloadDashboardPDF } from "@/utils/pdfExport";
import { FiDownload } from "react-icons/fi";
import "./overview/styles.css";
import "./device/styles.css";
import "./demographics/styles.css";
import "./report.css";

export default function UnifiedReportDashboard() {
  const mainContentRef = useRef(null);
  const [dateRangeText, setDateRangeText] = useState("All Time");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const selectedRange = localStorage.getItem("selectedRange");
      if (selectedRange === "CUSTOM") {
        const start = localStorage.getItem("startDate");
        const end = localStorage.getItem("endDate");
        if (start && end) setDateRangeText(`${start} — ${end}`);
      } else if (selectedRange) {
        setDateRangeText(selectedRange);
      }

      const handleStorage = () => {
        const range = localStorage.getItem("selectedRange");
        if (range === "CUSTOM") {
          const s = localStorage.getItem("startDate");
          const e = localStorage.getItem("endDate");
          if (s && e) setDateRangeText(`${s} — ${e}`);
        } else if (range) {
          setDateRangeText(range);
        }
      };

      window.addEventListener("storage", handleStorage);
      window.addEventListener("localStorageChange", handleStorage);
      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener("localStorageChange", handleStorage);
      };
    }
  }, []);

  const downloadPDF = () => {
    const dateText = dateRangeText;
    downloadDashboardPDF(mainContentRef, "Campaign_Performance_Dossier", dateText, true);
  };

  return (
    <div className="app-page-wrapper">
      <div ref={mainContentRef} className="report-dossier-wrapper">
        {/* Continuous Single Page Flow (All sections rendered seamlessly in sequence) */}
        <main className="report-continuous-flow">
          {/* Section 01: Overview & Performance */}
          <section id="section-overview" className="report-flow-section">
            <div className="report-section-divider">
              <div className="report-section-heading">
                <div>
                  <h2>Campaign Performance Overview</h2>
                  <span className="report-section-caption">
                    Key performance indicators, daily impression delivery, engagement rates, and performance summary
                  </span>
                </div>
              </div>

              <button
                className="report-export-btn"
                data-html2canvas-ignore="true"
                onClick={downloadPDF}
                title="Download Complete as PDF"
              >
                <FiDownload size={14} />
                <span>Export (PDF)</span>
              </button>
            </div>
            <OverviewReport />
          </section>

          {/* Section 02: Devices & Hardware */}
          <section id="section-device" className="report-flow-section">
            <div className="report-section-divider">
              <div className="report-section-heading">
                <div>
                  <h2>Device &amp; Hardware Intelligence</h2>
                  <span className="report-section-caption">
                    Cross-platform delivery analysis across mobile phones, desktop workstations, tablets, and connected TVs
                  </span>
                </div>
              </div>
            </div>
            <DeviceReport />
          </section>

          {/* Section 03: Demographics & Geography */}
          <section id="section-demographics" className="report-flow-section">
            <div className="report-section-divider">
              <div className="report-section-heading">
                <div>
                  <h2>Audience Demographics &amp; Regional Reach</h2>
                  <span className="report-section-caption">
                    Age cohort distribution, gender engagement breakdown, and top 50 metropolitan territory intelligence
                  </span>
                </div>
              </div>
            </div>
            <DemographicsReport />
          </section>
        </main>
      </div>
    </div>
  );
}
