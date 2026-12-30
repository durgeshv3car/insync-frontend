"use client";

import React, { useEffect, useState } from "react";
import Select from "react-select";
import CampaignTable from "./components/CampaignTable";
import {
  createAudienceData,
  deleteAudienceData,
  getAudienceData,
  updateAudienceData,
} from "@/services/audience";
import { useRouter } from "next/navigation";
import {
  DownloadCsvCampaignId,
  getCampaignData,
  getCampaignList,
} from "@/services/campaignData";
import CampaignTitleTable from "./components/CampaignTitleTable";
import { Users, Download, Plus, Video, Pencil, X, ArrowLeft } from "lucide-react";
import "./styles.css";

function Page() {
  const router = useRouter();
  const [showCreateCampaignModal, setShowCreateCampaignModal] = useState(false);
  const [campaignTitle, setCampaignTitle] = useState("");
  const [selectedAudience, setSelectedAudience] = useState(null);
  const [audienceOptions, setAudienceOptions] = useState([]);
  const [campaignData, setCampaignData] = useState([]);
  const [campaignList, setCampaignList] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const fetchAudienceData = async () => {
    try {
      const data = await getAudienceData();

      if (data.message) {
        const formattedOptions = (data.campaigns || []).map((item) => ({
          value: item._id,
          label: item.title,
        }));

        setAudienceOptions(formattedOptions);
      }
    } catch (error) {
      console.error("Error fetching audience data:", error);
    }
  };

  const handleDeleteAudience = async (audienceId) => {
    try {
      await deleteAudienceData(audienceId);
      fetchCampaignList();
      fetchAudienceData();
      if (selectedAudience?.value === audienceId) {
        setSelectedAudience(null);
      }
    } catch (error) {
      console.error("Error deleting audience:", error);
    }
  };

  const handleEditAudience = async (data) => {
    setEditingId(data._id || null);
    setShowCreateCampaignModal(true);
    setCampaignTitle(data.title || "");
  };

  const fetchCampaignData = async (audienceId) => {
    if (!audienceId) {
      setCampaignData([]);
      return;
    }
    try {
      const data = await getCampaignData(audienceId);
      setCampaignData(data.campaignDataList || []);
    } catch (error) {
      console.error("Error fetching campaign data:", error);
    }
  };

  const fetchCampaignList = async () => {
    try {
      const data = await getCampaignList();
      setCampaignList(data.campaigns || []);
    } catch (error) {
      console.error("Error fetching campaign list:", error);
    }
  };

  useEffect(() => {
    fetchAudienceData();
    fetchCampaignList();
    fetchCampaignData(selectedAudience?.value);
  }, [selectedAudience]);

  const handleAddVideos = () => {
    if (!selectedAudience) return;
    router.push(`/youtube-data?audienceId=${selectedAudience.value}`);
  };

  const handleCreateCampaign = async () => {
    try {
      if (editingId) {
        const res = await updateAudienceData(editingId, campaignTitle);
        if (res) {
          setShowCreateCampaignModal(false);
          setCampaignTitle("");
          setEditingId(null);
          fetchAudienceData();
          fetchCampaignList();
        }
      } else {
        const res = await createAudienceData(campaignTitle);
        if (res) {
          setShowCreateCampaignModal(false);
          setCampaignTitle("");
          fetchAudienceData();
          fetchCampaignList();
        }
      }
    } catch (error) {
      console.error("Error saving audience:", error);
    }
  };

  const handleCsvDownload = async () => {
    if (!selectedAudience?.value) return;
    try {
      await DownloadCsvCampaignId(selectedAudience.value);
    } catch (error) {
      console.error("Error downloading CSV:", error);
    }
  };

  return (
    <div className="app-page-wrapper">
      {/* ── Section Header / Divider (Les Intranquilles System) ── */}
      <div className="audience-section-divider">
        <div className="audience-section-heading">
          <div>
            <h2>Audience Intelligence &amp; Target Segments</h2>
            <span className="audience-section-caption">
              Curate targeted creator video collections, manage audience campaign buckets, and export lists
            </span>
          </div>
        </div>

        <div className="audience-header-actions">
          <div className="audience-count-chip">
            <span className="audience-count-dot"></span>
            <span>
              {audienceOptions.length} Audience{audienceOptions.length !== 1 ? "s" : ""}
            </span>
          </div>
          <button
            onClick={() => {
              setEditingId(null);
              setCampaignTitle("");
              setShowCreateCampaignModal(true);
            }}
            className="audience-primary-btn"
            type="button"
          >
            <Plus size={15} />
            <span>Create Audience</span>
          </button>
        </div>
      </div>

      {/* ── Master Control Toolbar Card ── */}
      <div className="audience-toolbar-card">
        {/* Audience Selector */}
        <div className="audience-select-wrapper">
          <Select
            options={audienceOptions}
            value={selectedAudience}
            onChange={setSelectedAudience}
            isClearable
            isSearchable
            placeholder="Search or select an audience segment..."
            menuPortalTarget={typeof document !== "undefined" ? document.body : null}
            styles={{
              control: (base, state) => ({
                ...base,
                backgroundColor: "#fafaf7",
                borderColor: state.isFocused ? "#2563eb" : "#eee1d4",
                boxShadow: state.isFocused ? "0 0 0 3px rgba(37, 99, 235, 0.12)" : "none",
                borderRadius: "6px",
                padding: "1px 4px",
                minHeight: "36px",
                fontFamily: "var(--font-primary)",
                fontSize: "var(--font-size-base)",
                transition: "all 0.2s ease",
              }),
              singleValue: (base) => ({
                ...base,
                color: "#1d1d1d",
                fontWeight: "400",
                fontSize: "var(--font-size-base)",
              }),
              placeholder: (base) => ({
                ...base,
                color: "#7a7169",
                fontSize: "var(--font-size-sm)",
              }),
              input: (base) => ({
                ...base,
                color: "#1d1d1d",
                fontSize: "var(--font-size-base)",
              }),
              menuList: (base) => ({
                ...base,
                maxHeight: "220px",
                backgroundColor: "#ffffff",
                borderRadius: "6px",
                padding: "4px",
                border: "1px solid #eee1d4",
                boxShadow: "0 10px 25px rgba(50, 48, 47, 0.08)",
              }),
              menuPortal: (base) => ({
                ...base,
                zIndex: 9999,
              }),
              option: (base, state) => ({
                ...base,
                backgroundColor: state.isSelected
                  ? "#eff6ff"
                  : state.isFocused
                  ? "#fafaf7"
                  : "transparent",
                color: state.isSelected ? "#2563eb" : "#1d1d1d",
                fontFamily: "var(--font-primary)",
                fontSize: "var(--font-size-base)",
                fontWeight: state.isSelected ? "500" : "400",
                padding: "6px 10px",
                borderRadius: "4px",
                cursor: "pointer",
              }),
            }}
          />
        </div>

        {/* Action Controls */}
        <div className="audience-toolbar-actions">
          {selectedAudience && (
            <button
              type="button"
              onClick={() => setSelectedAudience(null)}
              className="audience-back-btn"
              title="Return to all audiences overview"
            >
              <ArrowLeft size={13} />
              <span>All Audiences</span>
            </button>
          )}

          {campaignData.length > 0 && selectedAudience && (
            <button
              type="button"
              onClick={handleCsvDownload}
              className="audience-secondary-btn"
              title="Download audience video dataset as CSV"
            >
              <Download size={14} />
              <span>Export CSV</span>
            </button>
          )}

          {selectedAudience && (
            <button
              type="button"
              onClick={handleAddVideos}
              className="audience-primary-btn"
              title="Discover and append more videos to this audience"
            >
              <Video size={14} />
              <span>Add Videos</span>
            </button>
          )}
        </div>
      </div>

      {/* ── Table Section ── */}
      {selectedAudience ? (
        <CampaignTable
          selectedAudience={selectedAudience}
          campaignData={campaignData}
          onBack={() => setSelectedAudience(null)}
        />
      ) : (
        <CampaignTitleTable
          campaignData={campaignList}
          onEdit={handleEditAudience}
          onDelete={handleDeleteAudience}
          onSelect={(v) => setSelectedAudience({ value: v._id, label: v.title })}
        />
      )}

      {/* ── Create / Edit Audience Modal ── */}
      {showCreateCampaignModal && (
        <div
          className="audience-modal-overlay"
          onClick={() => {
            setEditingId(null);
            setCampaignTitle("");
            setShowCreateCampaignModal(false);
          }}
        >
          <div
            className="audience-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="audience-modal-header">
              <div className="audience-modal-title-wrap">
                <div className="audience-modal-icon">
                  {editingId ? <Pencil size={16} /> : <Plus size={16} />}
                </div>
                <h4 className="audience-modal-title">
                  {editingId ? "Edit Audience Title" : "Create New Audience"}
                </h4>
              </div>
              <button
                type="button"
                className="audience-modal-close"
                onClick={() => {
                  setEditingId(null);
                  setCampaignTitle("");
                  setShowCreateCampaignModal(false);
                }}
                title="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleCreateCampaign();
              }}
            >
              <div className="audience-modal-body">
                <label className="audience-form-label" htmlFor="audienceTitleInput">
                  Audience Segment Title
                </label>
                <input
                  id="audienceTitleInput"
                  type="text"
                  placeholder="e.g. AI Tech Reviewers Q1, Creator Campaign..."
                  value={campaignTitle}
                  onChange={(e) => setCampaignTitle(e.target.value)}
                  className="audience-form-input"
                  autoFocus
                  required
                />
              </div>

              <div className="audience-modal-footer">
                <button
                  type="button"
                  className="audience-modal-cancel-btn"
                  onClick={() => {
                    setEditingId(null);
                    setCampaignTitle("");
                    setShowCreateCampaignModal(false);
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="audience-primary-btn"
                  disabled={!campaignTitle.trim()}
                >
                  {editingId ? "Update Audience" : "Save Audience"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Page;
