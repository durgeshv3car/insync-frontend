"use client";
import React, { useState } from "react";
import YouTubeTableChannelCampaign from "./components/ChannelCampaign";
import YouTubeTableKeywordCampaign from "./components/KeywordCampaign";
import { Search, Users } from "lucide-react";
import "./styles.css";

function Page() {
  const [searchType, setSearchType] = useState("keyword");

  return (
    <div className="app-page-wrapper">
      {/* ── Section Header / Divider (Les Intranquilles System) ── */}
      <div className="discovery-section-divider">
        <div className="discovery-section-heading">
          <div>
            <h2>Keywords &amp; Channel Discovery</h2>
            <span className="discovery-section-caption">
              AI-powered semantic search, creator intelligence, and audience targeting parameters
            </span>
          </div>
        </div>

        {/* Top Header Mode Toggle */}
        <div className="discovery-header-pill-toggle">
          <button
            type="button"
            onClick={() => setSearchType("keyword")}
            className={`discovery-header-toggle-opt ${
              searchType === "keyword" ? "active" : ""
            }`}
          >
            <Search size={13} />
            <span>Keyword Search</span>
          </button>
          <button
            type="button"
            onClick={() => setSearchType("channel")}
            className={`discovery-header-toggle-opt ${
              searchType === "channel" ? "active" : ""
            }`}
          >
            <Users size={13} />
            <span>Channel Search</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div
        className="page-section"
        key={searchType}
        style={{
          animation: "fadeInUp 0.4s ease-out forwards",
        }}
      >
        {searchType === "channel" ? (
          <YouTubeTableChannelCampaign
            searchType={searchType}
            setSearchType={setSearchType}
          />
        ) : (
          <YouTubeTableKeywordCampaign
            searchType={searchType}
            setSearchType={setSearchType}
          />
        )}
      </div>

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

export default Page;
