import React from 'react';

interface CarouselCardProps {
  title: string;
  content: string;
  color: string;
  index: number;
  level?: number;
}

export function CarouselCard({ title, content, color, index, level = 1 }: CarouselCardProps) {
  return (
    <div 
      className={`
        relative w-40 h-24 rounded-xl backdrop-blur-md border border-white/20
        shadow-2xl transform transition-all duration-300 hover:scale-110
        cursor-pointer group overflow-hidden
      `}
      style={{
        background: `linear-gradient(135deg, ${color}20, ${color}40)`,
        boxShadow: `0 0 20px ${color}60`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
      <div className="relative z-10 p-4 h-full flex flex-col justify-between">
        <h3 className="text-white text-sm font-bold leading-tight">
          {title}
        </h3>
        <p className="text-white/80 text-xs leading-tight">
          {content}
        </p>
      </div>
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
        style={{ background: color }}
      />
    </div>
  );
}