import { authClient } from "./auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

let cached: { token: string; expiresAt: number } | null = null;

async function getToken() {
  if (cached && cached.expiresAt > Date.now() + 30_000) return cached.token;

  const { data } = await authClient.token();
  if (!data?.token) throw new Error("Please log in first");

  // JWTs use base64url, which atob does not accept as is.
  const body = data.token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  cached = { token: data.token, expiresAt: JSON.parse(atob(body)).exp * 1000 };
  return data.token;
}

/** Call on login and logout so one account never reuses another's token. */
export function clearToken() {
  cached = null;
}

type Options = { method?: string; body?: unknown; auth?: boolean };

export async function api<T>(path: string, options: Options = {}): Promise<T> {
  const { method = "GET", body, auth = true } = options;
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) headers.Authorization = `Bearer ${await getToken()}`;

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.message ?? "The server did not respond");
  return data as T;
}
