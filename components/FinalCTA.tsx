import React from 'react';
import { Button } from './ui/Button';
import { Section } from './ui/Section';

export const FinalCTA: React.FC = () => {
  return (
    <Section background="dark" className="relative overflow-hidden">
       {/* Decorative background elements */}
       <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-brand-primary rounded-full blur-[100px]"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-brand-secondary rounded-full blur-[100px]"></div>
       </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-wide">
            一番つらいのは、<br className="md:hidden"/>きっと“今夜”だから。
          </h2>
          <p className="text-slate-300 text-lg">
            その夜を、少しだけラクにするための<br className="md:hidden"/>1通の手紙です。
          </p>
        </div>

        <div className="py-4">
          <Button className="mx-auto text-xl px-10 py-5 shadow-orange-900/20 hover:shadow-orange-900/40">
            この手紙を今すぐ読む
          </Button>
        </div>

        <div className="space-y-2 text-sm text-slate-400">
          <p>スマホで今すぐ読めます。読むのに必要なのは、10〜15分だけ。</p>
          <p className="text-slate-500">泣いてもいい。途中で止めてもいい。それでも大丈夫なNOTEです。</p>
        </div>
      </div>
    </Section>
  );
};