import { NextResponse } from "next/server"

export const runtime = "nodejs" // ensure Node runtime so local HTTP works

// Server-side proxy to the simple backend to avoid browser CORS/mixed-content issues.
// Configure SIMPLE_BACKEND_URL to point to your simple-backend base (e.g., http://backend:8800 or https://your-host/backend).
const BACKEND_BASE = process.env.SIMPLE_BACKEND_URL || process.env.NEXT_PUBLIC_SIMPLE_BACKEND_URL || ""
const BACKEND_STATUS_URL = BACKEND_BASE
  ? `${BACKEND_BASE.replace(/\/$/, "")}/api/status`
  : ""

export async function GET() {
  if (!BACKEND_STATUS_URL) {
    return NextResponse.json({ error: "SIMPLE_BACKEND_URL env not set" }, { status: 500 })
  }

  try {
    const res = await fetch(BACKEND_STATUS_URL, { cache: "no-store" })
    if (!res.ok) {
      return NextResponse.json({ error: `Backend responded ${res.status}` }, { status: 502 })
    }

    const data = await res.json()
    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to reach simple backend", detail: String(error) }, { status: 502 })
  }
}
