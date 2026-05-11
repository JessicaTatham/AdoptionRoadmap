const LOOPS_URL = "https://app.loops.so/api/v1/contacts/create";

export type LoopsResult =
  | { ok: true; alreadySubscribed?: boolean }
  | { ok: false; status: number; error: string };

export async function addContactToLoops(
  email: string,
  source: string,
): Promise<LoopsResult> {
  const apiKey = process.env.LOOPS_API_KEY;
  if (!apiKey) {
    console.error("LOOPS_API_KEY not set");
    return { ok: false, status: 503, error: "not_configured" };
  }

  const res = await fetch(LOOPS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, source, subscribed: true }),
  });

  if (res.ok) return { ok: true };
  if (res.status === 409) return { ok: true, alreadySubscribed: true };

  const errorText = await res.text().catch(() => "");
  console.error("Loops error", res.status, errorText);
  return { ok: false, status: res.status, error: errorText };
}
