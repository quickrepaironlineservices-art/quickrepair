import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const LANG_KEY = 'qr_lang';

const LANGUAGES = [
  { code: 'hi', label: 'हिंदी', sublabel: 'Hindi' },
  { code: 'en', label: 'English', sublabel: 'English' },
  { code: 'bn', label: 'বাংলা', sublabel: 'Bengali' },
  { code: 'ta', label: 'தமிழ்', sublabel: 'Tamil' },
];

export default function LanguagePopup() {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(LANG_KEY);
    if (!stored) {
      // Small delay so the page renders first
      const id = setTimeout(() => {
        setVisible(true);
        setAnimating(true);
      }, 400);
      return () => clearTimeout(id);
    }
  }, []);

  function handleSelect(code: string) {
    localStorage.setItem(LANG_KEY, code);
    setAnimating(false);
    setTimeout(() => setVisible(false), 300);
  }

  function handleDismiss() {
    localStorage.setItem(LANG_KEY, 'en');
    setAnimating(false);
    setTimeout(() => setVisible(false), 300);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{
        backgroundColor: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(4px)',
        opacity: animating ? 1 : 0,
        transition: 'opacity 0.3s ease',
      }}
      onClick={handleDismiss}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl p-7 shadow-2xl"
        style={{
          backgroundColor: '#111111',
          border: '1px solid rgba(255,215,0,0.2)',
          transform: animating ? 'scale(1) translateY(0)' : 'scale(0.92) translateY(16px)',
          opacity: animating ? 1 : 0,
          transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), opacity 0.3s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110 active:scale-95"
          style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: '#aaa' }}
          aria-label="Close language selector"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div
            className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-4 text-2xl"
            style={{ background: 'linear-gradient(135deg, #FFD700, #FF8C42)' }}
          >
            🌐
          </div>
          <h2 className="text-white font-bold text-xl mb-1">Choose Your Language</h2>
          <p className="text-gray-500 text-sm">अपनी भाषा चुनें • Choose your language</p>
        </div>

        {/* Language buttons */}
        <div className="grid grid-cols-2 gap-3">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className="flex flex-col items-center justify-center gap-1 py-4 px-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                backgroundColor: 'rgba(255,215,0,0.07)',
                border: '1px solid rgba(255,215,0,0.15)',
                color: '#fff',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(255,215,0,0.15)';
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,215,0,0.4)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(255,215,0,0.07)';
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,215,0,0.15)';
              }}
            >
              <span className="text-xl font-bold" style={{ color: '#FFD700' }}>{lang.label}</span>
              <span className="text-xs text-gray-400">{lang.sublabel}</span>
            </button>
          ))}
        </div>

        <p className="text-center text-gray-600 text-xs mt-5">
          You can change this anytime by refreshing the page
        </p>
      </div>
    </div>
  );
}
