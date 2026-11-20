"use client";
import React, { useState, useEffect } from "react";
import { createReportsDataCity } from "@/services/city";
import {
  addAudienceToUser,
  createAudience,
  deleteAudience,
  getAudience,
  updateAudience,
} from "@/services/createaudience";
import { createReportsDataAge } from "@/services/demographics";
import { createReportsDataDevice } from "@/services/device";
import { createReportsData } from "@/services/reports";
import { getSearchJobStatus } from "@/services/youtube";
import { getAllUsers } from "@/services/users";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  UserPlus,
  Database,
  AlertCircle,
  X,
} from "lucide-react";
import Select from "react-select";
import "../styles.css";

const emptyCampaign = {
  reportName: "",
  advertiserId: "",
  campaignId: "",
  insertionOrderId: "",
  cpcv: "",
  active: true,
};

const CampaignLoader = ({ progress, status }) => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 campaign-loader">
      <div className="campaign-loader-card">
        {/* Animated Icon */}
        <div className="campaign-loader-icon-wrap">
          <div className="campaign-loader-pulse">
            <Database color="#ffffff" size={30} />
            <Database color="#2563eb" size={18} />
          </div>
        </div>

        <h4 className="campaign-loader-title">Generating Campaign Intelligence</h4>
        <p className="campaign-loader-subtitle">{status || "Processing datasets..."}</p>

        {/* Progress Bar Container */}
        <div className="campaign-progress-track">
          <div
            className="campaign-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="campaign-loader-meta">
          <span>{Math.round(progress)}% Complete</span>
          <span>Please wait...</span>
        </div>
      </div>
    </div>
  );
};

const Campaign = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [campaignData, setCampaignData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState("");
  const [search, setSearch] = useState("");
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [audienceId, setAudienceId] = useState(null);
  const [userOptions, setUserOptions] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchAudiences = async () => {
      setLoading(true);
      setProgress(10);
      setLoadingStatus("Fetching campaigns...");
      try {
        const res = await getAudience(search);
        setCampaigns(res.data || []);
        setProgress(100);
      } catch (error) {
        console.log("Error fetching audience:", error);
      } finally {
        setTimeout(() => setLoading(false), 500);
      }
    };

    fetchAudiences();
  }, [search]);

  useEffect(() => {
    if (showEmailModal) {
      const fetchUsers = async () => {
        try {
          const res = await getAllUsers();
          if (res.message && res.userData) {
            const formatted = res.userData.map((user) => ({
              value: user.email,
              label: `${user.email} (${user.role || "User"})`,
            }));
            setUserOptions(formatted);
          }
        } catch (error) {
          console.error("Failed to fetch users", error);
        }
      };
      fetchUsers();
    }
  }, [showEmailModal]);

  const openAddModal = () => {
    setCampaignData(emptyCampaign);
    setEditingIndex(null);
    setModalOpen(true);
  };

  const openEditModal = (index) => {
    setCampaignData(campaigns[index]);
    setEditingIndex(index);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setCampaignData(emptyCampaign);
    setEditingIndex(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCampaignData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const pollJob = async (jobId, type) => {
    const POLLING_INTERVAL = 3000;
    const MAX_ATTEMPTS = 200; // Total ~10 minutes

    for (let i = 0; i < MAX_ATTEMPTS; i++) {
      try {
        const statusData = await getSearchJobStatus(jobId);
        const status = statusData.status || statusData.job?.status;

        if (status === "completed") {
          return statusData;
        }

        if (status === "failed") {
          throw new Error(
            `${type} job failed: ${statusData.error?.message || "Internal processing error"}`,
          );
        }
      } catch (err) {
        console.warn(`Polling error for ${type}:`, err);
        if (err.message.includes("job failed")) throw err;
      }

      await new Promise((resolve) => setTimeout(resolve, POLLING_INTERVAL));
    }
    throw new Error(`${type} job timed out after 10 minutes`);
  };

  const handleToggleActive = async (index) => {
    const c = campaigns[index];
    const updatedCampaign = { ...c, active: c.active !== false ? false : true };

    const originalCampaigns = [...campaigns];
    const newCampaigns = [...campaigns];
    newCampaigns[index] = updatedCampaign;
    setCampaigns(newCampaigns);

    try {
      await updateAudience(c._id, {
        reportName: updatedCampaign.reportName,
        advertiserId: updatedCampaign.advertiserId,
        campaignId: updatedCampaign.campaignId,
        insertionOrderId: updatedCampaign.insertionOrderId,
        cpcv: updatedCampaign.cpcv,
        active: updatedCampaign.active,
      });
    } catch (err) {
      console.error("Failed to toggle active status:", err);
      setCampaigns(originalCampaigns);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const isValid =
      campaignData?.reportName?.trim() &&
      campaignData?.advertiserId?.trim() &&
      campaignData?.campaignId?.trim() &&
      campaignData?.insertionOrderId?.trim() &&
      campaignData?.cpcv?.toString().trim();

    if (!isValid) return;
    setLoading(true);
    setProgress(5);
    setLoadingStatus("Initializing campaign...");
    try {
      let res;
      if (editingIndex !== null) {
        const id = campaignData._id || campaigns[editingIndex]?._id;
        setLoadingStatus("Updating campaign details...");
        res = await updateAudience(id, campaignData);
        setProgress(20);
      } else {
        setLoadingStatus("Creating active audience...");
        res = await createAudience(campaignData);
        setProgress(20);
      }

      if (editingIndex === null && res.audience?._id) {
        const params = {
          audienceId: res.audience._id,
          dataRange: "ALL_TIME",
        };

        setLoadingStatus("Generating Overview reports...");
        const overviewRes = await createReportsData(params);
        if (overviewRes.jobId) {
          await pollJob(overviewRes.jobId, "Overview");
        }
        setProgress(40);

        setLoadingStatus("Processing Device analytics...");
        const deviceRes = await createReportsDataDevice(params);
        if (deviceRes.jobId) {
          await pollJob(deviceRes.jobId, "Device");
        }
        setProgress(60);

        setLoadingStatus("Analyzing Demographics data...");
        const ageRes = await createReportsDataAge(params);
        if (ageRes.jobId) {
          await pollJob(ageRes.jobId, "Demographics");
        }
        setProgress(80);

        setLoadingStatus("Mapping Geographic performance...");
        const cityRes = await createReportsDataCity(params);
        if (cityRes.jobId) {
          await pollJob(cityRes.jobId, "City");
        }
        setProgress(95);
      }

      setLoadingStatus("Refreshing campaign list...");
      const all = await getAudience();
      setCampaigns(all?.data || []);
      setProgress(100);
      setTimeout(() => closeModal(), 500);
    } catch (err) {
      console.error("Error saving campaign:", err);
      closeModal();
    } finally {
      setTimeout(() => setLoading(false), 800);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteAudience(id);
      const all = await getAudience();
      setCampaigns(all?.data || []);
    } catch (err) {
      console.error("Error deleting audience:", err);
    }
  };

  const openEmailModal = (id) => {
    setShowEmailModal(true);
    setError("");
    setAudienceId(id);
    setSelectedUser(null);
    setEmail("");
  };

  const handleAddUser = async () => {
    if (!email) return;

    try {
      setLoading(true);
      setError("");
      const res = await addAudienceToUser(email, audienceId);
      if (res.message) {
        closeModal();
        setShowEmailModal(false);
        setEmail("");
      }
    } catch (err) {
      setError("Failed to add user");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <CampaignLoader progress={progress} status={loadingStatus} />;
  }

  return (
    <div className="campaign-container">
      {/* ── Section Header / Divider (Les Intranquilles System) ── */}
      <div className="campaign-section-divider">
        <div className="campaign-section-heading">
          <div>
            <h2>Campaign Portfolio &amp; Ad Trafficking</h2>
            <span className="campaign-section-caption">
              Configure ad campaigns, advertiser IDs, insertion orders, CPCV pricing, and user allocations
            </span>
          </div>
        </div>

        <div className="campaign-header-actions">
          <div className="campaign-count-chip">
            <span className="campaign-count-dot"></span>
            <span>{campaigns.length} Active Campaigns</span>
          </div>
          <button
            onClick={openAddModal}
            className="campaign-primary-btn"
            type="button"
          >
            <Plus size={15} />
            <span>Create Campaign</span>
          </button>
        </div>
      </div>

      {/* ── Master Folio Card ── */}
      <div className="campaign-folio-card">
        {/* Table Toolbar */}
        <div className="campaign-table-toolbar">
          <div className="campaign-toolbar-title-wrap">
            <div className="campaign-toolbar-icon">
              <Database size={16} />
            </div>
            <h3 className="campaign-toolbar-label">Registered Campaigns</h3>
          </div>

          <div className="campaign-toolbar-controls">
            <div className="campaign-search-box">
              <Search size={14} color="#7a7169" />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={search}
                onChange={handleSearchChange}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  style={{
                    border: "none",
                    background: "transparent",
                    color: "#a3998f",
                    padding: 0,
                    cursor: "pointer",
                    display: "flex",
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <button
              onClick={openAddModal}
              className="campaign-primary-btn"
              type="button"
              style={{ padding: "6px 14px", fontSize: "0.78rem" }}
            >
              <Plus size={14} />
              <span>Add</span>
            </button>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="campaign-table-responsive">
          <table className="campaign-table">
            <thead className="campaign-thead">
              <tr>
                <th className="campaign-th" style={{ width: "24%" }}>Report Name</th>
                <th className="campaign-th" style={{ width: "13%" }}>Advertiser ID</th>
                <th className="campaign-th" style={{ width: "13%" }}>Campaign ID</th>
                <th className="campaign-th" style={{ width: "15%" }}>Insertion Order</th>
                <th className="campaign-th" style={{ width: "11%" }}>CPCV Rate</th>
                <th className="campaign-th" style={{ width: "12%", textAlign: "center" }}>Status</th>
                <th className="campaign-th" style={{ width: "12%", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody className="campaign-tbody">
              {campaigns.length === 0 ? (
                <tr>
                  <td colSpan={7} className="campaign-empty-state">
                    <div className="campaign-empty-icon">
                      <Database size={24} />
                    </div>
                    <h4 className="campaign-empty-title">
                      {search ? "No Matching Campaigns Found" : "No Campaigns Enrolled"}
                    </h4>
                    <p className="campaign-empty-caption">
                      {search
                        ? `No campaigns match "${search}". Try adjusting your search query.`
                        : "There are currently no ad campaigns registered in the system portfolio."}
                    </p>
                  </td>
                </tr>
              ) : (
                campaigns.map((c, idx) => {
                  const initial = (c.reportName || "C").charAt(0).toUpperCase();
                  const isActive = c.active !== false;

                  return (
                    <tr key={c._id || idx}>
                      <td className="campaign-td">
                        <div className="campaign-name-cell">
                          <span className="campaign-name-mark">{initial}</span>
                          <span className="campaign-name-text">{c.reportName}</span>
                        </div>
                      </td>
                      <td className="campaign-td">
                        <span className="campaign-mono-code">{c.advertiserId}</span>
                      </td>
                      <td className="campaign-td">
                        <span className="campaign-mono-code">{c.campaignId}</span>
                      </td>
                      <td className="campaign-td">
                        <span className="campaign-mono-code">{c.insertionOrderId}</span>
                      </td>
                      <td className="campaign-td">
                        <span className="campaign-cpcv-chip">
                          {c.cpcv !== undefined && c.cpcv !== null && c.cpcv !== ""
                            ? (typeof c.cpcv === "number" ? c.cpcv : c.cpcv)
                            : "-"}
                        </span>
                      </td>
                      <td className="campaign-td" style={{ textAlign: "center" }}>
                        <div className="campaign-switch-wrap">
                          <span className={`campaign-status-pill ${isActive ? "active" : "inactive"}`}>
                            <span className="campaign-status-dot"></span>
                            {isActive ? "Active" : "Inactive"}
                          </span>
                          <div className="form-check form-switch mb-0 d-inline-block">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              role="switch"
                              id={`active-switch-${c._id || idx}`}
                              checked={isActive}
                              onChange={() => handleToggleActive(idx)}
                              style={{ cursor: "pointer", marginTop: 0 }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="campaign-td" style={{ textAlign: "right" }}>
                        <div className="campaign-actions-group">
                          <button
                            type="button"
                            onClick={() => openEmailModal(c._id)}
                            className="campaign-action-btn"
                            title="Assign User to Campaign"
                          >
                            <UserPlus size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => openEditModal(idx)}
                            className="campaign-action-btn"
                            title="Edit Campaign Details"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(c._id)}
                            className="campaign-action-btn danger"
                            title="Delete Campaign"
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

      {/* ── Add / Edit Campaign Modal ── */}
      {modalOpen && (
        <div className="campaign-modal-overlay" onClick={closeModal}>
          <div
            className="campaign-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="campaign-modal-header">
              <div className="campaign-modal-title-wrap">
                <div className="campaign-modal-icon">
                  <Database size={16} />
                </div>
                <h4 className="campaign-modal-title">
                  {editingIndex !== null ? "Edit Campaign Details" : "Create New Campaign"}
                </h4>
              </div>
              <button
                type="button"
                className="campaign-modal-close"
                onClick={closeModal}
                title="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <div className="campaign-modal-body">
                <div className="campaign-form-row">
                  <label className="campaign-form-label">Report Name</label>
                  <input
                    type="text"
                    name="reportName"
                    value={campaignData?.reportName || ""}
                    onChange={handleInputChange}
                    className="campaign-form-input"
                    placeholder="e.g. Q1 Performance Campaign"
                    required
                  />
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="campaign-form-row">
                      <label className="campaign-form-label">Advertiser ID</label>
                      <input
                        type="text"
                        name="advertiserId"
                        value={campaignData?.advertiserId || ""}
                        onChange={handleInputChange}
                        className="campaign-form-input"
                        placeholder="Enter Advertiser ID"
                        required
                        readOnly={editingIndex !== null}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="campaign-form-row">
                      <label className="campaign-form-label">Campaign ID</label>
                      <input
                        type="text"
                        name="campaignId"
                        value={campaignData?.campaignId || ""}
                        onChange={handleInputChange}
                        className="campaign-form-input"
                        placeholder="Enter Campaign ID"
                        required
                        readOnly={editingIndex !== null}
                      />
                    </div>
                  </div>
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="campaign-form-row">
                      <label className="campaign-form-label">Insertion Order ID</label>
                      <input
                        type="text"
                        name="insertionOrderId"
                        value={campaignData?.insertionOrderId || ""}
                        onChange={handleInputChange}
                        className="campaign-form-input"
                        placeholder="Enter Insertion Order ID"
                        required
                        readOnly={editingIndex !== null}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="campaign-form-row">
                      <label className="campaign-form-label">CPCV Rate</label>
                      <input
                        type="number"
                        name="cpcv"
                        value={campaignData?.cpcv || ""}
                        onChange={handleInputChange}
                        className="campaign-form-input"
                        placeholder="0.0000"
                        min="0"
                        step="0.0001"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="campaign-form-row mt-2">
                  <label className="campaign-form-label">Active Traffic Status</label>
                  <div className="d-flex align-items-center gap-3 mt-1">
                    <div className="form-check form-switch mb-0">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="campaign-active-modal"
                        name="active"
                        checked={campaignData?.active !== false}
                        onChange={(e) => {
                          setCampaignData((prev) => ({
                            ...prev,
                            active: e.target.checked,
                          }));
                        }}
                        style={{ cursor: "pointer" }}
                      />
                    </div>
                    <label
                      htmlFor="campaign-active-modal"
                      style={{
                        fontSize: "0.76rem",
                        fontWeight: "600",
                        color: campaignData?.active !== false ? "#16a34a" : "#7a7169",
                        cursor: "pointer",
                        margin: 0,
                      }}
                    >
                      {campaignData?.active !== false
                        ? "Active (Receiving Traffic & Syncing Reports)"
                        : "Inactive (Paused)"}
                    </label>
                  </div>
                </div>
              </div>

              <div className="campaign-modal-footer">
                <button
                  type="button"
                  className="campaign-modal-cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="campaign-primary-btn"
                  disabled={
                    !(
                      campaignData?.reportName?.trim() &&
                      campaignData?.advertiserId?.trim() &&
                      campaignData?.campaignId?.trim() &&
                      campaignData?.insertionOrderId?.trim() &&
                      campaignData?.cpcv?.toString().trim()
                    )
                  }
                >
                  {editingIndex !== null ? "Update Campaign" : "Create Campaign"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Add User to Campaign Modal ── */}
      {showEmailModal && (
        <div className="campaign-modal-overlay" onClick={() => setShowEmailModal(false)}>
          <div
            className="campaign-modal-card"
            style={{ maxWidth: "480px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="campaign-modal-header">
              <div className="campaign-modal-title-wrap">
                <div className="campaign-modal-icon">
                  <UserPlus size={16} />
                </div>
                <h4 className="campaign-modal-title">Assign User to Campaign</h4>
              </div>
              <button
                type="button"
                className="campaign-modal-close"
                onClick={() => setShowEmailModal(false)}
                title="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="campaign-modal-body">
              {error && (
                <div
                  style={{
                    backgroundColor: "#fdf5f5",
                    border: "1px solid #f5dcdc",
                    color: "#85242b",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    fontSize: "0.76rem",
                    fontWeight: "600",
                    marginBottom: "14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <AlertCircle size={14} />
                  <span>{error}</span>
                </div>
              )}

              <div className="campaign-form-row">
                <label className="campaign-form-label">Select User Account</label>
                <Select
                  options={userOptions}
                  value={selectedUser}
                  onChange={(val) => {
                    setSelectedUser(val);
                    setEmail(val ? val.value : "");
                  }}
                  isClearable
                  isSearchable
                  placeholder="Search user email or role..."
                  menuPortalTarget={typeof window !== "undefined" ? document.body : null}
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      backgroundColor: "#fafaf7",
                      borderColor: state.isFocused ? "#2563eb" : "#eee1d4",
                      boxShadow: state.isFocused ? "0 0 0 3px rgba(37, 99, 235, 0.12)" : "none",
                      color: "#1d1d1d",
                      borderRadius: "6px",
                      padding: "2px 4px",
                      minHeight: "36px",
                      fontSize: "0.76rem",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "#1d1d1d",
                      fontWeight: "500",
                    }),
                    input: (base) => ({
                      ...base,
                      color: "#1d1d1d",
                    }),
                    menuPortal: (base) => ({
                      ...base,
                      zIndex: 9999,
                    }),
                    menuList: (base) => ({
                      ...base,
                      maxHeight: "180px",
                      backgroundColor: "#ffffff",
                      border: "1px solid #eee1d4",
                      borderRadius: "6px",
                      boxShadow: "0 10px 25px rgba(50, 48, 47, 0.08)",
                    }),
                    option: (base, state) => ({
                      ...base,
                      backgroundColor: state.isSelected
                        ? "#eff6ff"
                        : state.isFocused
                          ? "#fafaf7"
                          : "#ffffff",
                      color: state.isSelected ? "#2563eb" : "#1d1d1d",
                      fontSize: "0.76rem",
                      fontWeight: state.isSelected ? "600" : "400",
                      padding: "8px 12px",
                      cursor: "pointer",
                    }),
                  }}
                />
              </div>
            </div>

            <div className="campaign-modal-footer">
              <button
                type="button"
                className="campaign-modal-cancel-btn"
                onClick={() => setShowEmailModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="campaign-primary-btn"
                onClick={handleAddUser}
                disabled={!email}
              >
                Assign User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campaign;
