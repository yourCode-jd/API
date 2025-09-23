import { NextResponse } from "next/server";
import landingData from "@/data/landing.json"; // import JSON from src/data

export async function GET() {
  return NextResponse.json(landingData);
}
