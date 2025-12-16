import { ApiError } from "./ApiError";

export function handleApiError(err: ApiError): string {

  switch (err.code) {

    case "FORBIDDEN":
      return "You do not have permission to perform this action.";

    case "VALIDATION_ERROR":
      return "Please check the form fields and try again.";

    case "NOT_FOUND":
      return "The requested resource was not found.";

    case "CONFLICT":
      return "This action conflicts with existing data.";

    case "DATABASE_ERROR":
      return "A server error occurred. Please try again later.";

    case "INTERNAL_ERROR":
    default:
      return "Unexpected server error. Please try again.";
  }
}