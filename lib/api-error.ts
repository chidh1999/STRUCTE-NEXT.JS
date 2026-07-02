import type { ApiErrorBody } from "@/types/api";

export class ApiError extends Error {
  constructor(public readonly body: ApiErrorBody) {
    super(body.message);
    this.name = "ApiError";
  }
}
