// app/api/subscribers/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();
  if (!email || typeof email !== "string") {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  try {
    // Post to Strapi (adjust URL/TOKEN)
    const res = await fetch(`${process.env.STRAPI_URL}/api/subscribers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.STRAPI_TOKEN}`,
      },
      body: JSON.stringify({ data: { email } }),
    });

    if (res.status === 409) {
      return NextResponse.json({ error: "Duplicate" }, { status: 409 });
    }
    if (!res.ok) {
      const t = await res.text();
      return NextResponse.json({ error: t || "Strapi error" }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Network error" }, { status: 502 });
  }
}
