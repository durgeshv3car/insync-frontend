"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { resetPassword } from "@/services/users";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiEye, FiEyeOff } from "react-icons/fi";

const PasswordForm = ({ token,path }) => {
  const [showPassword, setShowPassword]= useState(false);
  console.log("Token from URL:", token);

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
      termsCondition: true,
    },
    validationSchema: Yup.object({
       password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),

      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm Password is required"),

      termsCondition: Yup.bool().oneOf([true], "You must accept terms"),
    }),
    onSubmit: async (values, { resetForm }) => {
      console.log(values.fullName, values.role, values.email, values.password,values.confirmPassword)
      try {
        const res = await resetPassword(token,values.password,values.confirmPassword);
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
        Reset Password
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
        Enter your new password to secure your account
      </p>

      <form onSubmit={formik.handleSubmit} className="w-100 mt-2">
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
            New Password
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

        {/* Confirm Password with show/hide */}
        <div className="mb-2">
          <label
            htmlFor="confirmPassword"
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
            Confirm Password
          </label>
          <div className="position-relative">
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="••••••••"
              value={formik.values.confirmPassword}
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
          {formik.touched.confirmPassword && formik.errors.confirmPassword && (
            <div className="text-danger mt-1 fs-12 fw-medium">{formik.errors.confirmPassword}</div>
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
              e.currentTarget.style.background = "#1D4ED8";
              e.currentTarget.style.borderColor = "#1D4ED8";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#2563EB";
              e.currentTarget.style.borderColor = "#2563EB";
            }}
          >
            Reset Password
          </button>
        </div>
      </form>

      <div
        className="mt-3 text-center"
        style={{
          fontSize: "var(--font-size-sm)",
          color: "#6B7280",
          fontFamily: "var(--font-primary)",
        }}
      >
        <span>Already have an account?</span>{" "}
        <Link
          href={path}
          style={{
            color: "#2563EB",
            fontWeight: "600",
            textDecoration: "none",
          }}
        >
          Login
        </Link>
      </div>
    </>
  );
};

export default PasswordForm;
