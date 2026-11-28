import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
// Load the actual Next route handler with its single alias resolved for native Node tests.
const source = (
  await readFile(
    new URL("../app/api/clinic/[...path]/route.js", import.meta.url),
    "utf8",
  )
).replace(
  "@/src/clinic/api/endpoints",
  new URL("../src/clinic/api/endpoints.js", import.meta.url).href,
);
const route = await import(
  "data:text/javascript;base64," + Buffer.from(source).toString("base64")
);
const context = (path) => ({
  params: Promise.resolve({ path: path.split("/") }),
});
test("proxy rejects unknown routes and unavailable API without network", async () => {
  delete process.env.CLINIC_API_URL;
  assert.equal(
    (
      await route.GET(
        new Request("https://doctor.example.test/api/clinic/secret"),
        context("secret"),
      )
    ).status,
    404,
  );
  assert.equal(
    (
      await route.GET(
        new Request("https://doctor.example.test/api/clinic/auth/session"),
        context("auth/session"),
      )
    ).status,
    503,
  );
});
test("proxy denies cross-origin mutation and oversized body", async () => {
  process.env.CLINIC_API_URL = "https://api.example.test/api/v1/clinic";
  assert.equal(
    (
      await route.POST(
        new Request("https://doctor.example.test/api/clinic/auth/login", {
          method: "POST",
          headers: { Origin: "https://other.example.test" },
          body: "{}",
        }),
        context("auth/login"),
      )
    ).status,
    403,
  );
  assert.equal(
    (
      await route.POST(
        new Request("https://doctor.example.test/api/clinic/files", {
          method: "POST",
          headers: {
            Origin: "https://doctor.example.test",
            "Content-Length": String(12 * 1024 * 1024),
          },
          body: "x",
        }),
        context("files"),
      )
    ).status,
    413,
  );
});
test("proxy restricts cookies, forwards csrf, hardens returned cookies and disables caching", async () => {
  const original = globalThis.fetch;
  let captured;
  globalThis.fetch = async (url, options) => {
    captured = { url: String(url), options };
    const h = new Headers({ "Content-Type": "application/json" });
    h.append(
      "Set-Cookie",
      "saqtau_session=fixture; Domain=api.example.test; Path=/; SameSite=None",
    );
    h.append("Set-Cookie", "unrelated=discard; Path=/");
    return new Response('{"ok":true}', { headers: h });
  };
  try {
    const res = await route.POST(
      new Request("https://doctor.example.test/api/clinic/auth/login", {
        method: "POST",
        headers: {
          Origin: "https://doctor.example.test",
          "Content-Type": "application/json",
          Cookie: "saqtau_session=fixture; unrelated=private; csrftoken=test",
          "X-CSRFToken": "masked",
        },
        body: "{}",
      }),
      context("auth/login"),
    );
    assert.equal(res.status, 200);
    assert.equal(
      captured.url,
      "https://api.example.test/api/v1/clinic/auth/login",
    );
    assert.equal(
      captured.options.headers.get("cookie"),
      "saqtau_session=fixture; csrftoken=test",
    );
    assert.equal(captured.options.headers.get("x-csrftoken"), "masked");
    assert.match(res.headers.get("cache-control"), /no-store/);
    const cookies = res.headers.getSetCookie();
    assert.equal(cookies.length, 1);
    assert.match(cookies[0], /HttpOnly/);
    assert.match(cookies[0], /Path=\/api\/clinic/);
    assert.doesNotMatch(cookies[0], /Domain=/);
  } finally {
    globalThis.fetch = original;
    delete process.env.CLINIC_API_URL;
  }
});
