import React, { useState } from 'react';
import { InteractiveWorld, Faction, Landmark } from '../types';
import { 
  Compass, Map, BookOpen, Users, History, Trophy, 
  MapPin, Crown, Zap, Flame, Shield, HelpCircle, Swords
} from 'lucide-react';

interface WorldViewerProps {
  world: InteractiveWorld;
}

export default function WorldViewer({ world }: WorldViewerProps) {
  const [activeTab, setActiveTab] = useState<'map' | 'lore' | 'factions' | 'history' | 'relics' | 'character'>('map');
  const [hoveredNode, setHoveredNode] = useState<{
    name: string;
    type: string;
    desc: string;
    leaderOrCategory?: string;
    coords: { x: number; y: number };
  } | null>(null);

  const themeHex = world.mapThemeColor || '#6366f1';

  // Get alignment tag styles for beautiful visualization
  const getAlignmentStyle = (alignment: Faction['alignment']) => {
    switch (alignment) {
      case 'Holy':
        return { text: 'Chính Giáo (Holy)', color: 'text-emerald-400 border-emerald-500/30 bg-emerald-950/20', bar: 'bg-emerald-500' };
      case 'Dark':
        return { text: 'Ma Đạo (Dark)', color: 'text-rose-400 border-rose-500/30 bg-rose-950/20', bar: 'bg-rose-500' };
      case 'Tech':
        return { text: 'Cơ giới (Tech)', color: 'text-cyan-400 border-cyan-500/30 bg-cyan-950/20', bar: 'bg-cyan-400' };
      case 'Chaos':
        return { text: 'Hỗn Độn (Chaos)', color: 'text-amber-400 border-amber-500/30 bg-amber-950/20', bar: 'bg-amber-500' };
      default:
        return { text: 'Trung Lập (Neutral)', color: 'text-slate-400 border-slate-500/30 bg-slate-950/20', bar: 'bg-slate-400' };
    }
  };

  const getRarityStyle = (rarity: string) => {
    switch (rarity) {
      case 'Legendary':
        return 'text-amber-400 border-amber-500/20 bg-amber-950/10';
      case 'Epic':
        return 'text-fuchsia-400 border-fuchsia-500/20 bg-fuchsia-950/10';
      case 'Rare':
        return 'text-cyan-400 border-cyan-500/20 bg-cyan-950/10';
      default:
        return 'text-slate-400 border-slate-700 bg-slate-800/10';
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header of Selected World */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl">
        {/* Glow tint corresponding to the theme color */}
        <div 
          className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full opacity-25 blur-[80px]"
          style={{ backgroundColor: themeHex }}
        />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-slate-300 capitalize">
                Thể Loại: <span className="font-semibold text-white">{world.genre}</span>
              </span>
              <span className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-slate-300">
                Khởi Nguyên: <span className="font-semibold text-cyan-400">{world.creationTimeStr}</span>
              </span>
              {world.difficulty && (
                <span className={`rounded-full border px-3 py-1 flex items-center gap-1 text-[11px] font-sans ${
                  world.difficulty === 'Dễ' 
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 font-medium' 
                    : world.difficulty === 'Trung bình'
                    ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 font-medium'
                    : world.difficulty === 'Khó'
                    ? 'bg-orange-500/10 text-orange-400 border-orange-500/20 font-bold'
                    : 'bg-red-500/20 text-red-400 border-red-500/30 animate-pulse font-extrabold'
                }`}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse inline-block" />
                  ĐỘ KHÓ: {world.difficulty.toUpperCase()}
                </span>
              )}
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-100 uppercase"
                style={{ textShadow: `0 0 40px ${themeHex}20` }}>
              {world.name}
            </h2>
            <p className="mt-1 font-display text-sm font-semibold tracking-wide" style={{ color: themeHex }}>
              {world.subtitle}
            </p>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed font-light max-w-4xl">
              {world.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 md:flex-col items-start bg-black/30 border border-white/10 rounded-2xl p-4 min-w-[200px]">
            <span className="text-[10px] font-mono tracking-widest text-[#a855f7] uppercase block mb-1 font-bold">
              Chủng Tộc Chủ Đạo:
            </span>
            {world.dominantRaces.map((race, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 text-xs text-slate-200">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: themeHex }} />
                {race}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Visual Navigation Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl bg-black/20 p-1.5 border border-white/10 backdrop-blur-md">
        <button
          onClick={() => setActiveTab('map')}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'map'
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Map className="h-4 w-4" />
          Bản Đồ Thiên Cơ
        </button>
        <button
          onClick={() => setActiveTab('lore')}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'lore'
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <BookOpen className="h-4 w-4" />
          Truyền Thuyết & Khởi Nguyên
        </button>
        <button
          onClick={() => setActiveTab('factions')}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'factions'
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Users className="h-4 w-4" />
          Môn Phái & Bang Quy
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'history'
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <History className="h-4 w-4" />
          Sử Ký Niên Biểu
        </button>
        <button
          onClick={() => setActiveTab('relics')}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'relics'
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Trophy className="h-4 w-4" />
          Mật Bảo Thần Binh
        </button>
        <button
          onClick={() => setActiveTab('character')}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
            activeTab === 'character'
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25'
              : 'text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Swords className="h-4 w-4" />
          Kỳ Nhân & Bối Cảnh
        </button>
      </div>

      {/* 3. Detailed Panels and Tab Outputs */}
      <div>
        {activeTab === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Interactive Vector Map Grid */}
            <div className="lg:col-span-2 relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-4">
              <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-xs font-mono text-purple-350 bg-[#0a0a14]/95 rounded px-2.5 py-1 backdrop-blur ring-1 ring-white/10">
                <Compass className="h-3.5 w-3.5 animate-spin-slow text-purple-400" />
                <span>BẢN ĐỒ KHÔNG GIAN SỐ</span>
              </div>
              
              <div className="absolute top-4 right-4 z-10 text-[10px] text-slate-500 font-mono">
                DI CHUỘT VÀO CÁC ĐIỂM ĐỂ KHẢO SÁT CHI TIẾT
              </div>

              {/* Vector canvas */}
              <div className="relative aspect-video w-full rounded-xl border border-white/10 bg-black/30 p-2 overflow-hidden">
                <svg viewBox="0 0 100 60" className="w-full h-full text-indigo-500 select-none">
                  {/* Grid Lines Pattern */}
                  <defs>
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <line x1="0" y1="0" x2="10" y2="0" stroke="rgba(99, 102, 241, 0.05)" strokeWidth="0.08" />
                      <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(99, 102, 241, 0.05)" strokeWidth="0.08" />
                    </pattern>
                  </defs>
                  <rect width="100" height="60" fill="url(#grid)" />

                  {/* Aesthetic planetary / orbit circles centered for cosmic high architecture look */}
                  <circle cx="50" cy="30" r="24" fill="none" stroke="rgba(99, 102, 241, 0.05)" strokeWidth="0.3" strokeDasharray="1 1" />
                  <circle cx="50" cy="30" r="16" fill="none" stroke="rgba(99, 102, 241, 0.04)" strokeWidth="0.2" />
                  <circle cx="50" cy="30" r="8" fill="none" stroke="rgba(99, 102, 241, 0.03)" strokeWidth="0.2" strokeDasharray="2 2" />

                  {/* Draw river/pathways lines linking landmarks */}
                  {world.landmarks.map((lm, idx) => {
                    const nextLm = world.landmarks[(idx + 1) % world.landmarks.length];
                    return (
                      <line 
                        key={`path-${idx}`}
                        x1={lm.coordinates.x} 
                        y1={Math.round(lm.coordinates.y * 0.6)} // rescale Y to match viewBox aspect ratio of 100x60
                        x2={nextLm.coordinates.x} 
                        y2={Math.round(nextLm.coordinates.y * 0.6)}
                        stroke="rgba(99, 102, 241, 0.15)"
                        strokeWidth="0.2"
                        strokeDasharray="1 1"
                      />
                    );
                  })}

                  {/* Draw main map land masses outlines - abstract polygonal contour lines */}
                  <path 
                    d="M 12 18 Q 30 14 50 25 T 88 18 Q 94 36 82 48 T 42 50 T 15 42 Z" 
                    fill="none" 
                    stroke="rgba(99, 102, 241, 0.08)" 
                    strokeWidth="0.3" 
                  />

                  {/* Plot Landmark Nodes */}
                  {world.landmarks.map((lm) => {
                    const xCoord = lm.coordinates.x;
                    const yCoord = Math.round(lm.coordinates.y * 0.6);
                    const isHovered = hoveredNode?.name === lm.name;

                    return (
                      <g 
                        key={lm.id}
                        className="cursor-pointer group"
                        onMouseEnter={() => setHoveredNode({
                          name: lm.name,
                          type: lm.type,
                          desc: lm.description,
                          coords: lm.coordinates
                        })}
                        onMouseLeave={() => setHoveredNode(null)}
                      >
                        {/* Glow halo */}
                        <circle 
                          cx={xCoord} 
                          cy={yCoord} 
                          r={isHovered ? 4.5 : 2.5} 
                          fill="none" 
                          stroke={themeHex} 
                          strokeWidth="0.25" 
                          className="transition-all duration-300"
                        />
                        <circle 
                          cx={xCoord} 
                          cy={yCoord} 
                          r={isHovered ? 6 : 4} 
                          fill="none" 
                          stroke={themeHex} 
                          strokeWidth="0.1" 
                          strokeDasharray="1 1" 
                          className="opacity-60 transition-all duration-300"
                        />
                        {/* Center dot */}
                        <circle 
                          cx={xCoord} 
                          cy={yCoord} 
                          r={1.2} 
                          fill={themeHex}
                        />

                        {/* Label */}
                        <text 
                          x={xCoord} 
                          y={yCoord - 3.5} 
                          textAnchor="middle" 
                          fill="rgba(241, 245, 249, 0.95)" 
                          className="text-[1.8px] font-display select-none pointer-events-none group-hover:fill-fuchsia-300 transition-colors duration-200"
                        >
                          {lm.name}
                        </text>
                      </g>
                    );
                  })}

                  {/* Plot Faction Bases */}
                  {world.factions.map((fac) => {
                    const xCoord = fac.coordinates.x;
                    const yCoord = Math.round(fac.coordinates.y * 0.6);
                    const isHovered = hoveredNode?.name === fac.name;

                    return (
                      <g 
                        key={fac.id}
                        className="cursor-pointer group"
                        onMouseEnter={() => setHoveredNode({
                          name: fac.name,
                          type: `Thủ phủ Phe: ${fac.baseLocationName}`,
                          desc: fac.description,
                          leaderOrCategory: `Thủ lĩnh: ${fac.leader}`,
                          coords: fac.coordinates
                        })}
                        onMouseLeave={() => setHoveredNode(null)}
                      >
                        {/* Outer rotating indicator ring */}
                        <circle 
                          cx={xCoord} 
                          cy={yCoord} 
                          r={isHovered ? 5.5 : 3.5} 
                          fill="none" 
                          stroke="rgb(236, 72, 153)" 
                          strokeWidth="0.2" 
                          strokeDasharray="1.5 1.5"
                          className="transition-all duration-300"
                        />
                        <polygon 
                          points={`${xCoord},${yCoord - 2.5} ${xCoord + 2.5},${yCoord + 1.5} ${xCoord - 2.5},${yCoord + 1.5}`}
                          fill="rgba(236, 72, 153, 0.2)"
                          stroke="rgb(236, 72, 153)"
                          strokeWidth="0.15"
                        />
                        {/* Center emoji scaled down */}
                        <text 
                          x={xCoord} 
                          y={yCoord + 0.6} 
                          textAnchor="middle" 
                          className="text-[2.2px]"
                        >
                          {fac.crestEmoji}
                        </text>

                        {/* Label */}
                        <text 
                          x={xCoord} 
                          y={yCoord + 3.8} 
                          textAnchor="middle" 
                          fill="rgba(244, 63, 94, 0.95)" 
                          className="text-[1.6px] font-sans font-bold select-none pointer-events-none group-hover:fill-pink-300 transition-colors"
                        >
                          {fac.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Sidebar HUD detailing hovered elements */}
            <div className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 flex flex-col justify-between">
              <div>
                <dt className="text-xs font-bold font-mono tracking-widest text-[#a855f7] uppercase">
                  BĂNG THÔNG LINH TRẬN TƯƠNG TÁC
                </dt>
                {hoveredNode ? (
                  <div className="mt-6 space-y-4 animate-fade-in">
                    <div>
                      <span className="inline-block rounded-full bg-white/10 border border-white/10 px-2.5 py-0.5 text-[10px] font-mono text-cyan-400 capitalize">
                        {hoveredNode.type}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        {hoveredNode.name}
                      </h3>
                      {hoveredNode.leaderOrCategory && (
                        <p className="mt-1 text-xs text-purple-400 font-mono">
                          {hoveredNode.leaderOrCategory}
                        </p>
                      )}
                    </div>

                    <p className="text-xs leading-relaxed text-slate-300 font-light">
                      {hoveredNode.desc}
                    </p>

                    <div className="rounded-xl bg-black/30 p-3 border border-white/10">
                      <span className="text-[10px] font-mono text-slate-500 block">TỌA ĐỘ TRẬN ĐỒ:</span>
                      <span className="font-mono text-xs font-semibold text-purple-300">
                        X: {hoveredNode.coords.x} / Y: {hoveredNode.coords.y}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="mt-16 text-center space-y-4">
                    <History className="mx-auto h-12 w-12 text-slate-800 animate-pulse" />
                    <p className="text-sm text-slate-400 leading-relaxed font-light">
                      Di chuột hoặc chạm vào các địa danh, thành bang và tổng bộ môn phái vẽ nổi trên bản đồ để khôi phục tần số và khảo sát sâu tích.
                    </p>
                  </div>
                )}
              </div>

              {/* Little static grid coordinate visual */}
              <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                <span>GRID SYSTEM: 100x100</span>
                <span>MAP THEME: <span style={{ color: themeHex }} className="font-bold">{themeHex}</span></span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'lore' && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl space-y-6">
            <div>
              <h3 className="font-display text-xl font-bold text-white tracking-wide uppercase italic">
                Bối Cảnh Khai Sáng & Chân Lý
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 font-light whitespace-pre-line">
                {world.loreOverview}
              </p>
            </div>

            <div className="border-t border-white/5 pt-6">
              <span className="text-xs font-bold font-mono tracking-widest text-purple-300 uppercase block mb-3">
                CHỦNG TỘC ĐẶC TRƯNG SINH SỐNG TẠI ĐÂY
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {world.dominantRaces.map((race, idx) => (
                  <div key={idx} className="rounded-xl border border-white/10 bg-black/25 p-4 hover:border-purple-500/50 transition">
                    <span className="font-mono text-xs text-cyan-404 block mb-1 font-semibold font-mono">CHỦNG TỘC #{idx + 1}</span>
                    <span className="font-display font-extrabold text-slate-100">{race}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'factions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {world.factions.map((fac, idx) => {
              const align = getAlignmentStyle(fac.alignment);
              return (
                <div 
                  key={fac.name}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 flex flex-col justify-between hover:scale-[1.01] transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl p-2 bg-black/40 rounded-xl border border-white/10">
                          {fac.crestEmoji}
                        </div>
                        <div>
                          <h4 className="font-display font-extrabold text-white text-lg italic">
                            {fac.name}
                          </h4>
                          <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1">
                            <MapPin className="h-3 w-3 text-purple-400" />
                            Đóng đô: {fac.baseLocationName}
                          </p>
                        </div>
                      </div>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-mono ${align.color}`}>
                        {align.text}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-300 font-light">
                      {fac.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex flex-col gap-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400 flex items-center gap-1">
                        <Crown className="h-3.5 w-3.5 text-amber-500" />
                        Minh chủ: <span className="text-slate-200 font-bold">{fac.leader}</span>
                      </span>
                      <span className="text-cyan-404 font-bold">Thế Lực: {fac.powerLevel}/100</span>
                    </div>
                    
                    <div className="h-2 w-full rounded-full bg-black/35 overflow-hidden border border-white/10">
                      <div 
                        className={`h-full ${align.bar} rounded-full transition-all duration-1000`} 
                        style={{ width: `${fac.powerLevel}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl">
            <div className="absolute left-1/2 top-4 bottom-4 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block" />

            <div className="space-y-8 relative">
              {world.history.map((event, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className={`flex flex-col md:flex-row items-center justify-between gap-4 md:gap-12 w-full ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    <div className="w-full md:w-1/2 flex justify-start md:justify-end">
                      <div className={`p-5 rounded-2xl border border-white/10 bg-black/25 backdrop-blur-md max-w-md w-full ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                        <span className="font-mono text-xs font-bold text-cyan-405 tracking-wider block mb-2" style={{ color: themeHex }}>
                          {event.year}
                        </span>
                        <h4 className="font-display font-extrabold text-white text-base">
                          {event.title}
                        </h4>
                        <p className="mt-2 text-xs text-slate-300 leading-relaxed font-light">
                          {event.description}
                        </p>
                      </div>
                    </div>

                    {/* Timeline Node Ring */}
                    <div className="absolute left-1/2 -translate-x-1/2 h-8 w-8 rounded-full border border-white/10 bg-white/10 backdrop-blur-md flex items-center justify-center text-xs text-purple-350 font-mono select-none hidden md:flex">
                      {idx + 1}
                    </div>

                    <div className="w-full md:w-1/2 hidden md:block" />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'relics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {world.magicItems.map((relic, idx) => {
              const rarityStyle = getRarityStyle(relic.rarity);
              return (
                <div 
                  key={relic.name}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 flex flex-col justify-between hover:scale-[1.01] transition"
                >
                  <div className="space-y-3">
                    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[9px] font-mono uppercase tracking-wider ${rarityStyle}`}>
                      {relic.rarity}
                    </span>
                    <h4 className="font-display font-extrabold text-white text-base tracking-wide flex items-center gap-2 italic">
                      <Zap className="h-4 w-4 text-amber-400" />
                      {relic.name}
                    </h4>
                    <p className="text-xs text-slate-350 leading-relaxed font-light italic">
                      "{relic.description}"
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/5 bg-black/30 rounded-xl p-3">
                    <span className="text-[10px] font-mono text-[#a855f7] block tracking-widest uppercase mb-1 font-bold">
                      CHÂN QUYỀN NĂNG LỰC:
                    </span>
                    <p className="text-xs text-slate-200 font-sans leading-relaxed">
                      {relic.ability}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'character' && (
          <div className="space-y-6">
            {/* Main card */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl relative overflow-hidden">
              <div 
                className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full opacity-10 blur-[80px]"
                style={{ backgroundColor: themeHex }}
              />
              
              <div className="relative space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-extrabold block mb-1">
                      KỲ NHÂN THẾ GIỚI / THIẾT LẬP RIÊNG
                    </span>
                    <h3 className="font-display text-2xl font-black text-white tracking-wide uppercase italic">
                      {world.customCharacter?.name || "Kỳ Nhân Linh Giới"}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-400 flex items-center gap-1.5 font-light">
                      <Crown className="h-3.5 w-3.5 text-amber-400" />
                      Danh hiệu / Vai trò: <span className="text-white font-bold" style={{ color: themeHex }}>{world.customCharacter?.roleInWorld || "Kỳ Nhân Ẩn Danh"}</span>
                    </p>
                  </div>
                  
                  {/* Skill Badge Counter */}
                  <div className="rounded-xl border border-white/10 bg-[#0a0a14]/60 px-4 py-3 flex flex-col justify-center text-center">
                    <span className="text-[10px] font-mono text-purple-300 uppercase tracking-widest block font-bold">TUYỆT KỸ TRANG BỊ</span>
                    <span className="font-display text-xl font-extrabold text-white mt-1">
                      {world.customCharacter?.skills?.length || 0}
                    </span>
                  </div>
                </div>

                {/* Grid info */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Column 1 & 2: Lore Story and Setting background */}
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-2.5">
                        <BookOpen className="h-4 w-4 text-purple-400" />
                        Bối Cảnh Nhân Vật & Truyền Thuyết
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-300 font-light whitespace-pre-line bg-black/30 p-5 rounded-2xl border border-white/10">
                        {world.customCharacter?.description || "Bối cảnh nhân vật đang ẩn tích..."}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 mb-2.5">
                        <Compass className="h-4 w-4 text-purple-400" />
                        Cơ Duyên Thế Giới & Thiết Lập Cốt Truyện
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-300 font-light whitespace-pre-line bg-black/30 p-5 rounded-2xl border border-white/10">
                        {world.customCharacter?.setting || "Cơ duyên thế giới chưa được khai mở..."}
                      </p>
                    </div>
                  </div>

                  {/* Column 3: Skills list */}
                  <div className="space-y-4">
                    <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                      <Zap className="h-4 w-4 text-amber-400" />
                      Tuyệt Kỹ & Thần Thông
                    </h4>
                    
                    <div className="space-y-3">
                      {world.customCharacter?.skills && world.customCharacter.skills.map((skill, idx) => (
                        <div 
                          key={idx} 
                          className="rounded-xl border border-white/10 bg-black/30 p-4 hover:border-purple-500/50 transition-all cursor-default"
                        >
                          <div className="flex items-center gap-2.5">
                            <span 
                              className="font-mono text-xs font-bold h-6 w-6 rounded-full flex items-center justify-center border text-white"
                              style={{ borderColor: `${themeHex}50`, background: `${themeHex}20` }}
                            >
                              {idx + 1}
                            </span>
                            <span className="font-display font-extrabold text-xs text-slate-200 tracking-wide">
                              {skill}
                            </span>
                          </div>
                        </div>
                      ))}

                      {(!world.customCharacter?.skills || world.customCharacter.skills.length === 0) && (
                        <p className="text-xs text-slate-500 font-light italic">Chưa phát hiện thần thông kì bí...</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
