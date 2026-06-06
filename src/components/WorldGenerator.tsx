import React, { useState, useEffect } from 'react';
import { Sparkles, Sword, Orbit, Flame, ShieldAlert, Cog, RefreshCw, Compass } from 'lucide-react';
import { WorldGenre } from '../types';

interface WorldGeneratorProps {
  onGenerateSuccess: (worldData: any) => void;
  isGenerating: boolean;
  setIsGenerating: (val: boolean) => void;
}

const GENRES = [
  {
    id: 'xianxia' as WorldGenre,
    name: 'Tiên Hiệp Cổ Trang',
    desc: 'Luyện khí tu chân, kiếm khí phi thiên, thần thú thượng cổ tao nhã kỳ ảo.',
    icon: Sparkles,
    color: 'from-emerald-600 to-teal-400',
    borderColor: 'border-emerald-500/30 hover:border-emerald-500/80',
    textColor: 'text-emerald-400',
    bgColor: 'bg-emerald-950/20'
  },
  {
    id: 'fantasy' as WorldGenre,
    name: 'Ma Thuật Tây Âu',
    desc: 'Bối cảnh kinh điển rồng, pháp sư, lâu đài trung cổ quyền lực hùng vĩ.',
    icon: Sword,
    color: 'from-blue-600 to-indigo-400',
    borderColor: 'border-blue-500/30 hover:border-blue-500/80',
    textColor: 'text-blue-400',
    bgColor: 'bg-blue-950/20'
  },
  {
    id: 'cyberpunk' as WorldGenre,
    name: 'Đô Thị Cơ Giới',
    desc: 'Ánh đèn neon chói sáng, hacker đường phố và tập đoàn cyborg đen tối.',
    icon: Orbit,
    color: 'from-pink-600 to-purple-400',
    borderColor: 'border-pink-500/30 hover:border-pink-500/80',
    textColor: 'text-pink-400',
    bgColor: 'bg-pink-950/20'
  },
  {
    id: 'scifi' as WorldGenre,
    name: 'Viễn Tưởng Ngân Hà',
    desc: 'Du hành vũ trụ tối tân, phi thuyền tốc độ ánh sáng tầm xa thiên văn.',
    icon: Flame,
    color: 'from-cyan-600 to-blue-400',
    borderColor: 'border-cyan-500/30 hover:border-cyan-500/80',
    textColor: 'text-cyan-400',
    bgColor: 'bg-cyan-950/20'
  },
  {
    id: 'steampunk' as WorldGenre,
    name: 'Động Cơ Hơi Nước',
    desc: 'Tháp bánh răng chuyển động khổng lồ, tàu bay brass lộng gió cách mạng.',
    icon: Cog,
    color: 'from-amber-600 to-yellow-400',
    borderColor: 'border-amber-500/30 hover:border-amber-500/80',
    textColor: 'text-amber-400',
    bgColor: 'bg-amber-950/20'
  },
  {
    id: 'apocalypse' as WorldGenre,
    name: 'Tận Thế Cát Bụi',
    desc: 'Sau cuộc hủy diệt hạt nhân, thế giới sa mạc cằn cỗi hoang dã khốc liệt.',
    icon: ShieldAlert,
    color: 'from-orange-600 to-red-400',
    borderColor: 'border-orange-500/30 hover:border-orange-500/80',
    textColor: 'text-orange-400',
    bgColor: 'bg-orange-950/20'
  }
];

const LOADING_STATUSES = [
  "Thượng cổ mờ mịt, đang khởi phát hỗn nguyên nguyên bản...",
  "Đang ngưng tụ linh khí, tạo lập bờ biển lục địa kiều hùng...",
  "Đang hoạch định địa đồ địa hình và xây cất thành trì tráng lệ...",
  "Đang dấy binh khởi tạo các bang phái thế lực kì tài vương quyền...",
  "Đang tôi đức rèn vũ khí báu, lưu lại truyền thuyết cho thiên hạ...",
  "Đang liên kết thần kinh lượng tử lập bản đồ ma trận tương tác..."
];

export default function WorldGenerator({ onGenerateSuccess, isGenerating, setIsGenerating }: WorldGeneratorProps) {
  const [selectedGenre, setSelectedGenre] = useState<WorldGenre>('xianxia');
  const [customName, setCustomName] = useState('');
  const [basePrompt, setBasePrompt] = useState('');
  const [complexity, setComplexity] = useState('Tráng lệ (Sử Thi)');
  const [customSetting, setCustomSetting] = useState('');
  const [characterName, setCharacterName] = useState('');
  const [characterDesc, setCharacterDesc] = useState('');
  const [characterSkills, setCharacterSkills] = useState('');
  const [difficulty, setDifficulty] = useState<'Dễ' | 'Trung bình' | 'Khó' | 'Ác mộng'>('Trung bình');
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Rotate loading messaged periodically during AI synthesis
  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % LOADING_STATUSES.length);
      }, 3500);
    } else {
      setLoadingMsgIdx(0);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleCreateWorld = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsGenerating(true);

    try {
      const customApiKey = localStorage.getItem('zenith_custom_api_key') || '';
      const isProxyEnabled = localStorage.getItem('zenith_custom_proxy_enabled') === 'true';
      const customProxy = isProxyEnabled ? (localStorage.getItem('zenith_custom_proxy') || '') : '';
      const customProxyKey = isProxyEnabled ? (localStorage.getItem('zenith_custom_proxy_key') || '') : '';
      const selectedModel = localStorage.getItem('zenith_selected_model') || 'gemini-3.5-flash';

      const response = await fetch('/api/generate-world', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          genre: selectedGenre,
          customName: customName.trim(),
          basePrompt: basePrompt.trim(),
          complexity,
          customSetting: customSetting.trim(),
          characterName: characterName.trim(),
          characterDesc: characterDesc.trim(),
          characterSkills: characterSkills.trim(),
          difficulty,
          customApiKey: customApiKey.trim(),
          customProxy: customProxy.trim(),
          customProxyKey: customProxyKey.trim(),
          selectedModel,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Gặp sự cố không mong muốn khi kết nối AI.");
      }

      const worldData = await response.json();
      onGenerateSuccess(worldData);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Lỗi không xác định khi tạo thế giới.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl">
      {/* Decorative stars / nebulae effect */}
      <div className="pointer-events-none absolute -top-1/2 -right-1/2 h-96 w-96 rounded-full bg-purple-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-1/2 -left-1/2 h-96 w-96 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="relative">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-350 border border-purple-500/20">
            <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
            KHU VỰC CONSOLE CHIẾN LƯỢC
          </div>
          <h2 className="mt-3 font-display text-2xl font-black text-white tracking-wide uppercase italic">
            Tạo Thế Giới Mới
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Cấu trúc và phác họa không gian, bang phái đấu trí, địa danh huyền tích qua thuật toán thông thái của Zenith.
          </p>
        </div>

        {isGenerating ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <div className="absolute h-full w-full rounded-full border-4 border-dashed border-purple-500/20" />
              <div className="absolute h-full w-full animate-spin rounded-full border-4 border-t-purple-500 border-r-blue-400 border-b-cyan-600 border-l-transparent" />
              <Compass className="h-10 w-10 animate-pulse text-purple-300" />
            </div>
            
            <p className="mt-8 font-display text-lg font-bold tracking-wide text-purple-200">
              Chân Lý Khởi Nguyên Đang Hội Tụ...
            </p>
            <div className="mt-3 max-w-sm">
              <span className="inline-block transform font-sans text-sm text-cyan-455 transition-all duration-500 italic">
                "{LOADING_STATUSES[loadingMsgIdx]}"
              </span>
            </div>
            <p className="mt-8 font-mono text-xs text-purple-400/80 uppercase tracking-widest">
              Xây dựng bối cảnh khoa học viễn tưởng & tiên hiệp rộng lớn
            </p>
          </div>
        ) : (
          <form onSubmit={handleCreateWorld} className="space-y-6">
            {/* 1. Select Genre */}
            <div className="space-y-3">
              <label className="block text-xs font-bold tracking-widest text-purple-300 uppercase">
                1. Chọn Thể Loại Để Sáng Tạo
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {GENRES.map((genre) => {
                  const IconComp = genre.icon;
                  const isSelected = selectedGenre === genre.id;
                  return (
                    <button
                      key={genre.id}
                      type="button"
                      onClick={() => setSelectedGenre(genre.id)}
                      className={`relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all duration-300 hover:scale-[1.02] ${
                        isSelected
                          ? `bg-white/10 border-purple-500 shadow-lg shadow-purple-500/10`
                          : `border-white/10 bg-white/5 hover:border-white/25`
                      }`}
                    >
                      <div className={`p-2 rounded-xl bg-gradient-to-tr ${genre.color} text-slate-950 shadow-md`}>
                        <IconComp className="h-5 w-5" />
                      </div>
                      <h3 className="mt-3 font-display font-bold text-white text-sm">
                        {genre.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed font-light">
                        {genre.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Custom name */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="worldName" className="block text-xs font-bold tracking-widest text-purple-300 uppercase">
                  2. Tên mong muốn (Bỏ trống để AI tự đặt)
                </label>
                <input
                  id="worldName"
                  type="text"
                  placeholder="Ví dụ: Đại Việt Ma Pháp, Đông Kinh 2099..."
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-purple-550 focus:outline-none focus:ring-1 focus:ring-purple-500"
                />
              </div>

              {/* 3. Complexity level */}
              <div className="space-y-2">
                <label className="block text-xs font-bold tracking-widest text-purple-300 uppercase">
                  3. Quy Mô Kỳ Vĩ
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["Cơ Bản", "Trung Bình", "Sử Thi Tráng Lệ"].map((level) => {
                    const isSelected = complexity === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setComplexity(level)}
                        className={`rounded-xl border py-2.5 text-center text-xs font-semibold uppercase tracking-wider transition ${
                          isSelected
                            ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-transparent shadow shadow-purple-600/30'
                            : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:border-white/30'
                        }`}
                      >
                        {level}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Idea details prompt */}
            <div className="space-y-2">
              <label htmlFor="mindPrompt" className="block text-xs font-bold tracking-widest text-purple-300 uppercase">
                4. Cảm hứng bổ sung & Thần khố (Ý tưởng cụ thể của bạn)
              </label>
              <textarea
                id="mindPrompt"
                rows={3}
                placeholder="Nhập bất kỳ ý tưởng nào bạn muốn có trong vương quốc này... ví dụ: 'Thế lực tà phái kiểm duyệt công nghệ', 'Có Tháp Đồng Cổ kết nối linh khí mây mờ', 'Sử dụng rồng cơ giới thay cho ngựa'..."
                value={basePrompt}
                onChange={(e) => setBasePrompt(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 leading-relaxed resize-none"
              />
            </div>

            {/* Custom Settings & Character Area */}
            <div className="rounded-2xl border border-purple-500/20 bg-purple-950/10 p-5 md:p-6 space-y-4">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
                <span className="text-xs font-bold font-mono tracking-widest text-purple-300 uppercase">
                  ⚡ THIẾT LẬP BỐI CẢNH & NHÂN VẬT THẾ GIỚI
                </span>
              </div>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Thiết lập bối cảnh cụ thể hoặc một nhân vật trung tâm mang số mệnh vĩ đại. Trí tuệ AI Zenith sẽ đúc kết thông tin này để dệt nên một thế giới giả hoàn toàn khớp với sáng tạo riêng của bạn.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Field A: Bối Cảnh Thế Giới */}
                <div className="space-y-1.5">
                  <label htmlFor="customSetting" className="block text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                    A. Bối Cảnh Thế Giới (World Setting Context)
                  </label>
                  <input
                    id="customSetting"
                    type="text"
                    placeholder="Ví dụ: Đại lục chìm trong vĩnh hằng băng giá..."
                    value={customSetting}
                    onChange={(e) => setCustomSetting(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-xs text-white placeholder-slate-600 transition focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>

                {/* Field B: Tên Nhân Vật */}
                <div className="space-y-1.5">
                  <label htmlFor="characterName" className="block text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                    B. Tên Nhân Vật Đặc Trưng (Character Name)
                  </label>
                  <input
                    id="characterName"
                    type="text"
                    placeholder="Ví dụ: Tiêu Viêm, Hiên Viên, Alice Croft..."
                    value={characterName}
                    onChange={(e) => setCharacterName(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-xs text-white placeholder-slate-600 transition focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>

                {/* Field C: Mô tả bối cảnh / hoàn cảnh */}
                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label htmlFor="characterDesc" className="block text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                      C. Mô tả bối cảnh cốt truyện (Context / Backstory)
                    </label>
                    <input
                      id="characterDesc"
                      type="text"
                      placeholder="Ví dụ: Phế vật gia tộc thức tỉnh thiên phú nghịch thiên..."
                      value={characterDesc}
                      onChange={(e) => setCharacterDesc(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-xs text-white placeholder-slate-600 transition focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    />
                  </div>

                  {/* Difficulty selector right below Backstory */}
                  <div className="space-y-1.5">
                    <span className="block text-[10px] font-bold tracking-wider text-purple-300 uppercase flex items-center gap-1">
                      ⚠️ ĐỘ KHÓ TRẢI NGHIỆM THẾ GIỚI
                    </span>
                    <div className="grid grid-cols-4 gap-1 rounded-xl bg-black/40 p-1 border border-white/5">
                      {[
                        { level: 'Dễ', label: 'DỄ', desc: 'Thanh bình', activeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' },
                        { level: 'Trung bình', label: 'T.BÌNH', desc: 'Cân bằng', activeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
                        { level: 'Khó', label: 'KHÓ', desc: 'Chông gai', activeColor: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
                        { level: 'Ác mộng', label: 'ÁC MỘNG', desc: 'Tuyệt diệt', activeColor: 'bg-red-500/25 text-red-500 border-red-500/40' }
                      ].map((item) => {
                        const isSelected = difficulty === item.level;
                        return (
                          <button
                            key={item.level}
                            type="button"
                            onClick={() => setDifficulty(item.level as any)}
                            className={`flex flex-col items-center justify-center py-1.5 rounded-lg border transition-all duration-200 ${
                              isSelected 
                                ? `${item.activeColor} font-extrabold shadow-md scale-[1.02]` 
                                : 'border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/5'
                            }`}
                          >
                            <span className="text-[10px] tracking-wider font-bold">{item.label}</span>
                            <span className="text-[8px] opacity-75 font-light">{item.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Field D: Kỹ Năng */}
                <div className="space-y-1.5">
                  <label htmlFor="characterSkills" className="block text-[11px] font-bold tracking-wider text-slate-300 uppercase">
                    D. Kỹ Năng / Tuyệt kỹ (Skills & Abilities)
                  </label>
                  <input
                    id="characterSkills"
                    type="text"
                    placeholder="Ví dụ: Thôn Phệ Vạn Vật, Luyện Khí Quyết, Hacking Ma Trận..."
                    value={characterSkills}
                    onChange={(e) => setCharacterSkills(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-black/30 px-3.5 py-2.5 text-xs text-white placeholder-slate-600 transition focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="rounded-xl border border-red-500/20 bg-red-950/20 p-4 text-xs text-red-400 leading-relaxed">
                <p className="font-bold uppercase tracking-wider">Lỗi Khai Thiên Lập Địa:</p>
                <p className="mt-1">{errorMessage}</p>
              </div>
            )}

            {/* Action Trigger Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 p-0.5 transition duration-300 hover:scale-[1.012] hover:shadow-xl hover:shadow-purple-900/40 active:scale-95"
              >
                <div className="flex w-full items-center justify-center gap-2 rounded-[14px] bg-slate-950 py-3.5 px-6 font-display font-bold tracking-wider text-white transition group-hover:bg-slate-950/80">
                  <RefreshCw className="h-5 w-5 animate-spin-slow text-purple-400" />
                  <span>TIẾN HÀNH KIẾN TẠO THẾ GIỚI MỚI</span>
                </div>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
