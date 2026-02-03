
import React from 'react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, setSearchQuery }) => {
  return (
    <div className="pt-16 pb-16 px-6 relative z-10">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
        <a 
          href="https://space.bilibili.com/125526/"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-col items-start gap-2 transition-all hover:opacity-80 active:scale-[0.99]"
        >
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground font-sans">
            LKs <span className="text-primary group-hover:italic transition-all">网站推荐</span>合集
          </h1>
          <p className="text-[15px] md:text-lg text-muted-foreground font-serif italic">
            B站博主 -LKs- <span className="opacity-70 not-italic font-sans font-medium text-xs tracking-[0.2em] uppercase ml-2">《良心到难以置信的网站推荐》</span>
          </p>
        </a>

        {/* Minimal Search Bar */}
        <div className="relative w-full max-w-sm group">
          <input
            type="text"
            placeholder="搜索关键词..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 px-5 pl-12 bg-card border border-border/50 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary/30 transition-all placeholder:text-muted-foreground/30 shadow-sm"
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 group-focus-within:text-primary transition-colors">
            <svg 
              className="w-5 h-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/30 hover:text-primary transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
