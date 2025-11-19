import React from 'react';
import { Section } from './ui/Section';
import { CheckCircle2 } from 'lucide-react';

const futures = [
  "『禿げた自分＝終わった自分』という考えが、少しだけゆるんでいる。",
  "彼女との出来事を、『全部自分が悪い』だけではない視点で見られている。",
  "『今日だけはちゃんと寝てみようかな』と思えている。"
];

export const Future: React.FC = () => {
  return (
    <Section background="light">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-10">
          このNOTEを読み終えたあと、<br/>
          あなたに感じていてほしいこと。
        </h2>

        <div className="grid gap-4">
          {futures.map((text, index) => (
            <div 
              key={index} 
              className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4 md:gap-6 text-left hover:border-brand-primary/30 transition-colors"
            >
              <CheckCircle2 className="w-6 h-6 md:w-8 md:h-8 text-brand-secondary flex-shrink-0" />
              <p className="text-slate-800 font-medium text-sm md:text-lg">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-cyan-50 rounded-2xl inline-block">
           <p className="text-brand-primary font-bold text-sm md:text-base">
             劇的な変化でなくていい。<br/>
             まずは「今夜、心が折れてしまわないこと」が目標です。
           </p>
        </div>
      </div>
    </Section>
  );
};