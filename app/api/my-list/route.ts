import { NextResponse } from "next/server";
import { getFakeMyListContent } from "@/lib/content-api";

export async function GET() {
  const content = await getFakeMyListContent();
  return NextResponse.json(content);
}
