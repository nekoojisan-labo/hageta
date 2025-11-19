import React from 'react';
import { Section } from './ui/Section';

const chapters = [
  {
    title: "今、あなたの心の中で起きていること",
    desc: "ただの失恋ではなく、自己否定が重なっている複雑な心理状態を一緒に整理・分解していきます。"
  },
  {
    title: "「見た目のせいで振られた」と感じたときの残酷さ",
    desc: "なぜこれほどまでに傷つくのか。男性としてのプライドとコンプレックスの深い関係性について。"
  },
  {
    title: "本当に「あなたの全部」が否定されたわけではない",
    desc: "髪の問題と、あなたという人間の本質的な価値。この2つがごちゃ混ぜになっている思考を紐解きます。"
  },
  {
    title: "これから少しずつ心を守るためにできること",
    desc: "今日から実践できる、鏡の前での考え方、夜の過ごし方、思考のループを止める小さな習慣。"
  },
  {
    title: "今はまだ痛くていい。少しずつで大丈夫です",
    desc: "無理に立ち直ろうとしないでください。回復までのロードマップと、優しい着地点。"
  }
];

export const ContentPreview: React.FC = () => {
  return (
    <Section background="white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
          NOTEの中身を少しだけご紹介
        </h2>

        <div className="relative space-y-8">
          {/* Vertical line for desktop */}
          <div className="absolute left-4 md:left-8 top-4 bottom-4 w-0.5 bg-slate-100 -z-10 hidden md:block"></div>

          {chapters.map((chapter, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-6 group">
              <div className="flex-shrink-0 flex md:block items-center gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-brand-bg rounded-2xl flex items-center justify-center border-2 border-brand-primary/10 group-hover:border-brand-secondary transition-colors duration-300 shadow-sm">
                  <span className="text-xl md:text-2xl font-black text-brand-primary/80">
                    0{index + 1}
                  </span>
                </div>
                <div className="h-0.5 bg-slate-100 flex-grow md:hidden"></div>
              </div>
              
              <div className="bg-slate-50 p-6 rounded-2xl flex-grow border border-slate-100 group-hover:shadow-md transition-all">
                <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2">
                  {chapter.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {chapter.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};