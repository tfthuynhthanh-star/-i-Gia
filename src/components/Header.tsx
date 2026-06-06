import React, { useState, useEffect } from 'react';
import { Globe2, Cpu, Settings, Key, Globe, Eye, EyeOff, Save, X, Type, Plus, Minus, RotateCcw, Sparkles } from 'lucide-react';

export default function Header() {
  const [timeStr, setTimeStr] = useState("2026-06-06 11:00:45 UTC");
  const [showSettings, setShowSettings] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [customKey, setCustomKey] = useState("");
  const [customProxy, setCustomProxy] = useState("");
  const [customProxyKey, setCustomProxyKey] = useState("");
  const [selectedModel, setSelectedModel] = useState("gemini-3.5-flash");
  const [customProxyEnabled, setCustomProxyEnabled] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTimeStr(now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Hydrate settings on mount
  useEffect(() => {
    try {
      const savedSize = localStorage.getItem('zenith_font_size');
      if (savedSize) {
        const sizeNum = parseInt(savedSize, 10);
        if (sizeNum >= 12 && sizeNum <= 24) {
          setFontSize(sizeNum);
          document.documentElement.style.fontSize = `${sizeNum}px`;
        }
      }
      setCustomKey(localStorage.getItem('zenith_custom_api_key') || '');
      setCustomProxy(localStorage.getItem('zenith_custom_proxy') || '');
      setCustomProxyKey(localStorage.getItem('zenith_custom_proxy_key') || '');
      setSelectedModel(localStorage.getItem('zenith_selected_model') || 'gemini-3.5-flash');
      setCustomProxyEnabled(localStorage.getItem('zenith_custom_proxy_enabled') === 'true');
    } catch (e) {
      console.error("Lỗi khi tải cấu hình:", e);
    }
  }, []);

  const adjustFontSize = (delta: number) => {
    const newSize = Math.max(12, Math.min(24, fontSize + delta));
    setFontSize(newSize);
    try {
      document.documentElement.style.fontSize = `${newSize}px`;
      localStorage.setItem('zenith_font_size', String(newSize));
    } catch (e) {
      console.error(e);
    }
  };

  const handleResetFontSize = () => {
    setFontSize(16);
    try {
      document.documentElement.style.fontSize = '16px';
      localStorage.setItem('zenith_font_size', '16');
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveSettings = () => {
    try {
      localStorage.setItem('zenith_custom_api_key', customKey.trim());
      localStorage.setItem('zenith_custom_proxy', customProxy.trim());
      localStorage.setItem('zenith_custom_proxy_key', customProxyKey.trim());
      localStorage.setItem('zenith_selected_model', selectedModel);
      localStorage.setItem('zenith_custom_proxy_enabled', String(customProxyEnabled));
      setSavedSuccess(true);
      setTimeout(() => {
        setSavedSuccess(false);
        setShowSettings(false);
      }, 1200);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <header className="relative z-10 w-full border-b border-white/10 bg-black/20 py-6 px-6 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          
          {/* Zenith Title & Setting Button Area */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-3">
              {/* Settings button explicitly located in the top-left area */}
              <button
                onClick={() => setShowSettings(true)}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-950/20 text-purple-350 transition-all duration-300 hover:bg-purple-900/30 hover:text-purple-300 active:scale-95 shadow-md shadow-purple-950/50 group"
                title="Cài đặt hệ thống"
              >
                <Settings className="h-5 w-5 transition-transform duration-500 group-hover:rotate-[120deg]" />
              </button>

              {/* Zenith Logo */}
              <div className="relative flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-tr from-purple-500 to-blue-500 shadow-lg justify-self-start shadow-purple-500/20">
                <span className="text-xl font-extrabold text-white font-display italic">Z</span>
                {/* Pulsing indicator of core state */}
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                </span>
              </div>

              <div>
                <h1 className="font-display text-2xl font-black tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                  ZENITH
                </h1>
                <p className="font-sans text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                  AI Creative Universe Studio
                </p>
              </div>
            </div>
          </div>

          {/* Telemetry / UTC Clock Status & Branding Info */}
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300">
              <Cpu className="h-3.5 w-3.5 text-purple-400" />
              <span>CORE: <span className="text-emerald-400 font-bold">ONLINE</span></span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-slate-300">
              <Globe2 className="h-3.5 w-3.5 text-blue-400" />
              <span>TIME: <span className="text-cyan-400">{timeStr}</span></span>
            </div>
          </div>
        </div>
      </header>

      {/* Modern Sci-fi Overlay Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop Blur with higher opacity for great isolation */}
          <div 
            className="fixed inset-0 bg-[#040409]/95 backdrop-blur-lg" 
            onClick={() => setShowSettings(false)}
          />

          {/* Centering frame inside overflow viewport */}
          <div className="flex min-h-full items-center justify-center p-4 md:p-6">
            {/* Modal Container */}
            <div className="relative w-full max-w-lg rounded-3xl border border-purple-500/30 bg-[#0d0d1a] p-6 md:p-8 shadow-2xl shadow-purple-500/20 space-y-6 z-10 transition-all duration-300 animate-in fade-in zoom-in-95">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Settings className="h-5 w-5 text-purple-400 rotate-12" />
                  <div>
                    <h3 className="font-display text-base font-black text-white uppercase tracking-wider">
                      THIẾT LẬP NGUỒN AI & GIAO DIỆN
                    </h3>
                    <p className="text-[10px] text-slate-400 font-mono">ZENITH CORE PREFERENCES SYNC</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="rounded-xl border border-white/5 bg-white/5 p-1.5 text-slate-400 hover:bg-white/10 hover:text-white transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Content body */}
              <div className="space-y-5">
                
                {/* Feature 1: AI Source selection (API Key) */}
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4 space-y-3">
                  <span className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase flex items-center gap-1.5">
                    <Key className="h-3.5 w-3.5 text-yellow-400" />
                    NGUỒN AI (GEMINI)
                  </span>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 font-bold tracking-wider uppercase block">
                      Sử Dụng API Key Cá Nhân:
                    </label>
                    
                    <div className="relative">
                      <textarea
                        rows={2}
                        placeholder="AIzaSy... (Nhập Gemini API Key của riêng bạn tại đây)"
                        value={customKey}
                        onChange={(e) => setCustomKey(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 pl-3.5 pr-10 text-xs text-white placeholder-slate-600 transition focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 font-mono resize-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowKey(!showKey)}
                        className="absolute right-3 top-3.5 text-slate-500 hover:text-white"
                        title={showKey ? "Ẩn khóa" : "Hiển thị khóa"}
                      >
                        {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    
                    <p className="text-[9.5px] text-slate-500 font-light leading-relaxed">
                      Khóa API cá nhân sẽ được lưu trữ cục bộ tuyệt mật trong bộ nhớ trình duyệt (localStorage), không bao giờ gửi ra ngoài ngoại trừ trực tiếp tới cổng API Google.
                    </p>
                  </div>
                </div>

                {/* Feature 2: Font Size configuration in a clean interface */}
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase flex items-center gap-1.5">
                      <Type className="h-3.5 w-3.5 text-cyan-400" />
                      KÍCH THƯỚC CHỮ ĐỌC TRUYỆN
                    </span>
                    <span className="text-[10px] font-mono font-black text-cyan-400 bg-cyan-950/30 border border-cyan-500/20 px-2 py-0.5 rounded">
                      {Math.round((fontSize / 16) * 100)}% ({fontSize}px)
                    </span>
                  </div>
                  
                  <p className="text-[11px] text-slate-400">
                    Phóng to / thu nhỏ văn bản cốt truyện kỳ nhân và thần binh để đọc thoải mái hơn.
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => adjustFontSize(-1)}
                      disabled={fontSize <= 12}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-black/40 py-2 text-xs font-bold text-white transition hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Minus className="h-3.5 w-3.5" />
                      Giảm Chữ
                    </button>
                    <button
                      onClick={handleResetFontSize}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-slate-400 transition hover:bg-white/5 hover:text-white"
                      title="Khôi phục mặc định (16px)"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => adjustFontSize(1)}
                      disabled={fontSize >= 24}
                      className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-black/40 py-2 text-xs font-bold text-white transition hover:bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Tăng Chữ
                    </button>
                  </div>
                </div>

                {/* Feature 3: Custom Proxy & Proxy Key */}
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4 space-y-4">
                  <div className="space-y-3">
                    <span className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase flex items-center gap-1.5">
                      <Globe className="h-3.5 w-3.5 text-emerald-400" />
                      MÁY CHỦ PROXY RIÊNG (BASE URL)
                    </span>
                    
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Thiết lập cổng kết nối trung gian tùy chỉnh nếu bị chặn kết nối quốc tế hoặc muốn tối ưu tốc độ.
                    </p>

                    <input
                      type="text"
                      placeholder="Ví dụ: https://generativelanguage.googleapis.com"
                      value={customProxy}
                      onChange={(e) => setCustomProxy(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black/40 py-2 px-3.5 text-xs text-white placeholder-slate-600 transition focus:border-purple-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/5">
                    <span className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
                      <Key className="h-3.5 w-3.5 text-cyan-400" />
                      KEY PROXY
                    </span>
                    
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Nhập mã truy cập hoặc mã khóa bảo mật được yêu cầu bởi máy chủ Proxy của bạn (nếu có).
                    </p>

                    <input
                      type="password"
                      placeholder="Bỏ trống nếu Proxy không yêu cầu khóa xác thực..."
                      value={customProxyKey}
                      onChange={(e) => setCustomProxyKey(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 px-3.5 text-xs text-white placeholder-slate-600 transition focus:border-purple-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div className="flex flex-col space-y-1">
                      <span className="text-xs font-bold font-mono tracking-wider text-slate-300 uppercase flex items-center gap-1.5">
                        <span className={`h-2 w-2 rounded-full ${customProxyEnabled ? 'bg-emerald-500 animate-pulse' : 'bg-slate-600'}`} />
                        KÍCH HOẠT PROXY NÀY
                      </span>
                      <p className="text-[10px] text-slate-500 leading-relaxed">
                        Bật/tắt sử dụng máy chủ Proxy và mã khóa xác thực đã cấu hình.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCustomProxyEnabled(!customProxyEnabled)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 outline-none focus:ring-1 focus:ring-purple-500/50 ${
                        customProxyEnabled ? 'bg-purple-600' : 'bg-slate-800'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                          customProxyEnabled ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/5">
                    <span className="text-xs font-bold font-mono tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                      CHỌN MODEL GEMINI
                    </span>
                    
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Lựa chọn mô hình trí tuệ nhân tạo (Model) phù hợp để bồi đắp văn sử và thiết kế thế giới kỳ bảo.
                    </p>

                    <div className="relative">
                      <select
                        value={selectedModel}
                        onChange={(e) => setSelectedModel(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-black/40 py-2.5 px-3.5 text-xs text-white appearance-none cursor-pointer focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 font-mono"
                      >
                        <option value="gemini-3.0" className="bg-[#0d0d1a] text-white">gemini 3.0</option>
                        <option value="gemini-3.1-pro-preview" className="bg-[#0d0d1a] text-white">gemini 3.1 pro preview</option>
                        <option value="gemini-3.5-flash" className="bg-[#0d0d1a] text-white">gemini 3.5 flash</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Footer actions */}
              <div className="flex gap-3 pt-3 border-t border-white/10">
                <button
                  onClick={() => setShowSettings(false)}
                  className="flex-1 rounded-xl border border-white/10 py-3 text-xs font-bold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition"
                >
                  Đóng
                </button>
                
                <button
                  onClick={handleSaveSettings}
                  className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-3 text-xs font-bold text-white uppercase tracking-wider transition hover:opacity-95 shadow-lg shadow-purple-950/50"
                >
                  <Save className="h-4 w-4" />
                  Lưu Cấu Hình
                </button>
              </div>

              {/* Success Toast nested within the Modal container */}
              {savedSuccess && (
                <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 rounded-2xl border border-emerald-500/30 bg-emerald-950/95 py-4 text-center backdrop-blur shadow-2xl animate-fade-in flex flex-col items-center justify-center space-y-2 pointer-events-none">
                  <span className="h-8 w-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-lg">✓</span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Đã lưu cài đặt Zenith thành công!</span>
                </div>
              )}

            </div>
          </div>
        </div>
      )}
    </>
  );
}
