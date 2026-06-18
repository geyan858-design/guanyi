import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { cn } from '../lib/utils';
import { addSearchHistory } from '../data/globalSearch';

type Props = {
  defaultQuery?: string;
  autoFocus?: boolean;
  variant?: 'pill' | 'bar';
  placeholder?: string;
  showMic?: boolean;
  className?: string;
};

export const GlobalSearchBar: React.FC<Props> = ({
  defaultQuery = '',
  autoFocus = false,
  variant = 'pill',
  placeholder = '搜索本草、方剂、食谱、节气…',
  showMic = false,
  className,
}) => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = React.useState(defaultQuery);

  useEffect(() => {
    setQuery(defaultQuery);
  }, [defaultQuery]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const submit = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    addSearchHistory(q);
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  const shellClass =
    variant === 'pill'
      ? 'flex items-center bg-surface-container-low border border-outline-variant/30 rounded-full px-5 py-3 focus-within:ring-2 focus-within:ring-primary/20'
      : 'relative group';

  return (
    <form
      className={cn(shellClass, className)}
      onSubmit={(e) => {
        e.preventDefault();
        submit(query);
      }}
    >
      {variant === 'pill' ? (
        <>
          <Icons.Search className="text-outline mr-3 shrink-0" size={20} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder:text-outline/60 font-serif"
            placeholder={placeholder}
            type="search"
            enterKeyHint="search"
          />
          {showMic && (
            <button
              type="button"
              className="text-primary hover:text-primary-container transition-colors ml-2"
              aria-label="语音搜索（即将上线）"
            >
              <Icons.Mic size={20} />
            </button>
          )}
        </>
      ) : (
        <>
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Icons.Search className="text-outline" size={20} />
          </div>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-surface-container-lowest border-0 border-b border-outline/30 focus:border-primary focus:ring-0 py-4 pl-12 pr-12 font-serif italic text-on-surface placeholder:text-outline/60 transition-all rounded-t-lg"
            placeholder={placeholder}
            type="search"
            enterKeyHint="search"
          />
          {showMic && (
            <button
              type="button"
              className="absolute inset-y-0 right-4 flex items-center text-outline hover:text-primary transition-colors"
              aria-label="语音搜索（即将上线）"
            >
              <Icons.Mic size={20} />
            </button>
          )}
        </>
      )}
    </form>
  );
};
