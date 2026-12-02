// Same-origin transport only. Authorization, data validation and scheduling belong to Django.
import { endpoints } from "../../../../src/doctor/api/endpoints.js";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const MAX_BODY = 11 * 1024 * 1024;
const cookieNames = new Set(["saqtau_session", "saqtau_trust", "csrftoken"]);
const json = (code, status) =>
  Response.json(
    { error: { code } },
    { status, headers: { "Cache-Control": "no-store" } },
  );
const patterns = Object.values({...endpoints, download:["GET", "downloads/:token"]}).map(([method, path]) => [
  method,
  new RegExp("^" + path.replace(/:[A-Za-z]+/g, "[A-Za-z0-9_-]+") + "$"),
]);
async function proxy(request, { params }) {
  const { path } = await params;
  const route = path.join("/");
  if (
    !patterns.some(
      ([method, re]) => method === request.method && re.test(route),
    )
  )
    return json("notFound", 404);
  const base = process.env.CLINIC_API_URL;
  if (!base) return json("unavailable", 503);
  let upstream;
  try {
    upstream = new URL(base);
    if (
      !["http:", "https:"].includes(upstream.protocol) ||
      upstream.username ||
      upstream.password ||
      upstream.search ||
      upstream.hash
    )
      throw Error();
    if (
      process.env.NODE_ENV === "production" &&
      upstream.protocol !== "https:" &&
      !["localhost", "127.0.0.1"].includes(upstream.hostname)
    )
      throw Error();
  } catch {
    return json("unavailable", 503);
  }
  if (!["GET", "HEAD"].includes(request.method)) {
    const origin = request.headers.get("origin");
    const expected = new URL(request.url).origin;
    const allowed = new Set([
      expected,
      ...(process.env.CLINIC_ALLOWED_ORIGINS || "")
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean),
    ]);
    if (!origin || !allowed.has(origin)) return json("forbidden", 403);
  }
  const length = Number(request.headers.get("content-length") || 0);
  if (length > MAX_BODY) return json("fileError", 413);
  let body;
  if (!["GET", "HEAD"].includes(request.method) && request.body) {
    const chunks = [];
    let size = 0;
    const reader = request.body.getReader();
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BODY) {
          await reader.cancel();
          return json("fileError", 413);
        }
        chunks.push(value);
      }
      body = Buffer.concat(chunks);
    } catch {
      return json("invalid", 400);
    }
  }
  upstream.pathname = upstream.pathname.replace(/\/$/, "") + "/" + route;
  upstream.search = new URL(request.url).search;
  const headers = new Headers({ Accept: "application/json" });
  for (const key of ["content-type", "x-csrftoken", "origin"]) {
    const v = request.headers.get(key);
    if (v) headers.set(key, v);
  }
  const cookie = (request.headers.get("cookie") || "")
    .split(";")
    .map((s) => s.trim())
    .filter((s) => cookieNames.has(s.split("=")[0]))
    .join("; ");
  if (cookie) headers.set("cookie", cookie);
  try {
    const response = await fetch(upstream, {
      method: request.method,
      headers,
      body,
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(24000),
    });
    if (response.status >= 300 && response.status < 400)
      return json("unavailable", 502);
    const resultHeaders = new Headers({
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Type":
        response.headers.get("content-type") || "application/json",
    });
    if (response.headers.get("content-disposition")) resultHeaders.set("Content-Disposition", response.headers.get("content-disposition"));
    if (response.headers.get("retry-after"))
      resultHeaders.set("retry-after", response.headers.get("retry-after"));
    for (const setCookie of response.headers.getSetCookie()) {
      if (!cookieNames.has(setCookie.split("=")[0])) continue;
      // Browser sees only a host-only, HttpOnly cookie under the Clinic proxy path.
      let value = setCookie
        .replace(/;\s*(Domain|Path|SameSite)=[^;]*/gi, "")
        .replace(/;\s*HttpOnly/gi, "");
      value += "; Path=/api/clinic; HttpOnly; SameSite=Lax";
      if (process.env.NODE_ENV === "production" && !/;\s*Secure/i.test(value))
        value += "; Secure";
      resultHeaders.append("Set-Cookie", value);
    }
    return new Response(response.body, {
      status: response.status,
      headers: resultHeaders,
    });
  } catch {
    return json("unavailable", 503);
  }
}
export { proxy as GET, proxy as POST, proxy as PATCH, proxy as DELETE };
