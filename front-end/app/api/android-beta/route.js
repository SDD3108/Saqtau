export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const fail = (status) =>
  Response.json(
    { error: "unavailable" },
    { status, headers: { "Cache-Control": "no-store" } },
  );
async function proxy(request) {
  const base = process.env.BACKEND_URL;
  if (!base) return fail(503);
  let url;
  try {
    url = new URL("/api/android-beta",base);
    if (
      url.protocol !== "https:" &&
      !(
        ["localhost", "127.0.0.1"].includes(url.hostname) &&
        url.protocol === "http:"
      )
    )
      throw Error();
    if (url.username || url.password || url.search || url.hash) throw Error();
  } catch {
    return fail(503);
  }
  if (
    request.method === "POST" &&
    request.headers.get("origin") !== new URL(request.url).origin
  )
    return fail(403);
  const headers = {
    Accept: "application/json",
    Origin: new URL(request.url).origin,
  };
  let body;
  if (request.method === "POST") {
    if (!request.headers.get("content-type")?.startsWith("application/json"))
      return fail(415);
    const chunks = [];
    let size = 0;
    const reader = request.body?.getReader();
    if (!reader) return fail(400);
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        return fail(413);
      }
      chunks.push(value);
    }
    body = Buffer.concat(chunks);
    headers["Content-Type"] = "application/json";
    headers.Authorization = request.headers.get("authorization") || "";
  }
  try {
    const response = await fetch(url, {
      method: request.method,
      headers,
      body,
      redirect: "manual",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    if (response.status >= 300 && response.status < 400) return fail(502);
    if (!response.headers.get("content-type")?.includes("application/json"))
      return fail(502);
    return new Response(response.body, {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return fail(503);
  }
}
export { proxy as GET, proxy as POST };
