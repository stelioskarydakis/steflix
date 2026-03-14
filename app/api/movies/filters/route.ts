import { NextResponse } from "next/server";
import { getMovieFilterOptions } from "@/lib/movies-api";

export async function GET() {
  const options = getMovieFilterOptions();
  return NextResponse.json(options);
}
