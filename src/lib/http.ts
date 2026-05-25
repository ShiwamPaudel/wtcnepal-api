import { NextResponse } from "next/server";

export function json(data: unknown, init?: ResponseInit) {
  return NextResponse.json(data, {
    ...init,
    headers: {
      "Cache-Control": "no-store",
      ...(init?.headers || {})
    }
  });
}

export function strapiError(message: string, status = 400) {
  return json(
    {
      data: null,
      error: {
        status,
        name: status === 404 ? "NotFoundError" : "ApplicationError",
        message
      }
    },
    { status }
  );
}

export function getPagination(url: URL) {
  const start = Number(url.searchParams.get("pagination[start]") || "0");
  const limit = Number(url.searchParams.get("pagination[limit]") || "100");

  return {
    start: Number.isFinite(start) && start >= 0 ? start : 0,
    limit: Number.isFinite(limit) && limit > 0 ? Math.min(limit, 100) : 100
  };
}

export function wantsRankDesc(url: URL) {
  return (url.searchParams.get("sort") || "").toLowerCase() === "rank:desc";
}
