export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "CONFLICT"
  | "DATABASE_ERROR"
  | "INTERNAL_ERROR";

export interface ApiError {
  status: number;
  code: ApiErrorCode;
  detail: string;
  instance?: string;
  traceId?: string;
  errors?: Record<string, string>;
}