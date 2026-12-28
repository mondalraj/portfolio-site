import { createSign } from "node:crypto";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/spreadsheets";
const SOURCE_PATTERN = /^[a-z0-9][a-z0-9_-]{0,39}$/i;

const encode = (value: object) =>
  Buffer.from(JSON.stringify(value)).toString("base64url");

async function getAccessToken(issuer: string, privateKey: string) {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: issuer,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 600,
  })}`;
  const signature = createSign("RSA-SHA256")
    .update(unsigned)
    .sign(privateKey, "base64url");

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error(`Google token: ${response.status}`);
  const { access_token } = (await response.json()) as { access_token: string };
  return access_token;
}

function decodeHeader(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin") {
    return Response.json({ message: "Forbidden" }, { status: 403 });
  }

  const body: unknown = await request.json().catch(() => null);
  const source =
    body && typeof body === "object" && "source" in body ? body.source : null;
  if (typeof source !== "string" || !SOURCE_PATTERN.test(source)) {
    return Response.json({ message: "Invalid source" }, { status: 400 });
  }

  const { GOOGLE_CLIENT_EMAIL, GOOGLE_PRIVATE_KEY, GOOGLE_SHEET_ID } =
    process.env;
  if (!GOOGLE_CLIENT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
    return Response.json({ message: "Not configured" }, { status: 503 });
  }

  // Vercel adds these to every request, so no third-party IP lookup is needed.
  const header = (name: string) => request.headers.get(name) ?? "";
  const latitude = header("x-vercel-ip-latitude");
  const longitude = header("x-vercel-ip-longitude");
  const row = [
    new Date().toISOString(),
    source,
    decodeHeader(header("x-vercel-ip-city")),
    header("x-vercel-ip-country"),
    latitude && longitude ? `${latitude},${longitude}` : "",
  ];

  try {
    const token = await getAccessToken(
      GOOGLE_CLIENT_EMAIL,
      GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    );
    const response = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/A1:E1:append?valueInputOption=RAW`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ values: [row] }),
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) throw new Error(`Google Sheets: ${response.status}`);
    return Response.json({ message: "Success" });
  } catch (error) {
    console.error("track-pagevisit failed", error);
    return Response.json({ message: "Could not record visit" }, { status: 502 });
  }
}
