"use server";

export async function submitEnquiry(data: FormData) {
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  if (name && (name.length > 100 || !/\p{L}/u.test(name) || /^[=+@-]/.test(name))) {
    return "Please enter a valid name or leave it blank.";
  }
  if (phone.length > 24 || !/^\+?[0-9 ()-]+$/.test(phone)
    || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
    return "Enter a phone number with 7 to 15 digits.";
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    return "Enter a valid email address.";
  }

  const contactConsent = data.get("contactConsent") === "yes";
  if (!contactConsent) return "Please confirm your consent before submitting.";

  const secret = process.env.CONTACT_SHEETS_SECRET;
  const body = JSON.stringify({ name, phone, email, contactConsent, createdAt: new Date().toISOString(), secret });
  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  const failure = "We couldn’t send your enquiry. Please try again later.";
  try {
    if (endpoint) {
      const url = new URL(endpoint);
      const sheets = url.origin === "https://script.google.com";
      if (url.protocol !== "https:" || (sheets && !secret) || (!sheets && secret)) return failure;
      const response = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body, redirect: sheets ? "follow" : "error", signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) return failure;
      if (sheets) {
        const result = await response.json();
        if (result.ok !== true && !(result.ok === undefined && result.status === "success")) {
          return failure;
        }
      }
    } else {
      return "Online enquiries are temporarily unavailable. Your details were not sent.";
    }
    return null;
  } catch {
    return failure;
  }
}
