import { createHmac } from "crypto";
import { parseSignedRequest } from "@/lib/meta-signed-request";

// Meta "Data deletion callback URL":
// https://developers.facebook.com/documentation/development/create-an-app/app-dashboard/data-deletion-callback
//
// Meta POSTs a form with `signed_request` when someone removes the app from
// their Facebook account and asks for their data to be deleted. We answer with
// a status URL and a confirmation code the person can use to follow it up.

const SITE_URL = "https://www.narvent.in";

export async function POST(request: Request) {
  const appSecret = process.env.META_APP_SECRET;
  if (!appSecret) {
    console.error("[data-deletion] META_APP_SECRET is not set");
    return Response.json({ error: "Not configured" }, { status: 500 });
  }

  let signedRequest: string | null = null;
  try {
    const form = await request.formData();
    const value = form.get("signed_request");
    signedRequest = typeof value === "string" ? value : null;
  } catch {
    signedRequest = null;
  }

  if (!signedRequest) {
    return Response.json({ error: "Missing signed_request" }, { status: 400 });
  }

  const payload = parseSignedRequest(signedRequest, appSecret);
  if (!payload) {
    return Response.json({ error: "Invalid signed_request" }, { status: 400 });
  }

  const issuedAt = payload.issued_at ?? Math.floor(Date.now() / 1000);
  const confirmationCode = createHmac("sha256", appSecret)
    .update(`${payload.user_id}:${issuedAt}`)
    .digest("hex")
    .slice(0, 16)
    .toUpperCase();

  // Narvent does not store data keyed by a Facebook user id, so there is
  // nothing to erase automatically. Log the request so it is on record and can
  // be matched against the 21-day "User Data Deletion Requests" list in the
  // App Dashboard.
  console.info(
    `[data-deletion] request ${confirmationCode} for app-scoped user ${payload.user_id}`,
  );

  return Response.json({
    url: `${SITE_URL}/data-deletion?code=${confirmationCode}`,
    confirmation_code: confirmationCode,
  });
}

// Anyone opening the callback in a browser lands on the human-readable page.
export function GET() {
  return Response.redirect(`${SITE_URL}/data-deletion`, 302);
}
