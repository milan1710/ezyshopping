// store/api.js

// ✅ Use import.meta.env for Vite instead of process.env
const BASE = import.meta.env.VITE_API_BASEURL || "http://localhost:5000";

async function request(path, opts = {}) {
  const url = `${BASE}/api${path.startsWith("/") ? path : "/" + path}`;
  const headers = Object.assign({ "Content-Type": "application/json" }, opts.headers || {});
  const init = Object.assign({}, opts, { headers, credentials: opts.credentials || "same-origin" });

  if (init.body && typeof init.body !== "string") {
    init.body = JSON.stringify(init.body);
  }

  const res = await fetch(url, init);
  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    const err = new Error(`HTTP ${res.status} ${res.statusText} - ${txt}`);
    err.status = res.status;
    throw err;
  }

  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return res.json();
  }
  return res.text();
}

export default {
  get: (path) => request(path, { method: "GET" }),
  post: (path, body) => request(path, { method: "POST", body }),
  put: (path, body) => request(path, { method: "PUT", body }),
  delete: (path) => request(path, { method: "DELETE" }),
};
