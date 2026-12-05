"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getBackendApiUrl } from "@/lib/backend";

const loginSchema = z.object({
  username: z.string().trim().min(3).max(100),
  password: z
    .string()
    .min(1)
    .refine((value) => Buffer.byteLength(value, "utf8") <= 72),
});

const expiresInSeconds = (value) => {
  if (typeof value === "number" && Number.isFinite(value) && value > 0) return value;
  if (typeof value !== "string") return undefined;

  const match = value.trim().match(/^(\d+(?:\.\d+)?)\s*(s|m|h|d|w|y)?$/i);
  if (!match) return undefined;

  const multipliers = { s: 1, m: 60, h: 3600, d: 86400, w: 604800, y: 31536000 };
  return Number(match[1]) * multipliers[(match[2] || "s").toLowerCase()];
};
 
export async function login(_previousState, formData) {
  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { message: "Enter a valid username and password." };
  }

  let response;
  try {
    response = await fetch(`${getBackendApiUrl()}/api/v1/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    return { message: "The sign-in service is unavailable. Please try again shortly." };
  }

  if (response.status === 401) {
    return { message: "The username or password is incorrect." };
  }
  if (!response.ok) {
    return { message: "We couldn't sign you in. Check your details and try again." };
  }

  let result;
  try {
    result = await response.json();
  } catch {
    return { message: "The sign-in service returned an invalid response." };
  }

  const authData = result?.data;
  if (typeof authData?.accessToken !== "string" || !authData.user?.username) {
    return { message: "The sign-in service returned an invalid response." };
  }

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  };
  const maxAge = expiresInSeconds(authData.expiresIn);
  if (maxAge) options.maxAge = Math.floor(maxAge);

  (await cookies()).set("dms_access_token", authData.accessToken, options);
  redirect("/dashboard");
}

export async function logout() {
  (await cookies()).delete("dms_access_token");
  redirect("/");
}
