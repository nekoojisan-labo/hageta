import React from 'react';
import { Section } from './ui/Section';
import { HeartCrack, User, ShieldAlert, CloudRain } from 'lucide-react';

const problems = [
  {
    icon: <HeartCrack className="w-8 h-8 text-brand-primary" />,
    title: "全部、自分が悪い気がしてしまう",
    desc: "彼女の言葉の端々を思い出しては、「髪のせいだ」と結論づけて苦しくなる。"
  },
  {
    icon: <User className="w-8 h-8 text-brand-primary" />, // Using User metaphor for self-reflection
    title: "鏡を見るたびに、別れを思い出す",
    desc: "ふと自分の姿が映るたびに、自信を喪失したあの瞬間がフラッシュバックする。"
  },
  {
    icon: <ShieldAlert className="w-8 h-8 text-brand-primary" />,
    title: "「自分にはもう価値がない」",
    desc: "外見の変化＝男としての終了、という極端な思考から抜け出せなくなっている。"
  },
  {
    icon: <CloudRain className="w-8 h-8 text-brand-primary" />,
    title: "ひとりになると崩れそう",
    desc: "仕事中は平気なふりをしていても、夜、部屋で一人になると涙が止まらない。"
  }
];

export const Problem: React.FC = () => {
  return (
    <Section background="white">
      <div className="text-center mb-12 md:mb-16">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 leading-relaxed">
          「禿げたせいで振られた」と感じたとき、<br className="md:hidden" />心の中で起きていること。
        </h2>
        <p className="text-slate-500">あなたは今、こんな痛みを一人で抱えていませんか？</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {problems.map((item, index) => (
          <div 
            key={index} 
            className="bg-slate-50 p-6 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-slate-100"
          >
            <div className="mb-4 bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm text-brand-primary">
              {item.icon}
            </div>
            <h3 className="font-bold text-lg mb-3 text-slate-800">{item.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <p className="inline-block bg-brand-primary/5 text-brand-primary px-6 py-3 rounded-full font-medium text-sm md:text-base">
          その痛みは、あなただけのものではありません。
        </p>
      </div>
    </Section>
  );
};