import { supabase } from "./supabaseClient";

export interface ClassifyResult {
  is_flagged: boolean;
  category: string;
  reason: string;
  confidence: number;
}

export async function classifyPost(title: string, body: string): Promise<ClassifyResult> {
  if (!supabase) throw new Error("Supabase 환경변수가 설정되지 않았습니다 (.env.local 확인).");
  const { data, error } = await supabase.functions.invoke<ClassifyResult>("classify-post", {
    body: { title, body },
  });
  if (error) throw error;
  if (!data) throw new Error("classify-post 응답이 비어있습니다.");
  return data;
}

export async function getAiAnswer(title: string, body: string): Promise<string> {
  if (!supabase) throw new Error("Supabase 환경변수가 설정되지 않았습니다 (.env.local 확인).");
  const { data, error } = await supabase.functions.invoke<{ answer: string }>("ai-answer", {
    body: { title, body },
  });
  if (error) throw error;
  return data?.answer ?? "";
}
