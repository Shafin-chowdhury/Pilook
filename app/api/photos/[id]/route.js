import { NextResponse } from "next/server";
import { getPhotoById } from "@/lib/Data";

export async function GET(_request, { params }) {
  const data = getPhotoById(params.id);
  if (!data) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(data);
}