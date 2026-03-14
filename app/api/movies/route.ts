import { NextRequest, NextResponse } from "next/server";
import { getFilteredMovies } from "@/lib/movies-api";

function parseQuery(request: NextRequest): Parameters<typeof getFilteredMovies>[0] {
  const { searchParams } = request.nextUrl;
  const search = searchParams.get("search") ?? undefined;
  const year = searchParams.get("year") ?? undefined;
  const categoriesParam = searchParams.get("categories");
  const categories = categoriesParam
    ? categoriesParam.split(",").map((s) => s.trim()).filter(Boolean)
    : undefined;
  const actorParam = searchParams.get("actor");
  const actors = actorParam?.trim()
    ? [actorParam.trim()]
    : undefined;
  const sortBy = (searchParams.get("sortBy") as "year" | "title" | null) ?? undefined;
  const sortOrder = (searchParams.get("sortOrder") as "asc" | "desc" | null) ?? undefined;
  const pageParam = searchParams.get("page");
  const page = pageParam ? Number.parseInt(pageParam, 10) : undefined;
  const pageSizeParam = searchParams.get("pageSize");
  const pageSize = pageSizeParam ? Number.parseInt(pageSizeParam, 10) : undefined;

  return {
    ...(search !== undefined && { search }),
    ...(year !== undefined && { year }),
    ...(categories !== undefined && { categories }),
    ...(actors !== undefined && { actors }),
    ...(sortBy !== undefined && (sortBy === "year" || sortBy === "title") && { sortBy }),
    ...(sortOrder !== undefined && (sortOrder === "asc" || sortOrder === "desc") && { sortOrder }),
    ...(page !== undefined && !Number.isNaN(page) && { page }),
    ...(pageSize !== undefined && !Number.isNaN(pageSize) && { pageSize }),
  };
}

export async function GET(request: NextRequest) {
  const query = parseQuery(request);
  const result = getFilteredMovies(query);
  return NextResponse.json(result);
}
