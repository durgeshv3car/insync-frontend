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
          fontFamily: "var(--font-primary)",
          fontSize: "var(--font-size-2xl)",
          fontWeight: 700,
          lineHeight: 1.35,
          color: "#111827",
          letterSpacing: "var(--letter-spacing-heading)",
          marginBottom: "4px",
        }}
      >
        Register for account
      </h2>
      <p
        style={{
          fontFamily: "var(--font-primary)",
          fontSize: "var(--font-size-base)",
          color: "#6B7280",
          fontWeight: 400,
          lineHeight: 1.6,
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
              fontWeight: 500,
              color: "#4B5563",
              fontSize: "var(--font-size-sm)",
              lineHeight: 1.4,
              marginBottom: "4px",
              display: "block",
              fontFamily: "var(--font-primary)",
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
              fontSize: "var(--font-size-base)",
              fontWeight: 400,
              lineHeight: 1.4,
              outline: "none",
              fontFamily: "var(--font-primary)",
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
              fontWeight: 500,
              color: "#4B5563",
              fontSize: "var(--font-size-sm)",
              lineHeight: 1.4,
              marginBottom: "4px",
              display: "block",
              fontFamily: "var(--font-primary)",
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
              fontSize: "var(--font-size-base)",
              fontWeight: 400,
              lineHeight: 1.4,
              outline: "none",
              fontFamily: "var(--font-primary)",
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
              fontWeight: 500,
              color: "#4B5563",
              fontSize: "var(--font-size-sm)",
              lineHeight: 1.4,
              marginBottom: "4px",
              display: "block",
              fontFamily: "var(--font-primary)",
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
                fontSize: "var(--font-size-base)",
                fontWeight: 400,
                lineHeight: 1.4,
                outline: "none",
                fontFamily: "var(--font-primary)",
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
              fontWeight: 500,
              color: "#4B5563",
              fontSize: "var(--font-size-sm)",
              lineHeight: 1.4,
              marginBottom: "4px",
              display: "block",
              fontFamily: "var(--font-primary)",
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
              fontSize: "var(--font-size-base)",
              fontWeight: 400,
              lineHeight: 1.4,
              outline: "none",
              cursor: "pointer",
              fontFamily: "var(--font-primary)",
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
              style={{ color: "#6B7280", fontWeight: 400, fontSize: "var(--font-size-sm)", fontFamily: "var(--font-primary)" }}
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
              fontWeight: 600,
              fontSize: "var(--font-size-sm)",
              lineHeight: 1.4,
              letterSpacing: "normal",
              cursor: "pointer",
              boxShadow: "0 2px 6px rgba(37, 99, 235, 0.25)",
              transition: "all 0.15s ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-primary)",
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

      <div className="mt-3 pt-1 text-center" style={{ fontSize: "var(--font-size-sm)", color: "#6B7280", fontFamily: "var(--font-primary)" }}>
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
