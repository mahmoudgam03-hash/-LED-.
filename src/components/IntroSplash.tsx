import React from 'react';
import { Sparkles } from 'lucide-react';

interface IntroSplashProps {
  onDismiss: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onDismiss }) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="الترحيب الافتتاحي"
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.18)_0%,rgba(56,189,248,0.08)_45%,transparent_72%)] animate-pulse-glow pointer-events-none" />

      <div className="relative z-10 text-center max-w-3xl w-full">
        <div className="inline-flex items-center justify-center mb-5 p-4 rounded-2xl border border-amber-500/40 bg-amber-500/10">
          <Sparkles className="w-10 h-10 text-amber-400" />
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white mb-3 leading-tight">
          مهندس <span className="gold-gradient-text">محمود شعبان</span>
        </h1>
        <p className="text-base sm:text-xl text-gray-300 font-medium mb-7">
          للدعاية والإعلان والتكنولوجيا · المنيا - بني مزار
        </p>

        {/* Welcome & Blessings Card with multi-color spectrum border and كلام نور glow */}
        <div className="spectrum-border-frame p-[1.5px] rounded-2xl mb-8 max-w-2xl mx-auto shadow-2xl">
          <div className="bg-zinc-950/95 rounded-[15px] px-6 py-6 sm:px-8 sm:py-7 backdrop-blur-xl">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 noor-gold-text">
              مهندس محمود شعبان للدعاية والإعلان يرحب بكم
            </h2>
            <p className="text-lg sm:text-xl font-bold mb-2 noor-cyan-text">
              صلى علي النبي صلى الله عليه وسلم
            </p>
            <p className="text-sm sm:text-base font-semibold text-gray-200">
              سبحان الله وبحمده سبحان الله العظيم
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="px-8 py-3.5 bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-black font-black text-base sm:text-lg rounded-xl shadow-[0_0_28px_rgba(212,175,55,0.45)] hover:brightness-110 transition duration-200 cursor-pointer"
        >
          الدخول إلى الموقع
        </button>
      </div>
    </div>
  );
};
