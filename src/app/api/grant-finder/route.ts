import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAnthropicClient } from "@/lib/anthropic";
import { addContactToLoops } from "@/lib/loops";
import {
  GrantIntakeSchema,
  GrantFinderOutputSchema,
  getQualifyingGrants,
  buildGrantFinderPrompt,
} from "@/lib/grant-finder-prompt";

export const maxDuration = 60;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = z
    .object({ intake: GrantIntakeSchema, email: z.string().email().optional() })
    .safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Some answers look incomplete. Please go back and review." },
      { status: 400 }
    );
  }

  const { intake, email } = parsed.data;
  if (email) {
    addContactToLoops(email, "grant-finder completion").catch(() => {});
  }
  const qualifyingGrants = getQualifyingGrants(intake);

  if (qualifyingGrants.length === 0) {
    return NextResponse.json({ ok: true, grants: [], results: [] });
  }

  const anthropic = getAnthropicClient();
  if (!anthropic) {
    return NextResponse.json(
      { error: "The grant finder is temporarily unavailable. Please try again in a few minutes." },
      { status: 503 }
    );
  }

  try {
    const response = await anthropic.messages.parse({
      model: "claude-sonnet-4-6",
      max_tokens: 4000,
      system: [
        {
          type: "text",
          text: buildGrantFinderPrompt(intake, qualifyingGrants),
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [
        {
          role: "user",
          content: "Generate the personal statements and cover letter openers for all qualifying grants.",
        },
      ],
      output_config: {
        format: zodOutputFormat(GrantFinderOutputSchema),
      },
    });

    if (!response.parsed_output) {
      return NextResponse.json(
        { error: "The grant finder had trouble generating your templates. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      grants: qualifyingGrants.map((g) => ({
        id: g.id,
        name: g.name,
        award: g.award,
        deadlines: g.deadlines,
        applyUrl: g.applyUrl,
        faithRequired: g.faithRequired,
        lgbtqEligible: g.lgbtqEligible,
        notes: g.notes,
        documents: g.documents,
      })),
      results: response.parsed_output.qualifyingGrants,
    });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { error: "We're getting more requests than usual. Please try again in a couple of minutes." },
        { status: 429 }
      );
    }
    if (err instanceof Anthropic.APIError) {
      console.error("Anthropic API error", err.status, err.message);
      return NextResponse.json(
        { error: "Something went wrong on our end. Please try again." },
        { status: 502 }
      );
    }
    console.error("Grant finder unexpected error", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
