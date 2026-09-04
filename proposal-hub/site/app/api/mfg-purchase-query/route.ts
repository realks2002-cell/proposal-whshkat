import Anthropic, { APIError, RateLimitError } from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { systemPrompt } from "@/lib/demo-mfg/ai-context";
import { chartIds } from "@/lib/demo-mfg/ai";

const MAX_INPUT = 300;

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY가 설정되지 않았습니다." },
      { status: 500 }
    );
  }

  let question = "";
  try {
    const body = await req.json();
    question = typeof body?.question === "string" ? body.question.trim() : "";
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  if (!question) {
    return NextResponse.json({ error: "질문이 비어 있습니다." }, { status: 400 });
  }
  question = question.slice(0, MAX_INPUT);

  try {
    const client = new Anthropic({ apiKey });
    const message = await client.messages.create({
      model: "claude-sonnet-5",
      max_tokens: 300,
      system: [
        {
          type: "text",
          text: systemPrompt,
          cache_control: { type: "ephemeral" },
        },
      ],
      messages: [{ role: "user", content: question }],
    });

    if (message.stop_reason === "refusal") {
      return NextResponse.json(
        { error: "해당 질문에는 답변할 수 없습니다." },
        { status: 200 }
      );
    }

    const raw = message.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n")
      .trim();

    const match = raw.match(/\[chart:\s*([a-z-]+)\s*\]/i);
    const chartId = match && chartIds.includes(match[1]) ? match[1] : null;
    const text = raw.replace(/\[chart:[^\]]*\]/gi, "").trim();

    const [head, ...rest] = text.split(/\n{2,}/);
    return NextResponse.json({
      short: head?.trim() ?? "",
      body: rest.join("\n\n").trim(),
      chartId,
      truncated: message.stop_reason === "max_tokens",
    });
  } catch (e) {
    if (e instanceof RateLimitError) {
      return NextResponse.json(
        { error: "요청이 많아 잠시 후 다시 시도해 주세요." },
        { status: 429 }
      );
    }
    const status = e instanceof APIError && e.status ? e.status : 502;
    return NextResponse.json(
      { error: "AI 응답을 가져오지 못했습니다." },
      { status: status >= 400 && status < 600 ? status : 502 }
    );
  }
}
