import Anthropic from "@anthropic-ai/sdk";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { FREE_LIMIT, MAX_IDEA_LENGTH } from "@/lib/config";
import { releaseIp, reserveIp } from "@/lib/free-limit";
import { generateHooks } from "@/lib/generate-hooks";
import { STYLES, TOPICS } from "@/lib/topics";
import type { HooksError, HooksResponse } from "@/lib/types";

export const maxDuration = 60;

const COOKIE = "free_uses";

const Body = z.object({
  idea: z.string().trim().min(3).max(MAX_IDEA_LENGTH),
  topic: z.enum(TOPICS.map((t) => t.id)),
  style: z.enum(STYLES.map((s) => s.id)),
});

const fail = (status: number, error: HooksError["error"], message: string) =>
  NextResponse.json<HooksError>({ error, message }, { status });

export async function POST(request: NextRequest) {
  const body = Body.safeParse(await request.json().catch(() => null));
  if (!body.success) return fail(400, "invalid", "Write a little more about your video idea first.");

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("ANTHROPIC_API_KEY is not set. Run `npm run setup`, then restart.");
    return fail(
      503,
      "setup",
      process.env.NODE_ENV === "development"
        ? "Setup needed: run “npm run setup” to add your Anthropic API key, then restart the app."
        : "The generator is offline right now. Please try again later.",
    );
  }

  const used = Math.max(0, Number(request.cookies.get(COOKIE)?.value) || 0);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (used >= FREE_LIMIT || !reserveIp(ip)) return fail(429, "limit", "You've used your free generations.");

  try {
    const hooks = await generateHooks(body.data);
    const response = NextResponse.json<HooksResponse>({ hooks, remaining: FREE_LIMIT - used - 1 });
    response.cookies.set(COOKIE, String(used + 1), {
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      maxAge: 60 * 60 * 24 * 365,
    });
    return response;
  } catch (error) {
    releaseIp(ip);
    console.error("[hooks]", error);
    if (error instanceof Anthropic.AuthenticationError && process.env.NODE_ENV === "development") {
      return fail(502, "setup", "Anthropic rejected the API key. Run “npm run setup” again and restart the app.");
    }
    if (error instanceof Anthropic.RateLimitError) {
      return fail(503, "failed", "We're getting a lot of requests. Try again in a minute.");
    }
    return fail(502, "failed", "That didn't go through. Your free try wasn't used, so please try again.");
  }
}
