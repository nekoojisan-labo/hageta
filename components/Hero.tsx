import React from 'react';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-12 pb-20 px-6 md:px-12 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50">
      {/* Decorative background blob */}
      <div className="absolute top-0 right-0 w-2/3 h-2/3 bg-gradient-to-bl from-cyan-100/40 to-transparent rounded-bl-[100px] -z-10 blur-3xl" />
      
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <div className="order-2 md:order-1 space-y-8 animate-fade-in-up">
          <div className="space-y-4">
            <Badge text="30代男性向け × 失恋 × 薄毛メンタルケア" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-slate-900">
              <span className="block mb-2">「禿げたせいで</span>
              <span className="block mb-4">振られた…」</span>
              <span className="block text-2xl md:text-3xl font-medium text-slate-600 mt-6">
                そう思った夜にだけ<br className="md:hidden"/>開いてほしい、1通の手紙。
              </span>
            </h1>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-md">
              「致命的に禿げた」と感じて、自分を責め続けている30代男性のための、<br className="hidden md:block"/>
              心を守り、少しだけ前を向くためのNOTEコンテンツ。
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <Button fullWidth={false} className="w-full md:w-auto shadow-brand-cta/30">
              この手紙を今すぐ読む
            </Button>
            <p className="text-xs md:text-sm text-slate-400 text-center md:text-left pl-2">
              今日の夜を、少しだけラクにしたいあなたへ
            </p>
          </div>
        </div>

        {/* Visual Content */}
        <div className="order-1 md:order-2 relative flex justify-center md:justify-end animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="relative w-full max-w-md aspect-[4/5] md:aspect-square">
            {/* Abstract/Mood Image */}
            <div className="absolute inset-0 rounded-[2rem] overflow-hidden shadow-2xl shadow-cyan-900/10 border-4 border-white">
              <img 
                src="https://picsum.photos/800/1000?grayscale" 
                alt="後ろ姿の30代男性のイメージ。優しい光の中にいる。" 
                className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay gradient for mood */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-transparent mix-blend-overlay" />
            </div>

            {/* Device Mockup Floating */}
            <div className="absolute -bottom-6 -left-6 w-40 md:w-48 bg-white rounded-xl shadow-xl p-3 animate-float z-10 border border-slate-100">
              <div className="w-full h-2 bg-slate-100 rounded-full mb-2" />
              <div className="w-2/3 h-2 bg-slate-100 rounded-full mb-4" />
              <div className="space-y-2">
                <div className="w-full h-1.5 bg-slate-50 rounded-full" />
                <div className="w-full h-1.5 bg-slate-50 rounded-full" />
                <div className="w-4/5 h-1.5 bg-slate-50 rounded-full" />
              </div>
              <div className="mt-3 flex justify-end">
                <div className="w-8 h-8 rounded-full bg-brand-secondary/20 flex items-center justify-center">
                   <div className="w-4 h-4 rounded-full bg-brand-secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};