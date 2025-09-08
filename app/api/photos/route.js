import { NextResponse } from "next/server";
import { getAllPhotos } from "@/lib/Data";

export async function GET() {
  const data = getAllPhotos();
  return NextResponse.json(data);
}
