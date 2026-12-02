export const ADMIN_SESSION_COOKIE = "nowave_admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

interface AdminSessionPayload {
  sub: "admin";
  iat: number;
  exp: number;
  jti: string;
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return globalThis.crypto.subtle.importKey(
    "raw",
    textEncoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

/**
 * Creates an HMAC-SHA256 signed session token with an embedded expiration timestamp.
 * Compatible with both Edge Runtime (middleware) and Node.js route handlers.
 */
export async function createAdminSessionToken(): Promise<string> {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET is not configured");
  }

  const now = Date.now();
  const nonceBytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(nonceBytes);
  const jti = Array.from(nonceBytes, (b) => b.toString(16).padStart(2, "0")).join("");

  const payload: AdminSessionPayload = {
    sub: "admin",
    iat: now,
    exp: now + ADMIN_SESSION_TTL_SECONDS * 1000,
    jti,
  };

  const encodedPayload = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret);
  const signatureBuffer = await globalThis.crypto.subtle.sign(
    "HMAC",
    key,
    textEncoder.encode(encodedPayload)
  );
  const encodedSignature = toBase64Url(new Uint8Array(signatureBuffer));

  return `${encodedPayload}.${encodedSignature}`;
}

/**
 * Verifies the HMAC-SHA256 signature and expiration of an admin session token.
 * Fails closed if AUTH_SECRET is missing or the token is malformed/expired.
 */
export async function verifyAdminSessionToken(token: string | undefined | null): Promise<boolean> {
  const secret = process.env.AUTH_SECRET;
  if (!secret || !token) {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return false;
  }

  const [encodedPayload, encodedSignature] = parts;
  const signatureBytes = fromBase64Url(encodedSignature);
  const payloadBytes = fromBase64Url(encodedPayload);
  if (!signatureBytes || !payloadBytes) {
    return false;
  }

  try {
    const key = await importHmacKey(secret);
    const sigBuffer = new Uint8Array(signatureBytes).buffer;
    const isValidSignature = await globalThis.crypto.subtle.verify(
      "HMAC",
      key,
      sigBuffer,
      textEncoder.encode(encodedPayload)
    );
    if (!isValidSignature) {
      return false;
    }

    const payload = JSON.parse(textDecoder.decode(payloadBytes)) as Partial<AdminSessionPayload>;
    if (
      payload.sub !== "admin" ||
      typeof payload.exp !== "number" ||
      typeof payload.iat !== "number" ||
      Date.now() >= payload.exp
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export function getAdminCookieOptions(maxAge: number = ADMIN_SESSION_TTL_SECONDS) {
  return {
    name: ADMIN_SESSION_COOKIE,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge,
  };
}
