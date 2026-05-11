import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAnthropicClient } from "@/lib/anthropic";
import { addContactToLoops } from "@/lib/loops";
import {
  IntakeSchema,
  PATHWAY_FINDER_SYSTEM_PROMPT,
  ReportSchema,
} from "@/lib/pathway-finder-prompt";

export const maxDuration = 60;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = z.object({
    intake: IntakeSchema,
    email: z.string().email(),
    subscribeToNewsletter: z.boolean().optional(),
  }).safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Some answers look incomplete. Please go back and review." },
      { status: 400 }
    );
  }

  const { intake, email, subscribeToNewsletter } = parsed.data;

  const anthropic = getAnthropicClient();
  if (!anthropic) {
    return NextResponse.json(
      {
        error:
          "The finder is temporarily unavailable. Please try again in a few minutes.",
      },
      { status: 503 }
    );
  }

  if (subscribeToNewsletter) {
    addContactToLoops(email, "pathway-finder completion").catch(() => {});
  }

  try {
    const response = await anthropic.messages.parse({
      model: "claude-sonnet-4-6",
      max_tokens: 8000,
      thinking: { type: "adaptive" },
      system: [
        {
          type: "text",
          text: PATHWAY_FINDER_SYSTEM_PROMPT,
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [
        {
          role: "user",
          content: `Generate a Pathway Finder report for this user.

User intake (JSON):
${JSON.stringify(intake, null, 2)}

Rank all three adoption paths 1 to 3 by fit for this user. For each path, explain why it ranks where it does and what the user should know. Produce the structured report following the schema.`,
        },
      ],
      output_config: {
        format: zodOutputFormat(ReportSchema),
      },
    });

    if (!response.parsed_output) {
      console.error("Pathway finder returned unparsable output", {
        stop_reason: response.stop_reason,
      });
      return NextResponse.json(
        {
          error:
            "The finder had trouble generating your report. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      report: response.parsed_output,
    });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        {
          error:
            "We're getting more reports than usual. Please try again in a couple of minutes.",
        },
        { status: 429 }
      );
    }
    if (err instanceof Anthropic.APIError) {
      console.error("Anthropic API error", err.status, err.message);
      return NextResponse.json(
        {
          error: "Something went wrong on our end. Please try again.",
        },
        { status: 502 }
      );
    }
    console.error("Pathway finder unexpected error", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
