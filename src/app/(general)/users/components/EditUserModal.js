"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { updateUser } from "@/services/users";
import { Pencil, CheckCircle2, X } from "lucide-react";
import "../styles.css";

const EditUserModal = ({ show, onClose, user, onSave }) => {
  const [formData, setFormData] = useState({ email: "", role: "" });
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  // Sync when user changes
  useEffect(() => {
    if (user) {
      setFormData({ email: user.email || "", role: user.role || "" });
    }
  }, [user]);

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateUser(user._id, formData);
      onSave(user._id, formData);
    } catch (err) {
      console.error("Failed to update user:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleClose = () => {
    router.push("/users");
    onClose();
  };

  return (
    <>
      <div
        className="modal fade show d-block"
        tabIndex="-1"
        role="dialog"
        style={{ zIndex: 9999 }}
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content users-modal-content">
            {/* Header */}
            <div className="users-modal-header">
              <h5 className="users-modal-title">
                <div className="users-modal-title-badge">
                  <Pencil size={15} />
                </div>
                Edit User Account
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={handleClose}
                aria-label="Close"
              />
            </div>

            <form onSubmit={handleSubmit}>
              <div className="users-modal-body">
                {/* Target User ID Read-only note */}
                {user?._id && (
                  <div
                    style={{
                      padding: "8px 14px",
                      backgroundColor: "#fafaf7",
                      border: "1px solid #eee1d4",
                      borderRadius: "6px",
                      fontSize: "var(--font-size-xs)",
                      color: "#7a7169",
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "var(--letter-spacing-mono)",
                      marginBottom: "18px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>ACCOUNT ID:</span>
                    <strong style={{ color: "#1d1d1d" }}>{user._id}</strong>
                  </div>
                )}

                {/* Email Field */}
                <div className="users-form-group">
                  <label className="users-form-label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="users-form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="name@company.com"
                  />
                </div>

                {/* Role Field */}
                <div className="users-form-group" style={{ marginBottom: 0 }}>
                  <label className="users-form-label">
                    Role Tier &amp; Permissions
                  </label>
                  <select
                    name="role"
                    className="users-form-input"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    style={{ cursor: "pointer" }}
                  >
                    <option value="" disabled>Select Role Tier</option>
                    <option value="user">User (Standard Access)</option>
                    <option value="admin">Admin (Managerial Access)</option>
                    <option value="super_admin">Super Admin (Full Platform Access)</option>
                  </select>
                </div>
              </div>

              {/* Footer */}
              <div className="users-modal-footer">
                <button
                  type="button"
                  className="users-btn-secondary"
                  onClick={onClose}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="users-btn-primary"
                  disabled={saving}
                >
                  <CheckCircle2 size={14} />
                  <span>{saving ? "Saving..." : "Save Changes"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{
          background: "rgba(50, 48, 47, 0.55)",
          zIndex: 9998,
          backdropFilter: "blur(4px)",
        }}
        onClick={onClose}
      />
    </>
  );
};

export default EditUserModal;
