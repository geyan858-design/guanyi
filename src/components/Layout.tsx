import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { NAV_ITEMS } from '../constants';
import { cn } from '../lib/utils';

export const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-background/90 backdrop-blur-xl border-t border-outline-variant/15 shadow-[0_-4px_24px_rgba(19,52,28,0.06)] rounded-t-3xl">
      {NAV_ITEMS.map((item) => {
        const Icon = (Icons as any)[item.icon];
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center px-3 py-1 transition-all duration-300 ease-out",
                isActive 
                  ? "text-primary bg-primary/10 rounded-xl scale-105" 
                  : "text-outline opacity-60 hover:bg-primary/5 rounded-xl"
              )
            }
          >
            <Icon size={24} />
            <span className="font-serif text-[10px] leading-relaxed mt-1">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export const TopBar: React.FC<{
  title?: string;
  showSearch?: boolean;
  searchHref?: string;
  showSettings?: boolean;
  settingsHref?: string;
}> = ({
  title = '观颐',
  showSearch = true,
  searchHref = '/search',
  showSettings = false,
  settingsHref = '/profile/settings',
}) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/15 shadow-sm shadow-on-primary-container/5 h-16 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <Icons.Menu className="text-primary cursor-pointer hover:opacity-70 transition-opacity" size={24} />
        <h1 className="font-serif text-xl font-bold tracking-tight text-on-surface">
          <span className="italic text-primary">{title}</span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        {showSearch && (
          <Link to={searchHref} aria-label="搜索">
            <Icons.Search className="text-primary cursor-pointer hover:opacity-70 transition-opacity" size={24} />
          </Link>
        )}
        {showSettings && (
          <Link to={settingsHref} aria-label="系统设置">
            <Icons.Settings className="text-primary cursor-pointer hover:opacity-70 transition-opacity" size={24} />
          </Link>
        )}
        {!showSettings && !showSearch && <div className="w-6" />}
      </div>
    </header>
  );
};
