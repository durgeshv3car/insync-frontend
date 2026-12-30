"use client";

import { signIn } from "next-auth/react";

export const loginUser = async ({ email, password }) => {
  try {
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    return res ;
  } catch (error) {
    console.error("Login error:", error);
    return {
      error: error?.message || "Login failed",
      status: 500,
      ok: false,
    };
  }
};
