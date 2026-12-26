"use server";

import { appendFile, mkdir } from "node:fs/promises";

export async function submitEnquiry(data: FormData) {
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  if (name.length > 100 || phone.length > 24 || !/^\+?[0-9 ()-]+$/.test(phone)
    || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")) || email.length > 254
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Please check your name, phone number and email address.";
  }

  const contactConsent = data.get("contactConsent") === "yes";
  if (!contactConsent) return "Please confirm your consent before submitting.";

  const body = JSON.stringify({ name, phone, email, contactConsent, createdAt: new Date().toISOString() });
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  const failure = "We couldn’t send your enquiry. Please try again later.";
  try {
    if (endpoint) {
      if (new URL(endpoint).protocol !== "https:") return failure;
      const response = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body, redirect: "error", signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return failure;
    } else if (process.env.NODE_ENV === "development") {
      await mkdir(".enquiries", { recursive: true, mode: 0o700 });
      await appendFile(".enquiries/contact.jsonl", body + "\n", { mode: 0o600 });
    } else {
      return "Online enquiries are temporarily unavailable. Your details were not sent.";
    }
    return null;
  } catch {
    return failure;
  }
}
