import React from 'react';
import { Section } from './ui/Section';
import { ArrowRight, Smile, Zap } from 'lucide-react';

export const Solution: React.FC = () => {
  return (
    <Section background="light">
      <div className="text-center mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          このNOTEが変えようとしているのは、<br />
          <span className="bg-gradient-to-r from-brand-secondary/40 to-brand-secondary/10 px-1">
            『髪』ではなく『心の重さ』
          </span>
          です。
        </h2>
      </div>

      <div className="space-y-12 md:space-y-24">
        {/* Row 1 */}
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-1/2 flex justify-center order-1 md:order-1">
             <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-slate-200 rounded-full blur-2xl opacity-50"></div>
                <div className="relative bg-white p-6 rounded-3xl shadow-xl h-full flex flex-col items-center justify-center text-center border border-slate-100">
                    <div className="mb-4 text-4xl">⚖️</div>
                    <p className="font-bold text-slate-700">価値観の整理</p>
                </div>
             </div>
          </div>
          <div className="w-full md:w-1/2 order-2 md:order-2">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-brand-primary"></div>
              <div className="space-y-6">
                <div className="opacity-60">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">BEFORE</p>
                  <p className="text-slate-600">「禿げた＝価値がない男」と決めつけて、自分の全てを否定してしまう。</p>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="text-slate-300 rotate-90 md:rotate-0" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-1">AFTER</p>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    <span className="underline decoration-brand-secondary decoration-4 underline-offset-4">「彼女の価値観」と「自分の価値」</span>
                    を<br/>切り分けて考えられる
                  </h3>
                  <p className="text-slate-600 text-sm">振られた事実は変わらなくても、自分への攻撃を止めることができます。</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="w-full md:w-1/2 order-2 md:order-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-brand-secondary"></div>
              <div className="space-y-6">
                <div className="opacity-60">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">BEFORE</p>
                  <p className="text-slate-600">未来の恋愛なんて想像したくもない。もう一生ひとりだと感じる。</p>
                </div>
                <div className="flex justify-center">
                   <ArrowRight className="text-slate-300 rotate-90 md:rotate-0" />
                </div>
                <div>
                  <p className="text-xs font-bold text-brand-secondary uppercase tracking-wider mb-1">AFTER</p>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    いつかまた誰かを<span className="underline decoration-brand-primary/30 decoration-4 underline-offset-4">好きになれそうだ</span>、と<br/>ほんの少し感じられる
                  </h3>
                  <p className="text-slate-600 text-sm">無理にポジティブになる必要はありません。ただ「可能性」を思い出せるように。</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-center order-1 md:order-2">
             <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-yellow-100 rounded-full blur-2xl opacity-50"></div>
                <div className="relative bg-white p-6 rounded-3xl shadow-xl h-full flex flex-col items-center justify-center text-center border border-slate-100">
                    <div className="mb-4 text-4xl">🌱</div>
                    <p className="font-bold text-slate-700">未来への種まき</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </Section>
  );
};