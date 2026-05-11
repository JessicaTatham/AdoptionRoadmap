import { NextResponse } from "next/server";

const LOOPS_URL = "https://app.loops.so/api/v1/contacts/create";

export async function POST(req: Request) {
  let body: { email?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email." },
      { status: 400 }
    );
  }

  const apiKey = process.env.LOOPS_API_KEY;
  if (!apiKey) {
    console.error("LOOPS_API_KEY not set");
    return NextResponse.json(
      { error: "Signups are temporarily unavailable. Try again later." },
      { status: 503 }
    );
  }

  const loopsRes = await fetch(LOOPS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      source: "adoptionroadmap.com newsletter",
      subscribed: true,
    }),
  });

  if (loopsRes.ok || loopsRes.status === 409) {
    return NextResponse.json({
      ok: true,
      message:
        "You're on the list. We'll write when something is worth your time.",
    });
  }

  const errorText = await loopsRes.text().catch(() => "");
  console.error("Loops error", loopsRes.status, errorText);
  return NextResponse.json(
    { error: "We couldn't add you to the list. Try again in a moment." },
    { status: 502 }
  );
}
