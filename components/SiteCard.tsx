
import React, { useState, useRef, useCallback, useMemo } from 'react';
import { Site } from '../types';

interface SiteCardProps {
  site: Site;
}

const SiteCard: React.FC<SiteCardProps> = ({ site }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [shine, setShine] = useState({ x: 50, y: 50, opacity: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  // We rely on the screenshot service or the pure solid color block if it fails.
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    setIsHovering(true);

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -18; // High sensitivity for intentional motion
    const rotateY = ((x - centerX) / centerX) * 18;

    const shineX = (x / rect.width) * 100;
    const shineY = (y / rect.height) * 100;

    setRotate({ x: rotateX, y: rotateY });
    setShine({ x: shineX, y: shineY, opacity: 1 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    setRotate({ x: 0, y: 0 });
    setShine(prev => ({ ...prev, opacity: 0 }));
  }, []);

  // Mondrian-inspired Pure Palette (OKLCH)
  const mondrianStyles = useMemo(() => {
    const palette = [
      { bg: 'oklch(0.58 0.22 25)', border: 'oklch(0.25 0 0)' },    // Red
      { bg: 'oklch(0.45 0.21 260)', border: 'oklch(0.25 0 0)' },   // Blue
      { bg: 'oklch(0.86 0.18 90)', border: 'oklch(0.25 0 0)' },    // Yellow
      { bg: 'oklch(0.96 0.01 100)', border: 'oklch(0.25 0 0)' },   // White
    ];
    
    let hash = 0;
    const str = site.title + site.id;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash % palette.length);
    return palette[index];
  }, [site.title, site.id]);

  // Unique breathing animation parameters
  const animationStyle = useMemo(() => {
    const duration = 1.8 + (site.id % 4) * 0.5; // Faster: 1.8s to 3.8s
    const delay = -(site.id % 20) * 0.2;
    return {
      animation: isHovering ? 'none' : `mondrian-sway ${duration}s ease-in-out ${delay}s infinite`,
    };
  }, [site.id, isHovering]);

  const thumbnailUrl = `https://v1.screenshot.11ty.dev/${encodeURIComponent(site.href)}/small/_wait:3/`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000 group block w-full transition-all duration-500"
      style={{ perspective: '1200px' }}
    >
      <a
        href={site.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform: isHovering ? `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(1.02)` : undefined,
          transformStyle: 'preserve-3d',
          ...animationStyle
        }}
      >
        {/* Visual Area - Pure Solid Block */}
        <div 
          className="relative aspect-square mb-5 rounded-2xl overflow-hidden shadow-sm group-hover:shadow-2xl transition-all duration-700 border-2"
          style={{ 
            backgroundColor: mondrianStyles.bg,
            borderColor: mondrianStyles.border 
          }}
        >
          {/* Internal Grid Lines Removed as requested to maintain pure solid color blocks */}

          {/* Screenshot Overlay */}
          {!imageError && (
            <img
              src={thumbnailUrl}
              alt={site.title}
              loading="lazy"
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 pointer-events-none ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
          )}
          
          {/* Follow Highlight */}
          <div 
            className="absolute inset-0 pointer-events-none z-40 transition-opacity duration-300"
            style={{
              opacity: shine.opacity * 0.5,
              background: `radial-gradient(circle at ${shine.x}% ${shine.y}%, rgba(255, 255, 255, 0.4) 0%, transparent 50%)`,
              mixBlendMode: 'overlay'
            }}
          />

          {/* Animated Gradient Pulse */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
        </div>

        {/* Info Area */}
        <div className="flex flex-col gap-1.5 px-1 translate-z-20" style={{ transform: 'translateZ(50px)' }}>
          <div className="flex justify-between items-center">
            <h3 className="font-black text-[15px] leading-tight text-foreground line-clamp-1 group-hover:text-primary transition-colors tracking-tighter uppercase font-sans">
              {site.title}
            </h3>
            <span className="text-[9px] font-mono text-muted-foreground/30 font-bold bg-muted/30 px-1.5 py-0.5 rounded">
              #{site.id}
            </span>
          </div>
          <p className="text-[12px] text-muted-foreground line-clamp-1 font-medium font-serif italic tracking-tight opacity-80 group-hover:opacity-100">
            {site.slogan}
          </p>
          <div className="flex items-center gap-2 mt-2 group-hover:gap-3 transition-all">
             <span className="text-[8px] text-muted-foreground font-mono truncate uppercase tracking-[0.2em] font-black">
              {new URL(site.href).hostname.replace('www.', '')}
            </span>
            <div className="h-[2px] flex-grow bg-foreground/5 group-hover:bg-primary/20 transition-colors" />
          </div>
        </div>
      </a>

      <style>{`
        @keyframes mondrian-sway {
          0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          25% { transform: rotateX(6deg) rotateY(5deg) rotateZ(4deg); }
          50% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          75% { transform: rotateX(-6deg) rotateY(-5deg) rotateZ(-4deg); }
          100% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
        }
      `}</style>
    </div>
  );
};

export default SiteCard;
