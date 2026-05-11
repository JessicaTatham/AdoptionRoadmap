import { NextResponse } from "next/server";
import { addContactToLoops } from "@/lib/loops";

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

  const result = await addContactToLoops(email, "adoptionroadmap.com newsletter");

  if (result.ok) {
    return NextResponse.json({
      ok: true,
      message:
        "You're on the list. We'll write when something is worth your time.",
    });
  }

  if (result.status === 503) {
    return NextResponse.json(
      { error: "Signups are temporarily unavailable. Try again later." },
      { status: 503 }
    );
  }

  return NextResponse.json(
    { error: "We couldn't add you to the list. Try again in a moment." },
    { status: 502 }
  );
}
