import { NextResponse } from "next/server"

let memoryVisits = 222

export async function GET() {
  return NextResponse.json({ visits: memoryVisits })
}

export async function POST() {
  memoryVisits += 1
  return NextResponse.json({ visits: memoryVisits })
}
