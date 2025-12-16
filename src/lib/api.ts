import { getToken } from "./auth";

export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "DATABASE_ERROR"
  | "INTERNAL_ERROR";

export interface ApiError {
  status: number;
  code: ApiErrorCode;
  detail: string;
  traceId?: string;
  errors?: Record<string, string>;
}

const BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8080";

export async function api<T>(
  path: string,
  opts: RequestInit = {}
): Promise<T> {

  const token = getToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(opts.headers as Record<string, string> | undefined)
  };

  if (token && !path.startsWith("/auth")) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE}${path}`, { ...opts, headers });
  const text = await res.text();

  let body: any = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = null;
  }

  if (!res.ok) {
    const err = new Error(body?.detail ?? "Request failed") as Error & ApiError;

    err.status = res.status;
    err.code = body?.code ?? "INTERNAL_ERROR";
    err.detail = body?.detail ?? "Request failed";
    err.traceId = body?.traceId;
    err.errors = body?.errors;

    throw err;
  }

  return body as T;
}