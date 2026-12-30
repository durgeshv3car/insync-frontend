"use client";

import React, { useState, useEffect } from "react";
import {
  Eye,
  ThumbsUp,
  MessageCircle,
  Users,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Film,
  ExternalLink,
  ArrowLeft,
} from "lucide-react";
import { deleteCampaignData } from "@/services/campaignData";
import "../styles.css";

function CampaignTable({ selectedAudience, campaignData, onBack }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [videosPerPage] = useState(20);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const v = Array.isArray(campaignData)
      ? campaignData.map((item) => item.youtubeQueryId).filter(Boolean)
      : [];
    setVideos(v);
    setCurrentPage(1);
  }, [campaignData]);

  const totalPages = Math.ceil(videos.length / videosPerPage) || 1;
  const startIndex = (currentPage - 1) * videosPerPage;
  const endIndex = startIndex + videosPerPage;
  const paginatedVideos = videos.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleDelete = async (video) => {
    try {
      const res = await deleteCampaignData(selectedAudience.value, video._id);
      if (res.message) {
        setVideos((prev) => prev.filter((v) => v._id !== video._id));
      }
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <div className="audience-folio-card">
      {/* Folio Card Header */}
      <div className="audience-card-header">
        <div className="audience-card-title-wrap">
          <div className="audience-card-icon">
            <Film size={16} />
          </div>
          <div>
            <h4 className="audience-card-title">
              {selectedAudience?.label || "Audience Video Dataset"}
            </h4>
            <p className="audience-card-subtitle">
              Curated creator videos and campaign engagement metrics for this audience
            </p>
          </div>
        </div>

        <div className="d-flex align-items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="audience-back-btn"
              title="Return to all audiences list"
            >
              <ArrowLeft size={13} />
              <span>Back to Audiences</span>
            </button>
          )}
          <span className="audience-badge-chip">
            {videos.length} {videos.length === 1 ? "Video" : "Videos"}
          </span>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="audience-table-responsive">
        <table className="audience-table">
          <thead className="audience-thead">
            <tr>
              <th className="audience-th" style={{ width: "22%" }}>Video</th>
              <th className="audience-th" style={{ width: "13%" }}>Channel</th>
              <th className="audience-th" style={{ width: "10%" }}>Keyword</th>
              <th className="audience-th" style={{ width: "9%" }}>Views</th>
              <th className="audience-th" style={{ width: "8%" }}>Likes</th>
              <th className="audience-th" style={{ width: "8%" }}>Comments</th>
              <th className="audience-th" style={{ width: "9%" }}>Subscribers</th>
              <th className="audience-th" style={{ width: "8%" }}>Published</th>
              <th className="audience-th" style={{ width: "5%", textAlign: "center" }}>Region</th>
              <th className="audience-th" style={{ width: "5%", textAlign: "center" }}>ER</th>
              <th className="audience-th" style={{ width: "5%", textAlign: "right" }}>Action</th>
            </tr>
          </thead>
          <tbody className="audience-tbody">
            {videos.length === 0 ? (
              <tr>
                <td colSpan="11" className="audience-empty-state">
                  <div className="audience-empty-icon">
                    <AlertCircle size={24} />
                  </div>
                  <h4 className="audience-empty-title">No Videos in this Audience</h4>
                  <p className="audience-empty-caption">
                    Click &quot;Add Videos&quot; above to search and import creator content into this segment.
                  </p>
                </td>
              </tr>
            ) : (
              paginatedVideos.map((v, idx) => {
                const channelInitial = v.channelName
                  ? v.channelName.charAt(0).toUpperCase()
                  : "C";

                return (
                  <tr key={v.videoId || v._id || idx}>
                    {/* Video Column */}
                    <td className="audience-td">
                      <div className="audience-video-flex">
                        {v.thumbnail && (
                          <img
                            src={v.thumbnail}
                            alt={v.title || "Video thumbnail"}
                            className="audience-video-thumb"
                          />
                        )}
                        <div className="audience-video-info">
                          <div className="audience-video-title" title={v.title}>
                            {v.title}
                          </div>
                          {v.link && (
                            <a
                              href={v.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="audience-video-link"
                            >
                              <span>Watch Video</span>
                              <ExternalLink size={11} />
                            </a>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Channel Column */}
                    <td className="audience-td">
                      <div className="audience-channel-wrap">
                        <span className="audience-channel-avatar">
                          {channelInitial}
                        </span>
                        <span
                          className="audience-channel-name"
                          title={v.channelName}
                        >
                          {v.channelName}
                        </span>
                      </div>
                    </td>

                    {/* Keyword Column */}
                    <td className="audience-td">
                      <span className="audience-query-pill" title={v.query}>
                        {v.query || "-"}
                      </span>
                    </td>

                    {/* Views */}
                    <td className="audience-td">
                      <div className="audience-metric-item">
                        <Eye size={13} className="audience-metric-icon" />
                        <span>{Number(v.views || 0).toLocaleString()}</span>
                      </div>
                    </td>

                    {/* Likes */}
                    <td className="audience-td">
                      <div className="audience-metric-item">
                        <ThumbsUp size={13} className="audience-metric-icon" />
                        <span>{Number(v.likes || 0).toLocaleString()}</span>
                      </div>
                    </td>

                    {/* Comments */}
                    <td className="audience-td">
                      <div className="audience-metric-item">
                        <MessageCircle size={13} className="audience-metric-icon" />
                        <span>{Number(v.comments || 0).toLocaleString()}</span>
                      </div>
                    </td>

                    {/* Subscribers */}
                    <td className="audience-td">
                      <div className="audience-metric-item">
                        <Users size={13} className="audience-metric-icon" />
                        <span>{Number(v.subscriberCount || 0).toLocaleString()}</span>
                      </div>
                    </td>

                    {/* Published Date */}
                    <td className="audience-td">
                      <span style={{ fontFamily: "var(--font-primary)", fontSize: "var(--font-size-sm)", fontWeight: 400, color: "#7a7169" }}>
                        {v.publishedAt ? v.publishedAt.split("T")[0] : "-"}
                      </span>
                    </td>

                    {/* Region */}
                    <td className="audience-td" style={{ textAlign: "center" }}>
                      <span className="audience-region-chip">
                        {v.region || "US"}
                      </span>
                    </td>

                    {/* ER Rate */}
                    <td className="audience-td" style={{ textAlign: "center" }}>
                      <span className="audience-er-chip">
                        {v.erRate ? `${v.erRate}%` : "0%"}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="audience-td" style={{ textAlign: "right" }}>
                      <button
                        type="button"
                        onClick={() => handleDelete(v)}
                        className="audience-action-btn danger"
                        title="Delete video from audience"
                      >
                        <Trash2 size={13} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      {videos.length > 0 && (
        <div className="audience-pagination-bar">
          <div className="audience-pagination-info">
            Showing <strong>{startIndex + 1}</strong>–
            <strong>{Math.min(endIndex, videos.length)}</strong> of{" "}
            <strong>{videos.length}</strong> videos
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="audience-pagination-nav">
              <button
                type="button"
                onClick={() => handlePageChange(1)}
                disabled={currentPage === 1}
                className="audience-page-btn"
                title="First Page"
              >
                «
              </button>
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="audience-page-btn"
                title="Previous Page"
              >
                <ChevronLeft size={14} />
              </button>
              <span className="audience-page-current">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="audience-page-btn"
                title="Next Page"
              >
                <ChevronRight size={14} />
              </button>
              <button
                type="button"
                onClick={() => handlePageChange(totalPages)}
                disabled={currentPage === totalPages}
                className="audience-page-btn"
                title="Last Page"
              >
                »
              </button>
            </div>

            {/* Jump to Page */}
            <div className="audience-jump-wrap">
              <span>Go to:</span>
              <input
                type="number"
                min="1"
                max={totalPages}
                placeholder={currentPage.toString()}
                className="audience-jump-input"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const val = parseInt(e.target.value, 10);
                    if (val >= 1 && val <= totalPages) {
                      handlePageChange(val);
                      e.target.value = "";
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CampaignTable;
