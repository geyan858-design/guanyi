import type { AiChatMessage } from '../lib/kimiChat';

const STORAGE_KEY = 'gy:ai-chat';

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function readAiChatHistory(): AiChatMessage[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as AiChatMessage[];
    return Array.isArray(parsed) ? parsed.filter((m) => m.id && m.content && m.role) : [];
  } catch {
    return [];
  }
}

export function writeAiChatHistory(messages: AiChatMessage[]) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
}

export function clearAiChatHistory() {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(STORAGE_KEY);
}

export const AI_SUGGESTED_QUESTIONS = [
  '春季如何养肝护肝？',
  '四君子汤适合什么人？',
  '失眠有哪些中医调理思路？',
  '惊蛰节气饮食要注意什么？',
];
