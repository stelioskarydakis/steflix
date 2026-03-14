import { NextResponse, type NextRequest } from "next/server";
import { getMovieById } from "@/lib/content-api";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(_: NextRequest, context: RouteContext) {
  const { id: idParam } = await context.params;
  const id = Number.parseInt(idParam, 10);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: "Invalid movie id" }, { status: 400 });
  }

  const movie = await getMovieById(id);

  if (!movie) {
    return NextResponse.json({ error: "Movie not found" }, { status: 404 });
  }

  return NextResponse.json({ movie });
}

