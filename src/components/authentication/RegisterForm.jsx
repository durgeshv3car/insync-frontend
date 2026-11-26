"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { registerUser } from "@/services/users";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiEye, FiEyeOff } from "react-icons/fi";

const RegisterForm = ({ path }) => {
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      role: "user",
      termsCondition: true,
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required("Full name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      role: Yup.string().required("Role is required"),
      termsCondition: Yup.bool().oneOf([true], "You must accept terms"),
    }),
    onSubmit: async (values, { resetForm }) => {
      console.log(values.fullName, values.role, values.email, values.password)
      try {
        const res = await registerUser(values.fullName, values.role, values.email, values.password);
        if (res.message) {
          toast.success(res.message);
          resetForm();
        }
      } catch (error) {
        toast.error(error.message || "Something went wrong!");
      }
    },
  });

  return (
    <>
      <ToastContainer />
      <h2
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "1.2rem",
          fontWeight: 700,
          color: "#111827",
          letterSpacing: "-0.02em",
          marginBottom: "4px",
        }}
      >
        Register for account
      </h2>
      <p
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: "0.8125rem",
          color: "#6B7280",
          fontWeight: 400,
          lineHeight: 1.4,
          marginBottom: "16px",
        }}
      >
        Create a new user account with specified permissions
      </p>

      <form onSubmit={formik.handleSubmit} className="w-100 mt-2">
        {/* Full Name */}
        <div className="mb-2">
          <label
            htmlFor="fullName"
            style={{
              fontWeight: "600",
              color: "#4B5563",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "4px",
              display: "block",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formik.values.fullName}
            onChange={formik.handleChange}
            style={{
              width: "100%",
              height: "38px",
              padding: "0 12px",
              borderRadius: "8px",
              border: "1px solid #DCE3EC",
              backgroundColor: "#F9FAFB",
              color: "#111827",
              fontSize: "0.8125rem",
              fontWeight: "500",
              outline: "none",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              transition: "all 0.15s ease",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "#2563EB";
              e.currentTarget.style.backgroundColor = "#FFFFFF";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.12)";
            }}
            onBlur={(e) => {
              formik.handleBlur(e);
              e.currentTarget.style.borderColor = "#DCE3EC";
              e.currentTarget.style.backgroundColor = "#F9FAFB";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
          {formik.touched.fullName && formik.errors.fullName && (
            <div className="text-danger mt-1 fs-12 fw-medium">{formik.errors.fullName}</div>
          )}
        </div>

        {/* Email */}
        <div className="mb-2">
          <label
            htmlFor="email"
            style={{
              fontWeight: "600",
              color: "#4B5563",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "4px",
              display: "block",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="v.dhama@intellectads.co.in"
            value={formik.values.email}
            onChange={formik.handleChange}
            style={{
              width: "100%",
              height: "38px",
              padding: "0 12px",
              borderRadius: "8px",
              border: "1px solid #DCE3EC",
              backgroundColor: "#F9FAFB",
              color: "#111827",
              fontSize: "0.8125rem",
              fontWeight: "500",
              outline: "none",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              transition: "all 0.15s ease",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "#2563EB";
              e.currentTarget.style.backgroundColor = "#FFFFFF";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.12)";
            }}
            onBlur={(e) => {
              formik.handleBlur(e);
              e.currentTarget.style.borderColor = "#DCE3EC";
              e.currentTarget.style.backgroundColor = "#F9FAFB";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
          {formik.touched.email && formik.errors.email && (
            <div className="text-danger mt-1 fs-12 fw-medium">{formik.errors.email}</div>
          )}
        </div>

        {/* Password with show/hide */}
        <div className="mb-2">
          <label
            htmlFor="password"
            style={{
              fontWeight: "600",
              color: "#4B5563",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "4px",
              display: "block",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Password
          </label>
          <div className="position-relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="••••••••"
              value={formik.values.password}
              onChange={formik.handleChange}
              style={{
                width: "100%",
                height: "38px",
                padding: "0 38px 0 12px",
                borderRadius: "8px",
                border: "1px solid #DCE3EC",
                backgroundColor: "#F9FAFB",
                color: "#111827",
                fontSize: "0.8125rem",
                fontWeight: "500",
                outline: "none",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "all 0.15s ease",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "#2563EB";
                e.currentTarget.style.backgroundColor = "#FFFFFF";
                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.12)";
              }}
              onBlur={(e) => {
                formik.handleBlur(e);
                e.currentTarget.style.borderColor = "#DCE3EC";
                e.currentTarget.style.backgroundColor = "#F9FAFB";
                e.currentTarget.style.boxShadow = "none";
              }}
            />

            <span
              className="position-absolute top-50 translate-middle-y c-pointer"
              style={{ right: "12px", color: "#9CA3AF", display: "flex" }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </span>
          </div>
          {formik.touched.password && formik.errors.password && (
            <div className="text-danger mt-1 fs-12 fw-medium">{formik.errors.password}</div>
          )}
        </div>

        {/* Role Dropdown */}
        <div className="mb-2">
          <label
            htmlFor="role"
            style={{
              fontWeight: "600",
              color: "#4B5563",
              fontSize: "0.7rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              marginBottom: "4px",
              display: "block",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            User Role
          </label>
          <select
            id="role"
            name="role"
            value={formik.values.role}
            onChange={formik.handleChange}
            style={{
              width: "100%",
              height: "38px",
              padding: "0 12px",
              borderRadius: "8px",
              border: "1px solid #DCE3EC",
              backgroundColor: "#F9FAFB",
              color: "#111827",
              fontSize: "0.8125rem",
              fontWeight: "500",
              outline: "none",
              cursor: "pointer",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              transition: "all 0.15s ease",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "#2563EB";
              e.currentTarget.style.backgroundColor = "#FFFFFF";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(37, 99, 235, 0.12)";
            }}
            onBlur={(e) => {
              formik.handleBlur(e);
              e.currentTarget.style.borderColor = "#DCE3EC";
              e.currentTarget.style.backgroundColor = "#F9FAFB";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <option value="user" style={{ backgroundColor: "#FFFFFF", color: "#111827" }}>
              User
            </option>
            <option value="admin" style={{ backgroundColor: "#FFFFFF", color: "#111827" }}>
              Admin
            </option>
          </select>
          {formik.touched.role && formik.errors.role && (
            <div className="text-danger mt-1 fs-12 fw-medium">{formik.errors.role}</div>
          )}
        </div>

        {/* Terms */}
        <div className="mt-3">
          <div className="d-flex align-items-center gap-2">
            <input
              type="checkbox"
              name="termsCondition"
              id="termsCondition"
              checked={formik.values.termsCondition}
              onChange={formik.handleChange}
              style={{
                width: "15px",
                height: "15px",
                borderRadius: "4px",
                accentColor: "#2563EB",
                cursor: "pointer",
              }}
            />
            <label
              className="c-pointer mb-0"
              htmlFor="termsCondition"
              style={{ color: "#6B7280", fontWeight: "400", fontSize: "0.75rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              I agree to all the{" "}
              <a href="#" style={{ color: "#2563EB", fontWeight: "600", textDecoration: "none" }}>
                Terms &amp; Conditions
              </a>{" "}
              and{" "}
              <a href="#" style={{ color: "#2563EB", fontWeight: "600", textDecoration: "none" }}>
                Fees
              </a>
              .
            </label>
          </div>
          {formik.touched.termsCondition && formik.errors.termsCondition && (
            <div className="text-danger mt-1 fs-12 fw-medium">{formik.errors.termsCondition}</div>
          )}
        </div>

        {/* Submit */}
        <div className="mt-3 pt-1">
          <button
            type="submit"
            style={{
              width: "100%",
              height: "38px",
              padding: "0 16px",
              borderRadius: "8px",
              border: "1px solid #2563EB",
              background: "#2563EB",
              color: "#ffffff",
              fontWeight: "600",
              fontSize: "0.8125rem",
              letterSpacing: "0.01em",
              cursor: "pointer",
              boxShadow: "0 2px 6px rgba(37, 99, 235, 0.25)",
              transition: "all 0.15s ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.background = "#1D4ED8";
              e.currentTarget.style.borderColor = "#1D4ED8";
              e.currentTarget.style.boxShadow = "0 4px 12px rgba(37, 99, 235, 0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.background = "#2563EB";
              e.currentTarget.style.borderColor = "#2563EB";
              e.currentTarget.style.boxShadow = "0 2px 6px rgba(37, 99, 235, 0.25)";
            }}
          >
            Create Account
          </button>
        </div>
      </form>

      <div className="mt-3 pt-1 text-center" style={{ fontSize: "0.78rem", color: "#6B7280", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <span>Already have an account?</span>
        <Link
          href={path}
          style={{ color: "#2563EB", fontWeight: "600", marginLeft: "5px", textDecoration: "none" }}
        >
          Login
        </Link>
      </div>
    </>
  );
};

export default RegisterForm;
