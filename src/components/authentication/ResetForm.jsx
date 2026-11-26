"use client";

import Link from "next/link";
import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { forgotPassword, registerUser } from "@/services/users";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiEye, FiEyeOff } from "react-icons/fi";

const ResetForm = ({ path }) => {

  const formik = useFormik({
    initialValues: {
      email: "",
      termsCondition: true,
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email").required("Email is required"),
      termsCondition: Yup.bool().oneOf([true], "You must accept terms"),
    }),
    onSubmit: async (values, { resetForm }) => {
      console.log(values.email)
      try {
        const res = await forgotPassword(values.email);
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
        Reset Password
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
        Enter your registered email to receive reset instructions
      </p>

      <form onSubmit={formik.handleSubmit} className="w-100 mt-2">
        {/* Email */}
        <div className="mb-3">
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
            placeholder="name@example.com"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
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

        {/* Submit */}
        <div className="mt-4">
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
            Send Reset Link
          </button>
        </div>
      </form>

      <div className="mt-3 pt-1 text-center" style={{ fontSize: "0.78rem", color: "#6B7280", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
        <span>Remember your credentials?</span>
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

export default ResetForm;
