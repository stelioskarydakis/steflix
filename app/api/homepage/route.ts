import { NextResponse } from "next/server";
import { getHomepageContent } from "@/lib/content-api";

export async function GET() {
  const content = await getHomepageContent();
  return NextResponse.json(content);
}

