import axios from "axios";
import { endpointFor } from "./endpoints";
export const DEMO_ENABLED = process.env.NEXT_PUBLIC_CLINIC_DEMO === "true";
const http = axios.create({
  baseURL: "/api/clinic",
  timeout: 25000,
  withCredentials: true,
  headers: { Accept: "application/json" },
});
let csrf = null;
let demoActive = false;
export function enableDemo() {
  if (DEMO_ENABLED) demoActive = true;
}
export function isDemo() {
  return DEMO_ENABLED && demoActive;
}
export async function call(
  name,
  { params = {}, query = {}, data, signal } = {},
) {
  if (isDemo()) {
    const { demoCall } = await import("./demo");
    return demoCall(name, { params, query, data });
  }
  const [method, url] = endpointFor(name, params);
  try {
    const res = await http.request({
      method,
      url,
      params: query,
      data,
      signal,
      headers: method === "GET" ? {} : { "X-CSRFToken": csrf || "" },
    });
    if (res.data?.csrfToken) csrf = res.data.csrfToken;
    return res.data;
  } catch (e) {
    if (axios.isCancel(e)) throw e;
    const status = e.response?.status;
    const code = e.response?.data?.error?.code;
    const known = [
      "duplicate",
      "conflict",
      "invalid",
      "forbidden",
      "rateLimit",
      "fileError",
      "notFound",
    ];
    const error = Object.assign(new Error("Clinic request failed"), {
      status,
      code: known.includes(code)
        ? code
        : status === 401
          ? "unauthenticated"
          : status === 403
            ? "forbidden"
            : status === 409
              ? "conflict"
              : status === 422 || status === 400
                ? "invalid"
                : status === 429
                  ? "rateLimit"
                  : !status || status === 503
                    ? "unavailable"
                    : "error",
      details: e.response?.data?.error?.fields,
      existingPatientId: e.response?.data?.error?.patientId,
    });
    if (
      status === 401 &&
      !["login", "verify", "session", "activate", "setupVerify"].includes(
        name,
      ) &&
      typeof window !== "undefined"
    )
      window.dispatchEvent(new Event("clinic-session-expired"));
    throw error;
  }
}
export async function uploadFiles(files) {
  const ids = [];
  for (const file of files) {
    if (
      !["image/jpeg", "image/png", "application/pdf"].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    )
      throw { code: "fileError" };
    const body = new FormData();
    body.append("file", file);
    const uploaded = await call("upload", { data: body });
    ids.push(uploaded.id);
  }
  return ids;
}
export async function downloadFile(id) {
  const { url } = await call("file", { params: { id } });
  const u = new URL(url, window.location.origin);
  if (u.protocol !== "https:" && u.origin !== location.origin)
    throw { code: "error" };
  const match = u.pathname.match(/\/downloads\/([A-Za-z0-9_-]+)$/);
  if (!match) throw {code:"error"};
  window.open(`/api/clinic/downloads/${match[1]}`, "_blank", "noopener,noreferrer");
}
