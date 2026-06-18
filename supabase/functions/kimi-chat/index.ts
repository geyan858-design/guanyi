import { corsHeaders } from '../_shared/cors.ts';

const MOONSHOT_API = 'https://api.moonshot.cn/v1/chat/completions';
const DEFAULT_MODEL = 'moonshot-v1-8k';

const SYSTEM_PROMPT = `你是「观颐」App 的 AI 养生顾问，擅长中医养生、节气起居、食疗药膳、经络穴位常识与经典方剂科普。

回答要求：
1. 使用简体中文，语气温和、专业但易懂。
2. 结合四季、节气、体质给出可执行建议，适当分点说明。
3. 涉及具体疾病诊断、用药剂量、停药换药时，必须提醒用户咨询执业中医师或医生，不可替代线下诊疗。
4. 不编造文献出处；不确定时明确说明「建议进一步查证或咨询专业人士」。
5. 回答尽量控制在 400 字以内，除非用户要求详细展开。`;

type ChatMessage = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};

type RequestBody = {
  messages?: ChatMessage[];
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });
}

function sanitizeMessages(raw: ChatMessage[] | undefined): ChatMessage[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
    .map((m) => ({
      role: m.role as 'user' | 'assistant',
      content: m.content.trim().slice(0, 4000),
    }))
    .filter((m) => m.content.length > 0)
    .slice(-20);
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Method not allowed' }, 405);
  }

  const apiKey = Deno.env.get('KIMI_API_KEY');
  if (!apiKey) {
    return jsonResponse(
      {
        error:
          '服务端未配置 KIMI_API_KEY。请在 Supabase 项目 Settings → Edge Functions → Secrets 中添加，然后重新部署 kimi-chat 函数。',
      },
      503
    );
  }

  let body: RequestBody;
  try {
    body = (await req.json()) as RequestBody;
  } catch {
    return jsonResponse({ error: '请求体格式无效' }, 400);
  }

  const userMessages = sanitizeMessages(body.messages);
  if (userMessages.length === 0) {
    return jsonResponse({ error: '请提供至少一条用户消息' }, 400);
  }

  const last = userMessages[userMessages.length - 1];
  if (last.role !== 'user') {
    return jsonResponse({ error: '最后一条消息须为用户提问' }, 400);
  }

  const payload = {
    model: Deno.env.get('KIMI_MODEL') ?? DEFAULT_MODEL,
    messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...userMessages],
    temperature: 0.5,
    max_tokens: 1024,
  };

  try {
    const upstream = await fetch(MOONSHOT_API, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await upstream.json();

    if (!upstream.ok) {
      const msg =
        (data as { error?: { message?: string } })?.error?.message ??
        `Moonshot API 错误 (${upstream.status})`;
      return jsonResponse({ error: msg }, upstream.status >= 500 ? 502 : 400);
    }

    const reply =
      (data as { choices?: Array<{ message?: { content?: string } }> })?.choices?.[0]?.message
        ?.content ?? '';

    if (!reply.trim()) {
      return jsonResponse({ error: 'AI 未返回有效内容' }, 502);
    }

    return jsonResponse({ reply: reply.trim() });
  } catch (e) {
    const message = e instanceof Error ? e.message : '网络请求失败';
    return jsonResponse({ error: message }, 502);
  }
});
