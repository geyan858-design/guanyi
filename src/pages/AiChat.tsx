import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { hasSupabaseConfig } from '../lib/supabaseClient';
import {
  AI_SUGGESTED_QUESTIONS,
  clearAiChatHistory,
  readAiChatHistory,
  writeAiChatHistory,
} from '../data/aiChatStorage';
import { createAiMessage, sendAiChat, type AiChatMessage } from '../lib/kimiChat';

const AiChat: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get('q')?.trim() ?? '';
  const [messages, setMessages] = useState<AiChatMessage[]>(() => readAiChatHistory());
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const autoAsked = useRef(false);
  const loadingRef = useRef(false);

  const ask = useCallback(async (text: string) => {
    const q = text.trim();
    if (!q || loadingRef.current) return;

    setError(null);
    setInput('');

    let snapshot: AiChatMessage[] = [];
    setMessages((prev) => {
      const userMsg = createAiMessage('user', q);
      snapshot = [...prev, userMsg];
      return snapshot;
    });

    loadingRef.current = true;
    setLoading(true);
    const { reply, error: err } = await sendAiChat(snapshot);
    loadingRef.current = false;
    setLoading(false);

    if (err || !reply) {
      setError(err ?? '未收到回复');
      return;
    }

    setMessages((prev) => [...prev, createAiMessage('assistant', reply)]);
  }, []);

  useEffect(() => {
    writeAiChatHistory(messages);
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    if (!initialQ || autoAsked.current) return;
    autoAsked.current = true;
    void ask(initialQ);
  }, [initialQ, ask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void ask(input);
  };

  return (
    <main className="pt-20 pb-36 max-w-screen-md mx-auto min-h-screen flex flex-col px-4">
      <div className="flex items-center justify-between gap-3 py-4 border-b border-outline-variant/15">
        <div>
          <Link to="/search" className="inline-flex items-center gap-1 text-xs text-outline font-serif hover:text-primary mb-1">
            <Icons.ChevronLeft size={14} /> 返回搜索
          </Link>
          <h1 className="text-xl font-serif font-bold text-on-surface flex items-center gap-2">
            <Icons.Sparkles className="text-primary" size={22} />
            AI 养生顾问
          </h1>
          <p className="text-[11px] text-outline font-serif mt-0.5">由 Kimi 提供支持 · 仅供参考，不替代医疗诊断</p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearAiChatHistory();
              setMessages([]);
              setError(null);
            }}
            className="text-xs text-outline hover:text-error font-serif shrink-0"
          >
            清空对话
          </button>
        )}
      </div>

      {!hasSupabaseConfig && (
        <div className="mt-4 p-4 rounded-xl bg-error/5 border border-error/20 text-sm text-error font-serif">
          请先配置 Supabase 环境变量，并在 Supabase 部署 <code className="text-xs">kimi-chat</code> Edge Function 及 KIMI_API_KEY。
        </div>
      )}

      <div className="flex-1 overflow-y-auto py-6 space-y-4 min-h-0">
        {messages.length === 0 && !loading && (
          <section className="space-y-6 py-8">
            <div className="text-center space-y-2 opacity-80">
              <Icons.Bot className="mx-auto text-primary" size={40} />
              <p className="font-serif text-on-surface-variant">问我节气养生、食疗、方剂与起居调理</p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {AI_SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void ask(q)}
                  className="px-3 py-2 rounded-full text-xs font-serif bg-surface-container-low border border-outline-variant/20 hover:border-primary/30 hover:text-primary transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </section>
        )}

        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn('flex', m.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            <div
              className={cn(
                'max-w-[88%] rounded-2xl px-4 py-3 text-sm font-serif leading-relaxed whitespace-pre-wrap',
                m.role === 'user'
                  ? 'bg-primary text-white rounded-br-md'
                  : 'bg-surface-container-low text-on-surface border border-outline-variant/15 rounded-bl-md'
              )}
            >
              {m.content}
            </div>
          </motion.div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-surface-container-low border border-outline-variant/15 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-2 text-sm text-outline font-serif">
              <Icons.Loader2 size={16} className="animate-spin text-primary" />
              正在思考…
            </div>
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-error/5 border border-error/20 text-sm text-error font-serif">{error}</div>
        )}

        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="fixed bottom-[5.5rem] left-0 right-0 z-40 px-4 max-w-screen-md mx-auto"
      >
        <div className="flex gap-2 items-end bg-background/95 backdrop-blur border border-outline-variant/25 rounded-2xl p-2 shadow-lg">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void ask(input);
              }
            }}
            rows={1}
            placeholder="输入养生相关问题…"
            disabled={loading}
            className="flex-1 resize-none max-h-28 px-3 py-2 bg-transparent border-none focus:ring-0 text-sm font-serif text-on-surface placeholder:text-outline/60"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="shrink-0 w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center disabled:opacity-40 hover:opacity-90 transition-opacity"
            aria-label="发送"
          >
            <Icons.Send size={18} />
          </button>
        </div>
      </form>
    </main>
  );
};

export default AiChat;
