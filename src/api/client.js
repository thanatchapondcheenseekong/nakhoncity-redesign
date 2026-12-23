export const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost/nakhoncity-api";

const TOKEN_KEY = "nakhoncity_auth_token";
const USER_KEY = "nakhoncity_auth_user";

export function mediaUrl(path) {
  if (!path) return "";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("blob:")
  ) {
    return path;
  }
  const clean = path.replace(/^\/+/, "");
  // Keep Vite static /assets fallback intact if used directly
  if (clean.startsWith("assets/")) {
    return `/${clean}`;
  }
  return `${API_BASE}/${clean}`;
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY) || "";
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setAuthSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  window.dispatchEvent(new Event("nakhoncity-auth-change"));
}

export function clearAuthSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event("nakhoncity-auth-change"));
}

export async function apiFetch(endpoint, options = {}) {
  const cleanEndpoint = endpoint.replace(/^\/+/, "");
  const headers = { ...(options.headers || {}) };
  const token = getAuthToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers["Content-Type"]
  ) {
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(`${API_BASE}/${cleanEndpoint}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) {
      clearAuthSession();
    }
    throw new Error(data.error || `เกิดข้อผิดพลาด (${res.status})`);
  }
  return data;
}

export async function uploadMediaFile(file, folder = "news", altText = "") {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", folder);
  if (altText) fd.append("alt_text", altText);
  return apiFetch("upload_media.php", {
    method: "POST",
    body: fd,
  });
}

export function formatThaiDate(dateStr, includeTime = false) {
  if (!dateStr) return "";
  const normalized = String(dateStr).includes(" ")
    ? String(dateStr).replace(" ", "T")
    : String(dateStr);
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(includeTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  });
}
