
import React from 'react';

interface CategoryBarProps {
  kinds: string[];
  selectedKind: string | null;
  onSelectKind: (kind: string | null) => void;
}

const CategoryBar: React.FC<CategoryBarProps> = ({ kinds, selectedKind, onSelectKind }) => {
  // Sort kinds numerically if possible (e.g., web_12 > web_11)
  const sortedKinds = [...kinds].sort((a, b) => {
    const numA = parseInt(a.replace(/\D/g, '')) || 0;
    const numB = parseInt(b.replace(/\D/g, '')) || 0;
    return numB - numA;
  });

  const formatKind = (kind: string) => {
    const num = kind.replace(/\D/g, '');
    return num ? `第${num}期` : kind;
  };

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-4 px-6 mb-8 border-y border-border/20 bg-background/50 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-[1600px] mx-auto flex items-center gap-3">
        <button
          onClick={() => onSelectKind(null)}
          className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 whitespace-nowrap shadow-sm border ${
            selectedKind === null
              ? 'bg-card border-primary/20 text-primary ring-1 ring-primary/10 shadow-md'
              : 'bg-card border-border/50 text-muted-foreground hover:border-primary/30 hover:text-foreground'
          }`}
        >
          全部
        </button>

        {/* Vertical Divider */}
        <div className="w-px h-6 bg-border/30 mx-2 hidden sm:block" />

        <div className="flex items-center gap-2">
          {sortedKinds.map((kind) => (
            <button
              key={kind}
              onClick={() => onSelectKind(kind)}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-300 whitespace-nowrap shadow-sm border ${
                selectedKind === kind
                  ? 'bg-card border-primary/20 text-primary ring-1 ring-primary/10 shadow-md'
                  : 'bg-card border-border/50 text-muted-foreground hover:border-primary/30 hover:text-foreground'
              }`}
            >
              {formatKind(kind)}
            </button>
          ))}
        </div>
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default CategoryBar;
