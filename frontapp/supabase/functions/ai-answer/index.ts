import Anthropic from "npm:@anthropic-ai/sdk@0.71.0";
import { corsHeaders } from "../_shared/cors.ts";

const client = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") });

const SYSTEM_PROMPT = `당신은 동네 생활 커뮤니티 앱 "홀로서기"의 AI 즉답 도우미입니다.
사용자의 질문에 실용적이고 구체적으로 답하세요. 확실하지 않은 정보(정확한 법률, 특정 기관의 최신 정책 등)는
"정확한 내용은 관련 기관에 확인해보시는 걸 추천해요" 같은 문장으로 명시하세요.
답변은 3~5문장 정도로 간결하게, 친근한 반말이 아닌 존댓말로 작성하세요.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { title, body } = await req.json();
    if (!title || !body) {
      return new Response(JSON.stringify({ error: "title and body are required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const response = await client.messages.create({
      model: "claude-sonnet-5",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        { role: "user", content: `제목: ${title}\n\n내용: ${body}` },
      ],
    });

    const textBlock = response.content.find((b) => b.type === "text");

    return new Response(JSON.stringify({ answer: textBlock?.text ?? "" }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("ai-answer error:", error);
    return new Response(JSON.stringify({ error: "answer generation failed" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
