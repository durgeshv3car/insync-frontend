"use client";

import React from "react";
import { Users, Pencil, Trash2, ChevronRight, AlertCircle } from "lucide-react";
import "../styles.css";

function CampaignTitleTable({ campaignData, onEdit, onDelete, onSelect }) {
  const videos = campaignData || [];

  const handleDelete = (e, id) => {
    e.stopPropagation();
    onDelete(id);
  };

  const handleEdit = (e, v) => {
    e.preventDefault();
    e.stopPropagation();
    onEdit(v);
  };

  return (
    <div className="audience-folio-card">
      {/* Folio Card Header */}
      <div className="audience-card-header">
        <div className="audience-card-title-wrap">
          <div className="audience-card-icon">
            <Users size={16} />
          </div>
          <div>
            <h4 className="audience-card-title">All Target Audiences</h4>
            <p className="audience-card-subtitle">
              Select an audience to inspect its curated video dataset, channel demographics, and performance
            </p>
          </div>
        </div>
        <span className="audience-badge-chip">
          {videos.length} {videos.length === 1 ? "Audience Segment" : "Audience Segments"}
        </span>
      </div>

      {/* Responsive Table */}
      <div className="audience-table-responsive">
        <table className="audience-table">
          <thead className="audience-thead">
            <tr>
              <th className="audience-th" style={{ width: "75%" }}>
                Audience Segment Title
              </th>
              <th className="audience-th" style={{ width: "25%", textAlign: "right" }}>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="audience-tbody">
            {videos.length === 0 ? (
              <tr>
                <td colSpan="2" className="audience-empty-state">
                  <div className="audience-empty-icon">
                    <AlertCircle size={24} />
                  </div>
                  <h4 className="audience-empty-title">No Audiences Created Yet</h4>
                  <p className="audience-empty-caption">
                    Click &quot;Create Audience&quot; above to begin assembling creator segments.
                  </p>
                </td>
              </tr>
            ) : (
              videos.map((v, idx) => {
                const initial = v.title ? v.title.charAt(0).toUpperCase() : "A";

                return (
                  <tr
                    key={v._id || idx}
                    onClick={() => onSelect && onSelect(v)}
                    className="clickable"
                  >
                    <td className="audience-td">
                      <div className="audience-item-cell">
                        <span className="audience-item-mark">{initial}</span>
                        <span className="audience-item-title">{v.title}</span>
                      </div>
                    </td>
                    <td className="audience-td" style={{ textAlign: "right" }}>
                      <div className="audience-actions-group">
                        <button
                          type="button"
                          onClick={(e) => handleEdit(e, v)}
                          className="audience-action-btn"
                          title="Edit Audience Title"
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDelete(e, v._id)}
                          className="audience-action-btn danger"
                          title="Delete Audience"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CampaignTitleTable;
