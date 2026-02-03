
import React, { useState, useMemo } from 'react';
import { sitesData } from './data';
import Header from './components/Hero';
import SiteCard from './components/SiteCard';
import CategoryBar from './components/CategoryBar';
import BackgroundEffects from './components/BackgroundEffects';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKind, setSelectedKind] = useState<string | null>(null);

  // Get unique kinds from data
  const uniqueKinds = useMemo(() => {
    const kinds = new Set(sitesData.map(site => site.kind));
    return Array.from(kinds);
  }, []);

  const filteredSites = useMemo(() => {
    let result = sitesData;

    // Filter by Kind
    if (selectedKind) {
      result = result.filter(site => site.kind === selectedKind);
    }

    // Filter by Search
    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(site => 
        site.title.toLowerCase().includes(lowerQuery) || 
        site.slogan.toLowerCase().includes(lowerQuery) ||
        site.kind_name.toLowerCase().includes(lowerQuery)
      );
    }

    return result;
  }, [searchQuery, selectedKind]);

  return (
    <div className="min-h-screen relative text-foreground selection:bg-primary/20">
      <BackgroundEffects />
      
      {/* Simple Header with Search */}
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Category/Episode Filter Bar */}
      <CategoryBar 
        kinds={uniqueKinds} 
        selectedKind={selectedKind} 
        onSelectKind={setSelectedKind} 
      />

      <main className="max-w-[1600px] mx-auto px-6 pb-24 min-h-[50vh]">
        {filteredSites.length > 0 ? (
          <section>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-x-5 gap-y-10">
              {filteredSites.map((site) => (
                <SiteCard key={`${site.kind}-${site.id}`} site={site} />
              ))}
            </div>
          </section>
        ) : (
          <div className="flex flex-col items-center justify-center py-32 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="w-20 h-20 bg-muted/50 rounded-2xl flex items-center justify-center mb-6 border border-border/50">
              <svg className="w-10 h-10 text-muted-foreground/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-foreground font-sans">未找到相关网站</h3>
            <p className="text-sm text-muted-foreground/60 mt-2 font-serif italic">尝试换一个关键词或者选择其他期数</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedKind(null); }}
              className="mt-8 text-xs font-bold uppercase tracking-widest text-primary hover:opacity-80 transition-opacity underline underline-offset-8"
            >
              Reset Filters
            </button>
          </div>
        )}
      </main>

      <footer className="py-24 text-center border-t border-border/10">
        <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 opacity-40">
          <p className="text-sm font-bold tracking-tight">
            LKs 网站推荐合集 · {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-6">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em]">
              Minimal UI / Intentional Motion
            </p>
            <p className="text-[10px] font-mono uppercase tracking-[0.2em]">
              Vercel Inspired Design
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
