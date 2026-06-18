import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { DataStatusBanner } from '../components/DataStatusBanner';
import { fetchMessagesFromCloud, getLocalMessages, type MessageItem } from '../data/messagesLoad';

const Messages: React.FC = () => {
  const [messages, setMessages] = useState<MessageItem[]>(() => getLocalMessages());
  const [tab, setTab] = useState<'全部' | MessageItem['type']>('全部');
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [usedFallback, setUsedFallback] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchMessagesFromCloud()
      .then((res) => {
        if (res.items.length) setMessages(res.items);
        setFetchError(res.fetchError);
        setUsedFallback(res.usedFallback);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (tab === '全部') return messages;
    return messages.filter((item) => item.type === tab);
  }, [messages, tab]);

  const getIcon = (type: MessageItem['type']) => {
    if (type === '养生提醒') return <Icons.Clock className="text-primary" size={20} />;
    if (type === '社区互动') return <Icons.Heart className="text-tertiary" size={20} />;
    return <Icons.Sprout className="text-on-secondary-container" size={20} />;
  };

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-md mx-auto min-h-screen">
      <div className="relative mb-10">
        <span className="absolute -top-6 -left-4 text-8xl font-black opacity-[0.03] pointer-events-none select-none text-primary font-serif">
          消息
        </span>
        <h2 className="text-3xl font-bold text-on-surface tracking-tight z-10 relative mb-2 font-serif">消息中心</h2>
        <p className="text-outline font-serif text-sm">静候佳音，时节守正</p>
      </div>

      {!loading && fetchError && (
        <DataStatusBanner fetchError={fetchError} usedFallback={usedFallback} className="mb-6" />
      )}

      <div className="flex gap-2 overflow-x-auto pb-6 no-scrollbar mb-4">
        {(['全部', '养生提醒', '系统通知', '社区互动'] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              tab === item
                ? 'bg-primary text-white shadow-sm'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {loading && <p className="text-sm text-outline">正在同步消息…</p>}
        {!loading && filtered.length === 0 && <p className="text-sm text-outline">当前分类暂无消息。</p>}
        {filtered.map((item, index) => {
          const card = (
            <motion.div
              initial={false}
              className="group relative bg-surface-container-low p-6 rounded-xl transition-all duration-300 hover:shadow-[0_8px_30px_rgb(19,52,28,0.04)] border border-transparent hover:border-outline-variant/20"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    {getIcon(item.type)}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-on-surface font-serif">{item.title}</h3>
                    <span className="text-xs text-outline font-sans tracking-widest">{item.time}</span>
                  </div>
                </div>
                {item.linkPath && (
                  <Icons.ArrowRight className="text-outline group-hover:text-primary transition-colors shrink-0" size={18} />
                )}
              </div>
              <p className="text-on-surface-variant leading-relaxed pl-[3.25rem] font-serif">{item.content}</p>
            </motion.div>
          );

          return item.linkPath ? (
            <Link key={item.id} to={item.linkPath} className="block">
              {card}
            </Link>
          ) : (
            <div key={item.id}>{card}</div>
          );
        })}
      </div>
    </main>
  );
};

export default Messages;
