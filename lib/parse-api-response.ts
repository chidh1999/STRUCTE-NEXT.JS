import { ApiError } from "@/lib/api-error";
import type { ApiResponse } from "@/types/contract/api";

export async function parseApiResponse<T>(
  res: Response,
  url: string,
): Promise<T> {
  let json: ApiResponse<T> | null = null;
  try {
    json = (await res.json()) as ApiResponse<T>;
  } catch {
    if (res.status === 401) {
      throw new ApiError({
        code: "UNAUTHORIZED",
        message: "Session expired",
      });
    }
    throw new ApiError({
      code: "INVALID_JSON",
      message: `Invalid response from ${url}`,
    });
  }

  if (!json.success || json.error) {
    throw new ApiError(
      json.error ?? {
        code: res.status === 401 ? "UNAUTHORIZED" : "UNKNOWN_ERROR",
        message: res.statusText || "Request failed",
      },
    );
  }

  return json.data as T;
}
