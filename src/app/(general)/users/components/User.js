"use client";

import React, { useEffect, useState } from "react";
import {
  Pencil,
  Trash2,
  User,
  Users,
  Search,
  FolderGit2,
  Plus,
  Shield,
  ShieldAlert,
  ShieldCheck,
  CheckCircle2,
  X,
} from "lucide-react";
import EditUserModal from "./EditUserModal";
import { useRouter } from "next/navigation";
import { deleteUser, deleteUserAudience, getAllUsers } from "@/services/users";
import { Modal } from "react-bootstrap";
import Select from "react-select";
import { addAudienceToUser, getAudience } from "@/services/createaudience";
import "../styles.css";

function UserPage() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();

  const [editingUser, setEditingUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showCampaignsModal, setShowCampaignsModal] = useState(false);
  const [campaignsData, setCampaignsData] = useState([]);
  const [removeAudienceId, setremoveAudienceId] = useState(null);

  const [allCampaigns, setAllCampaigns] = useState([]);
  const [selectedCampaignToAllocate, setSelectedCampaignToAllocate] = useState(null);
  const [selectedUserEmail, setSelectedUserEmail] = useState("");

  const getUserData = async () => {
    const res = await getAllUsers();
    if (res.message) {
      setUsers(res.userData);
    }
  };

  const fetchAllCampaigns = async () => {
    try {
      const res = await getAudience();
      if (res && res.data) {
        setAllCampaigns(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch campaigns:", error);
    }
  };

  useEffect(() => {
    getUserData();
    fetchAllCampaigns();
  }, []);

  const handleEdit = (id, user) => {
    router.push(`/users?id=${id}`);
    setEditingUser(user);
    setShowModal(true);
  };

  const handleOpenCampaigns = (user) => {
    setSelectedUserEmail(user.email);
    setremoveAudienceId(user.email);
    setCampaignsData(user.AudienceId || []);
    setShowCampaignsModal(true);
  };

  const handleAllocateCampaign = async () => {
    if (!selectedCampaignToAllocate || !selectedUserEmail) return;
    try {
      const campaignId = selectedCampaignToAllocate.value;
      const res = await addAudienceToUser(selectedUserEmail, campaignId);
      if (res.message) {
        setSelectedCampaignToAllocate(null);

        const refreshedUsers = await getAllUsers();
        if (refreshedUsers.message && refreshedUsers.userData) {
          setUsers(refreshedUsers.userData);
          const updatedUser = refreshedUsers.userData.find((u) => u.email === selectedUserEmail);
          if (updatedUser) {
            setCampaignsData(updatedUser.AudienceId || []);
          }
        }
      }
    } catch (err) {
      console.error("Allocation failed", err);
    }
  };

  const allocatedIds = new Set(campaignsData.map((c) => c._id));
  const availableCampaignOptions = allCampaigns
    .filter((c) => !allocatedIds.has(c._id))
    .map((c) => ({
      value: c._id,
      label: c.reportName || c.title || c._id,
    }));

  const handleSave = (_id, updatedData) => {
    setUsers((prev) =>
      prev.map((u) => (u._id === _id ? { ...u, ...updatedData } : u))
    );
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    const res = await deleteUser(id);
    if (res.message) {
      getUserData();
    }
  };

  const handleDeleteAudience = async (audienceId) => {
    const res = await deleteUserAudience(removeAudienceId, audienceId);
    if (res.message) {
      setShowCampaignsModal(false);
      getUserData();
    }
  };

  // Filter users by search term (email, role, or id)
  const filteredUsers = users.filter((u) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    const id = (u._id || "").toLowerCase();
    const email = (u.email || "").toLowerCase();
    const role = (u.role || "").toLowerCase().replace("_", " ");
    return id.includes(term) || email.includes(term) || role.includes(term);
  });

  return (
    <div className="app-page-wrapper">
      {/* ── Section Header / Divider (Les Intranquilles System) ── */}
      <div className="users-section-divider">
        <div className="users-section-heading">
          <div>
            <h2>User Directory &amp; Permissions</h2>
            <span className="users-section-caption">
              System credentials, role-based access management, and campaign allocations
            </span>
          </div>
        </div>

        <div className="users-count-chip">
          <span className="users-count-dot"></span>
          <span>{users.length} Users Enrolled</span>
        </div>
      </div>

      {/* ── Master Folio Card ── */}
      <div className="users-folio-card">
        {/* Table Toolbar */}
        <div className="users-table-toolbar">
          <div className="users-toolbar-title-wrap">
            <div className="users-toolbar-icon">
              <Users size={16} />
            </div>
            <h3 className="users-toolbar-label">Enrolled Accounts</h3>
          </div>

          <div className="users-search-box">
            <Search size={14} color="#7a7169" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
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
        </div>

        {/* Responsive Table */}
        <div className="users-table-responsive">
          <table className="users-table">
            <thead className="users-thead">
              <tr>
                <th className="users-th" style={{ width: "32%" }}>Account Identity / ID</th>
                <th className="users-th" style={{ width: "34%" }}>Email Address</th>
                <th className="users-th" style={{ width: "16%", textAlign: "center" }}>Role Tier</th>
                <th className="users-th" style={{ width: "18%", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>

            <tbody className="users-tbody">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="users-empty-state">
                    <div className="users-empty-icon">
                      <User size={24} />
                    </div>
                    <h4 className="users-empty-title">
                      {searchTerm ? "No Matching Users Found" : "No Users Enrolled"}
                    </h4>
                    <p className="users-empty-caption">
                      {searchTerm
                        ? `No accounts match "${searchTerm}". Try another search term.`
                        : "There are currently no registered accounts in the system directory."}
                    </p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isSuper = user.role === "super_admin";
                  const isAdmin = user.role === "admin";
                  const roleClass = isSuper ? "super-admin" : isAdmin ? "admin" : "user";
                  const roleLabel = isSuper
                    ? "Super Admin"
                    : isAdmin
                    ? "Admin"
                    : "User";

                  const initial = (user.email || "U").charAt(0).toUpperCase();

                  return (
                    <tr key={user._id}>
                      {/* Identity & ID */}
                      <td className="users-td">
                        <div className="user-identity-cell">
                          <div className="user-avatar-mark">
                            {initial}
                          </div>
                          <div>
                            <span className="user-id-code" title={user._id}>
                              {user._id}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Email */}
                      <td className="users-td">
                        <span className="user-email-text">{user.email}</span>
                      </td>

                      {/* Role Badge */}
                      <td className="users-td" style={{ textAlign: "center" }}>
                        <span className={`role-badge ${roleClass}`}>
                          <span className="role-badge-dot"></span>
                          {roleLabel}
                        </span>
                      </td>

                      {/* Action Buttons */}
                      <td className="users-td">
                        <div className="users-actions-group">
                          {/* Campaigns Allocation */}
                          <button
                            type="button"
                            className="user-action-btn campaigns"
                            onClick={() => handleOpenCampaigns(user)}
                            title="Manage allocated campaigns"
                          >
                            <FolderGit2 size={13} />
                            <span>Campaigns</span>
                          </button>

                          {/* Edit User */}
                          <button
                            type="button"
                            className="user-action-btn edit"
                            onClick={() => handleEdit(user._id, user)}
                            title="Edit account credentials"
                          >
                            <Pencil size={13} />
                            <span>Edit</span>
                          </button>

                          {/* Delete User */}
                          <button
                            type="button"
                            className="user-action-btn delete"
                            onClick={() => handleDelete(user._id)}
                            title="Delete user account"
                          >
                            <Trash2 size={13} />
                            <span>Delete</span>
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

        {/* Table Footer */}
        {users.length > 0 && (
          <div className="users-table-footer">
            <span>
              Showing <strong>{filteredUsers.length}</strong> of <strong>{users.length}</strong> accounts
            </span>
            <span>InSync User Directory • Publishing System</span>
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          CAMPAIGNS ALLOCATION MODAL (LES INTRANQUILLES STYLING)
      ══════════════════════════════════════════════════════════════════ */}
      <Modal
        show={showCampaignsModal}
        onHide={() => setShowCampaignsModal(false)}
        size="lg"
        centered
        contentClassName="users-modal-content"
      >
        <Modal.Header closeButton className="users-modal-header">
          <Modal.Title className="users-modal-title">
            <div className="users-modal-title-badge">
              <FolderGit2 size={16} />
            </div>
            Campaign Allocations
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="users-modal-body">
          {/* Target User Info */}
          <div
            style={{
              padding: "10px 16px",
              backgroundColor: "#fafaf7",
              border: "1px solid #eee1d4",
              borderRadius: "6px",
              fontFamily: "var(--font-primary)",
              fontSize: "var(--font-size-base)",
              color: "#1d1d1d",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "20px",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--font-size-xs)",
                  color: "#7a7169",
                  textTransform: "uppercase",
                  fontWeight: 500,
                  letterSpacing: "var(--letter-spacing-mono)",
                  marginRight: "8px",
                }}
              >
                Target Account:
              </span>
              <strong style={{ color: "#2563eb", fontFamily: "var(--font-mono)", fontSize: "var(--font-size-sm)" }}>
                {selectedUserEmail}
              </strong>
            </div>

            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--font-size-xs)",
                letterSpacing: "var(--letter-spacing-mono)",
                color: "#7a7169",
              }}
            >
              {campaignsData.length} Campaigns Assigned
            </span>
          </div>

          {/* Allocate Panel */}
          <div className="users-modal-panel">
            <div className="users-panel-title">Allocate New Campaign</div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 280px" }}>
                <Select
                  options={availableCampaignOptions}
                  value={selectedCampaignToAllocate}
                  onChange={setSelectedCampaignToAllocate}
                  placeholder="Select a campaign to assign..."
                  isSearchable
                  isClearable
                  styles={{
                    control: (base, state) => ({
                      ...base,
                      borderRadius: "6px",
                      borderColor: state.isFocused ? "#2563eb" : "#eee1d4",
                      backgroundColor: "#fafaf7",
                      boxShadow: state.isFocused ? "0 0 0 3px rgba(37, 99, 235, 0.12)" : "none",
                      fontFamily: "var(--font-primary)",
                      fontSize: "var(--font-size-base)",
                      minHeight: "36px",
                      transition: "all 0.15s ease",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      color: "#1d1d1d",
                      fontWeight: 400,
                      fontSize: "var(--font-size-base)",
                    }),
                    menu: (base) => ({
                      ...base,
                      backgroundColor: "#ffffff",
                      border: "1px solid #eee1d4",
                      borderRadius: "6px",
                      boxShadow: "0 10px 25px rgba(50, 48, 47, 0.08)",
                      overflow: "hidden",
                      zIndex: 9999,
                    }),
                    option: (base, state) => ({
                      ...base,
                      fontFamily: "var(--font-primary)",
                      fontSize: "var(--font-size-base)",
                      fontWeight: state.isSelected ? 500 : 400,
                      backgroundColor: state.isSelected
                        ? "#2563eb"
                        : state.isFocused
                        ? "rgba(37, 99, 235, 0.08)"
                        : "transparent",
                      color: state.isSelected ? "#ffffff" : "#1d1d1d",
                      cursor: "pointer",
                      padding: "8px 12px",
                    }),
                  }}
                />
              </div>

              <button
                type="button"
                className="users-btn-primary"
                onClick={handleAllocateCampaign}
                disabled={!selectedCampaignToAllocate}
              >
                <Plus size={14} />
                <span>Assign Campaign</span>
              </button>
            </div>
          </div>

          {/* Campaigns Sub-table */}
          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #eee1d4",
              borderRadius: "6px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "12px 18px",
                borderBottom: "1px solid #eee1d4",
                backgroundColor: "#fafaf7",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--font-size-xs)",
                  fontWeight: 600,
                  color: "#7a7169",
                  letterSpacing: "var(--letter-spacing-mono)",
                  textTransform: "uppercase",
                }}
              >
                Currently Assigned ({campaignsData.length})
              </span>
            </div>

            <div className="users-table-responsive">
              <table className="users-table">
                <thead className="users-thead">
                  <tr>
                    <th className="users-th">Report Name</th>
                    <th className="users-th">Advertiser ID</th>
                    <th className="users-th">Campaign ID</th>
                    <th className="users-th">IO ID</th>
                    <th className="users-th" style={{ textAlign: "right" }}>Action</th>
                  </tr>
                </thead>
                <tbody className="users-tbody">
                  {campaignsData.length === 0 ? (
                    <tr>
                      <td
                        colSpan="5"
                        style={{
                          padding: "36px 16px",
                          textAlign: "center",
                          color: "#7a7169",
                          fontSize: "var(--font-size-base)",
                          fontFamily: "var(--font-primary)",
                        }}
                      >
                        No campaigns currently assigned to this account
                      </td>
                    </tr>
                  ) : (
                    campaignsData.map((c) => (
                      <tr key={c._id}>
                        <td className="users-td" style={{ fontWeight: 600 }}>
                          {c.reportName}
                        </td>
                        <td className="users-td">
                          <span className="user-id-code">{c.advertiserId}</span>
                        </td>
                        <td className="users-td">
                          <span className="user-id-code">{c.campaignId}</span>
                        </td>
                        <td className="users-td">
                          <span className="user-id-code">{c.insertionOrderId}</span>
                        </td>
                        <td className="users-td" style={{ textAlign: "right" }}>
                          <button
                            type="button"
                            className="user-action-btn delete"
                            onClick={() => handleDeleteAudience(c._id)}
                            title="Remove campaign allocation"
                          >
                            <Trash2 size={12} />
                            <span>Remove</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer className="users-modal-footer">
          <button
            type="button"
            className="users-btn-secondary"
            onClick={() => setShowCampaignsModal(false)}
          >
            Close
          </button>
        </Modal.Footer>
      </Modal>

      {/* Edit User Modal */}
      <EditUserModal
        show={showModal}
        onClose={() => setShowModal(false)}
        user={editingUser}
        onSave={handleSave}
      />
    </div>
  );
}

export default UserPage;
