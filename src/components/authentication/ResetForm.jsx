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
        Enter your registered email to receive reset instructions
      </p>

      <form onSubmit={formik.handleSubmit} className="w-100 mt-2">
        {/* Email */}
        <div className="mb-3">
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
            Send Reset Link
          </button>
        </div>
      </form>

      <div className="mt-3 pt-1 text-center" style={{ fontSize: "var(--font-size-sm)", color: "#6B7280", fontFamily: "var(--font-primary)" }}>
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
