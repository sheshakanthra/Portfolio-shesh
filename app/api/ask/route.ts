import { NextRequest } from "next/server";
import { knowledgeBase, scriptedFallback } from "@/data/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODEL = "llama-3.3-70b-versatile";

/** Stream a plain string token-by-token as a ReadableStream (for fallback). */
function streamString(text: string, mode: "scripted" | "groq" = "scripted") {
  const encoder = new TextEncoder();
  // chunk on words so it reads like real token streaming
  const tokens = text.match(/\S+\s*/g) ?? [text];
  let i = 0;
  return new ReadableStream({
    start(controller) {
      // small lead delay so the "thinking…" pulse is visible
      const tick = () => {
        if (i >= tokens.length) {
          controller.close();
          return;
        }
        controller.enqueue(encoder.encode(tokens[i]));
        i++;
        setTimeout(tick, mode === "scripted" ? 28 : 0);
      };
      setTimeout(tick, 260);
    },
  });
}

export async function POST(req: NextRequest) {
  let question = "";
  try {
    const body = await req.json();
    question = typeof body?.question === "string" ? body.question.slice(0, 500) : "";
  } catch {
    question = "";
  }

  if (!question.trim()) {
    return new Response(streamString(scriptedFallback.default), {
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Agent-Mode": "scripted" },
    });
  }

  const apiKey = process.env.GROQ_API_KEY;

  // ── Graceful fallback: no key → scripted mode, fully functional ──────────
  if (!apiKey) {
    return new Response(streamString(scriptedFallback.match(question)), {
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Agent-Mode": "scripted" },
    });
  }

  // ── Live mode: Groq streaming ────────────────────────────────────────────
  try {
    const { default: Groq } = await import("groq-sdk");
    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model: MODEL,
      temperature: 0.5,
      max_tokens: 320,
      stream: true,
      messages: [
        { role: "system", content: knowledgeBase },
        { role: "user", content: question },
      ],
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const delta = chunk.choices[0]?.delta?.content ?? "";
            if (delta) controller.enqueue(encoder.encode(delta));
          }
        } catch {
          // mid-stream failure → finish gracefully with scripted answer
          controller.enqueue(encoder.encode(scriptedFallback.match(question)));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Agent-Mode": "groq" },
    });
  } catch {
    // SDK/network error → scripted fallback so the UI never breaks
    return new Response(streamString(scriptedFallback.match(question)), {
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Agent-Mode": "scripted" },
    });
  }
}
