"use client";

import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import { loginUser } from "@/lib/auth";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useRouter } from "next/navigation";

const LoginForm = ({ registerPath, resetPath }) => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email format")
        .required("Email or Username is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: async (values) => {
      try {
        const res = await loginUser({
          email: values.email,
          password: values.password,
        });
        if (res.ok) {
          if (typeof window !== "undefined") {
            [
              "audienceId",
              "audienceName",
              "insertionId",
              "count",
              "selectedRange",
              "startDate",
              "endDate",
            ].forEach((k) => localStorage.removeItem(k));
            window.__insyncAudienceVerified = false;
          }
          toast.success(res.message || "Login successful");
          router.push("/report");
        } else {
          toast.error(res.error || "Login failed");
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
        Login to your account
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
        Welcome back! Please enter your credentials to continue
      </p>

      <form onSubmit={formik.handleSubmit} className="w-100 mt-2">
        {/* Email */}
        <div className="mb-2">
          <label
            htmlFor="loginEmail"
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
            Email or Username
          </label>
          <input
            id="loginEmail"
            type="email"
            name="email"
            placeholder="Email or Username"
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

        {/* Password */}
        <div className="mb-3">
          <label
            htmlFor="loginPassword"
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
              id="loginPassword"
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

        {/* Remember Me + Forgot Password */}
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div className="d-flex align-items-center gap-2">
            <input
              type="checkbox"
              name="rememberMe"
              id="rememberMe"
              checked={formik.values.rememberMe}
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
              htmlFor="rememberMe"
              style={{ color: "#6B7280", fontWeight: 400, fontSize: "var(--font-size-sm)", fontFamily: "var(--font-primary)" }}
            >
              Remember Me
            </label>
          </div>
          {resetPath && (
            <div>
              <Link
                href={resetPath}
                style={{ color: "#2563EB", fontWeight: 600, fontSize: "var(--font-size-sm)", textDecoration: "none", fontFamily: "var(--font-primary)" }}
              >
                Forgot password?
              </Link>
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="mt-3">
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
            Login
          </button>
        </div>
      </form>
    </>
  );
};

export default LoginForm;
