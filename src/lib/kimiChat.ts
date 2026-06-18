import { FunctionsFetchError, FunctionsHttpError, FunctionsRelayError } from '@supabase/functions-js';
import { supabase, hasSupabaseConfig } from './supabaseClient';

export type AiChatRole = 'user' | 'assistant';

export type AiChatMessage = {
  id: string;
  role: AiChatRole;
  content: string;
  createdAt: string;
};

export type SendAiChatResult = {
  reply: string | null;
  error: string | null;
};

function translateUpstreamError(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes('insufficient balance') || lower.includes('is suspended')) {
    return 'Kimi 账户余额不足或已暂停，请登录 Moonshot 开放平台充值后再试。';
  }
  if (lower.includes('invalid authentication') || lower.includes('invalid api key')) {
    return 'Kimi API Key 无效，请检查 .env 中的 KIMI_API_KEY 并重新运行 npm run deploy:kimi-chat。';
  }
  if (lower.includes('rate limit')) {
    return 'Kimi 请求过于频繁，请稍后再试。';
  }
  if (lower.includes('服务端未配置 kimi_api_key')) {
    return raw;
  }
  return raw;
}

async function parseInvokeError(error: unknown): Promise<string> {
  if (error instanceof FunctionsHttpError) {
    try {
      const body = (await error.context.json()) as { error?: string };
      if (body?.error) return translateUpstreamError(body.error);
    } catch {
      // ignore parse failure
    }
    return 'AI 服务返回错误，请稍后重试';
  }
  if (error instanceof FunctionsRelayError) {
    return `Supabase 中继错误：${error.message}`;
  }
  if (error instanceof FunctionsFetchError) {
    return '无法连接 AI 服务，请确认 Edge Function 已部署且网络正常';
  }
  if (error && typeof error === 'object' && 'message' in error) {
    return String((error as { message: string }).message);
  }
  return '请求失败，请稍后重试';
}

export async function sendAiChat(messages: AiChatMessage[]): Promise<SendAiChatResult> {
  if (!hasSupabaseConfig || !supabase) {
    return {
      reply: null,
      error: '未配置 Supabase：请在 .env 中设置 VITE_SUPABASE_URL 与 VITE_SUPABASE_ANON_KEY',
    };
  }

  const payload = messages
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .map((m) => ({ role: m.role, content: m.content }));

  if (!payload.length || payload[payload.length - 1].role !== 'user') {
    return { reply: null, error: '请先输入问题' };
  }

  const { data, error } = await supabase.functions.invoke<{ reply?: string; error?: string }>(
    'kimi-chat',
    { body: { messages: payload } }
  );

  if (error) {
    return { reply: null, error: await parseInvokeError(error) };
  }

  if (data?.error) {
    return { reply: null, error: translateUpstreamError(data.error) };
  }

  if (!data?.reply?.trim()) {
    return { reply: null, error: 'AI 未返回内容' };
  }

  return { reply: data.reply.trim(), error: null };
}

export function createAiMessage(role: AiChatRole, content: string): AiChatMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    content,
    createdAt: new Date().toISOString(),
  };
}
