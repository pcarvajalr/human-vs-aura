import { NextRequest, NextResponse } from "next/server"

const N8N_WEBHOOK_URL =
  "https://orlmuller.app.n8n.cloud/webhook-test/trigger-lead"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const res = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })

    const data = await res.text()

    return new NextResponse(data, {
      status: res.status,
      headers: { "Content-Type": "application/json" },
    })
  } catch {
    return NextResponse.json(
      { error: "Error al conectar con n8n" },
      { status: 502 }
    )
  }
}
