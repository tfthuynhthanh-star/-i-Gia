/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import WorldGenerator from './components/WorldGenerator';
import WorldViewer from './components/WorldViewer';
import { SAMPLE_WORLDS } from './components/SampleWorlds';
import { InteractiveWorld } from './types';
import { Globe, Plus, Compass, Sparkles, BookOpen, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [worlds, setWorlds] = useState<InteractiveWorld[]>([]);
  const [selectedWorld, setSelectedWorld] = useState<InteractiveWorld | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);

  // Load custom worlds from localStorage on load
  useEffect(() => {
    try {
      const stored = localStorage.getItem('zenith_worlds');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWorlds([...SAMPLE_WORLDS, ...parsed]);
          setSelectedWorld(parsed[parsed.length - 1]); // default to latest custom world
          return;
        }
      }
    } catch (e) {
      console.error("Lỗi khi tải lịch sử thế giới:", e);
    }
    // Default fallback to the premium "Lạc Việt Thần Thoại" template
    setWorlds(SAMPLE_WORLDS);
    setSelectedWorld(SAMPLE_WORLDS[0]);
  }, []);

  const handleGenerateSuccess = (newWorld: InteractiveWorld) => {
    // Save to custom history
    try {
      const stored = localStorage.getItem('zenith_worlds');
      const customWorlds = stored ? JSON.parse(stored) : [];
      
      const updatedCustom = [...customWorlds, newWorld];
      localStorage.setItem('zenith_worlds', JSON.stringify(updatedCustom));
      
      const newFullList = [...SAMPLE_WORLDS, ...updatedCustom];
      setWorlds(newFullList);
      setSelectedWorld(newWorld);
      setShowGenerator(false); // return to world viewer immediately
    } catch (err) {
      console.error(err);
      // Fallback update state directly if storage fails
      const newFullList = [...worlds, newWorld];
      setWorlds(newFullList);
      setSelectedWorld(newWorld);
      setShowGenerator(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a14] text-slate-100 font-sans selection:bg-purple-600 selection:text-white relative overflow-hidden">
      {/* Frosted Glass ambient glowing spots */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/15 blur-[120px]"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] rounded-full bg-blue-600/15 blur-[100px]"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-emerald-500/5 blur-[80px]"></div>
      </div>

      {/* Brand Header */}
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 relative z-10 space-y-8">
        
        {/* Core feature: Tạo Thế Giới Mới direct dashboard link */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-xl">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-purple-400 rotate-12" />
              Tạo Thế Giới Mới Với Trí Tuệ Nhân Tạo
            </h3>
            <p className="text-xs text-slate-400 font-light">
              Khởi động bộ dịch đa chiều Zenith để kiến tạo địa hình, thế lực, truyền bản và thần binh.
            </p>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => setShowGenerator(!showGenerator)}
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-900/40 hover:scale-[1.02] transition-all duration-300"
            >
              {showGenerator ? (
                <>
                  <BookOpen className="h-4 w-4" />
                  Quay Lại Bản Đồ Đang Xem
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Tiến Hành Tạo Thế Giới Mới
                </>
              )}
            </button>
          </div>
        </div>

        {/* Dynamic transition for Generator Panel and World Explorer */}
        <AnimatePresence mode="wait">
          {showGenerator ? (
            <motion.div
              key="generator"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <WorldGenerator 
                onGenerateSuccess={handleGenerateSuccess}
                isGenerating={isGenerating}
                setIsGenerating={setIsGenerating}
              />
            </motion.div>
          ) : (
            <motion.div
              key="explorer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="space-y-8"
            >
              {/* World Explorer Sidebar and Main Map Display Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* World selectors panel */}
                <div className="lg:col-span-1 rounded-3xl border border-white/10 bg-white/5 p-5 space-y-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-bold font-mono tracking-widest text-purple-300 uppercase">
                      THƯ QUÁN VŨ TRỤ
                    </span>
                    <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-mono text-cyan-400 border border-white/10">
                      {worlds.length} WORLD{worlds.length !== 1 ? 'S' : ''}
                    </span>
                  </div>

                  {/* List of worlds available */}
                  <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                    {worlds.map((worldItem) => {
                      const isSelected = selectedWorld?.name === worldItem.name;
                      const isSample = SAMPLE_WORLDS.some((s) => s.name === worldItem.name);
                      
                      return (
                        <button
                          key={worldItem.name}
                          onClick={() => setSelectedWorld(worldItem)}
                          className={`w-full flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                            isSelected
                              ? 'bg-white/15 border-purple-500 shadow-md shadow-purple-500/5'
                              : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20'
                          }`}
                        >
                          <div className={`mt-0.5 p-2 rounded-xl border ${isSelected ? 'border-purple-500 text-purple-400' : 'border-white/10 text-slate-500'} bg-black/30`}>
                            <Globe className="h-4 w-4 animate-spin-slow" />
                          </div>
                          <div className="truncate">
                            <div className="flex items-center gap-1.5">
                              <h4 className="font-display font-extrabold text-xs text-white truncate">
                                {worldItem.name}
                              </h4>
                              {isSample && (
                                <Star className="h-3 w-3 text-amber-500 fill-amber-500 flex-shrink-0" title="Mộc Bản Mẫu" />
                              )}
                            </div>
                            <span className="text-[10px] uppercase font-bold text-slate-400/80 tracking-wide block mt-0.5" style={{ color: isSelected ? worldItem.mapThemeColor : undefined }}>
                              {worldItem.genre}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => setShowGenerator(true)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 py-3 text-xs font-bold text-purple-300 hover:text-white hover:border-purple-500 hover:bg-purple-500/10 transition"
                    >
                      <Plus className="h-4 w-4" />
                      Khai Thiên Lập Địa Mới
                    </button>
                  </div>
                </div>

                {/* Selected Active World details */}
                <div className="lg:col-span-3">
                  {selectedWorld ? (
                    <WorldViewer world={selectedWorld} />
                  ) : (
                    <div className="flex flex-col items-center justify-center py-20 border border-white/10 rounded-3xl bg-white/5 text-center space-y-4 backdrop-blur-xl">
                      <Compass className="h-12 w-12 text-slate-600 animate-pulse" />
                      <p className="text-slate-400 text-sm font-light">
                        Vui lòng chọn hoặc kiến tạo thế giới mới để hiển thị.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Ground footer elements */}
      <footer className="w-full py-8 border-t border-white/5 bg-black/40 text-center font-mono text-[10px] text-slate-500 relative z-10">
        <p>© 2026 ZENITH STUDIO - CO-CREATIVITY WITH GENERATIVE AI</p>
        <p className="mt-1 text-[9px] text-purple-400/50">POWERED BY GEMINI 3.5 FLASH</p>
      </footer>
    </div>
  );
}

