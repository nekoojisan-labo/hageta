import React from 'react';
import { Section } from './ui/Section';

export const Author: React.FC = () => {
  return (
    <Section background="warm">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-yellow-100/50 flex flex-col md:flex-row gap-8 items-center">
          
          <div className="w-24 h-24 md:w-32 md:h-32 flex-shrink-0 bg-slate-100 rounded-full overflow-hidden shadow-inner">
            <img 
               src="https://picsum.photos/seed/author/200" 
               alt="Author" 
               className="w-full h-full object-cover grayscale opacity-70"
            />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <div>
               <h2 className="text-xl font-bold text-slate-800 mb-1">この手紙を書いた人</h2>
               <p className="text-xs text-slate-400">メンタルケア・ライター / 30代男性</p>
            </div>
            
            <p className="text-slate-600 leading-loose text-sm md:text-base">
              私自身もかつて、外見の変化に悩み、対人関係で深く傷ついた経験があります。
              「<span className="font-bold text-slate-800 decoration-brand-secondary underline decoration-2 underline-offset-2">禿げた自分は終わった</span>」と思い込み、誰にも相談できずに夜を過ごすつらさは、言葉にできないほど重いものです。
            </p>
            <p className="text-slate-600 leading-loose text-sm md:text-base">
              このNOTEは、心理学的なアプローチと私自身の実体験をベースに、
              「傷ついた友人に手紙を書くように」作成しました。
              これは医療行為ではありませんが、あなたの心に寄り添う「言葉の処方箋」になればと願っています。
            </p>
          </div>

        </div>
      </div>
    </Section>
  );
};