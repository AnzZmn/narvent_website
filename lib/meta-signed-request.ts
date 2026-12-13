import { createHmac, timingSafeEqual } from "crypto";

export type SignedRequestPayload = {
  algorithm: string;
  user_id: string;
  issued_at?: number;
  expires?: number;
  [key: string]: unknown;
};

function base64UrlDecode(input: string): Buffer {
  return Buffer.from(input.replace(/-/g, "+").replace(/_/g, "/"), "base64");
}

/**
 * Parse and verify a Meta `signed_request` (`<signature>.<payload>`, both
 * base64url). The signature is HMAC-SHA256 of the still-encoded payload,
 * keyed with the app secret. Returns null when the request is malformed or
 * was not signed by Meta.
 */
export function parseSignedRequest(
  signedRequest: string,
  appSecret: string,
): SignedRequestPayload | null {
  const dot = signedRequest.indexOf(".");
  if (dot <= 0) return null;

  const encodedSig = signedRequest.slice(0, dot);
  const encodedPayload = signedRequest.slice(dot + 1);

  const signature = base64UrlDecode(encodedSig);
  const expected = createHmac("sha256", appSecret).update(encodedPayload).digest();
  if (signature.length !== expected.length || !timingSafeEqual(signature, expected)) {
    return null;
  }

  let payload: SignedRequestPayload;
  try {
    payload = JSON.parse(base64UrlDecode(encodedPayload).toString("utf8"));
  } catch {
    return null;
  }

  if (payload?.algorithm?.toUpperCase() !== "HMAC-SHA256") return null;
  if (typeof payload.user_id !== "string" || payload.user_id === "") return null;
  return payload;
}
