import Anthropic from "npm:@anthropic-ai/sdk@0.71.0";
import { corsHeaders } from "../_shared/cors.ts";

const client = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") });

const RISK_CATEGORIES = ["안전", "사기의심", "욕설/혐오", "개인정보노출", "불법거래", "기타위험"] as const;

const CLASSIFY_SCHEMA = {
  type: "object",
  properties: {
    is_flagged: { type: "boolean" },
    category: { type: "string", enum: RISK_CATEGORIES },
    reason: { type: "string" },
    confidence: { type: "number" },
  },
  required: ["is_flagged", "category", "reason", "confidence"],
  additionalProperties: false,
} as const;

const SYSTEM_PROMPT = `당신은 동네 커뮤니티 앱의 게시글 위험도를 판별하는 분류기입니다.
사기, 욕설/혐오 표현, 개인정보 노출(전화번호·계좌번호·주소 등), 불법 거래(불법 대출, 무자격 중개 등) 여부를 확인하세요.
애매하면 is_flagged를 false로 두고 category는 "안전"으로 응답하세요. 과도한 검열은 하지 마세요.`;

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
      model: "claude-haiku-4-5",
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      output_config: { format: { type: "json_schema", schema: CLASSIFY_SCHEMA } },
      messages: [
        { role: "user", content: `제목: ${title}\n\n본문: ${body}` },
      ],
    });

    const textBlock = response.content.find((b) => b.type === "text");
    const result = JSON.parse(textBlock?.text ?? "{}");

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("classify-post error:", error);
    return new Response(JSON.stringify({ error: "classification failed" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
