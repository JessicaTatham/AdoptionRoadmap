import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAnthropicClient } from "@/lib/anthropic";

export const maxDuration = 60;

const RequestSchema = z.object({
  answers: z.object({
    whoYouAre: z.string().min(10),
    yourStory: z.string().min(10),
    specificMoment: z.string().min(10),
    dailyLife: z.string().min(10),
    hopes: z.string().min(10),
    toThemDirectly: z.string().min(5),
  }),
  name: z.string(),
  familyStructure: z.enum(["single", "partnered"]),
});

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please fill in all questions before generating." }, { status: 400 });
  }

  const { answers, name, familyStructure } = parsed.data;

  const anthropic = getAnthropicClient();
  if (!anthropic) {
    return NextResponse.json({ error: "The letter assistant is temporarily unavailable." }, { status: 503 });
  }

  const system = `You are a writing assistant helping ${familyStructure === "single" ? "a single adoptive parent" : "an adoptive couple"} write the Dear Birth Parent letter for their domestic infant adoption profile book.

This letter is the first thing an expectant mother reads when considering a family. It should feel personal, warm, and specific — not generic or templated.

CRITICAL VOICE RULES:
- Write in first person as the applicant${familyStructure === "partnered" ? "s (use 'we' and 'us')" : " (use 'I' and 'me')"}
- Conversational and genuine — not formal, stiff, or flowery
- No platitudes: never write "unconditional love", "meant to be", "our hearts", "we feel called", "beautiful journey", "incredible gift"
- No em dashes
- No AI-sounding parallel structures ("not just X but Y")
- Specific details and real moments — show, don't tell
- Acknowledge the difficulty of her situation with quiet respect, not pity
- Do not pressure her to choose this family
- No mention of infertility unless the applicant specifically raised it
- Start with "Dear Expectant Parent," — never "Dear Birth Mom" (she hasn't made that decision)
- Target 750–900 words
- End warmly but without expectation

STRUCTURE:
1. Opening — who ${familyStructure === "single" ? "I am" : "we are"} in a few sentences (not a resume)
2. A specific story or moment from the answers — this is the heart of the letter
3. What daily life looks like — concrete and visual
4. What ${familyStructure === "single" ? "I" : "we"} will offer a child — specific, not generic
5. Something genuine said directly to her — respect for her courage, acknowledgment of how hard this is
6. A gentle close that leaves her with warmth, not pressure`;

  const userMessage = `Write the Dear Birth Parent letter using these answers:

Who ${familyStructure === "single" ? "I am" : "we are"}: ${answers.whoYouAre}

${familyStructure === "single" ? "My story" : "Our story"}: ${answers.yourStory}

A specific moment that shows who ${familyStructure === "single" ? "I am" : "we are"}: ${answers.specificMoment}

What a typical day looks like: ${answers.dailyLife}

What ${familyStructure === "single" ? "I hope" : "we hope"} for the child: ${answers.hopes}

What ${familyStructure === "single" ? "I" : "we"} want to say directly to the expectant parent: ${answers.toThemDirectly}

${name ? `Name to sign: ${name}` : ""}

Write the complete letter now. Do not add a note or explanation after it.`;

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1500,
      system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: userMessage }],
    });

    const text = response.content
      .filter((b): b is Anthropic.TextBlock => b.type === "text")
      .map((b) => b.text)
      .join("");

    return NextResponse.json({ ok: true, letter: text });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      return NextResponse.json({ error: "Too many requests. Try again in a moment." }, { status: 429 });
    }
    console.error("Letter assistant error", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
