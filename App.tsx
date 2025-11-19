import React from 'react';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Solution } from './components/Solution';
import { ContentPreview } from './components/ContentPreview';
import { Author } from './components/Author';
import { Future } from './components/Future';
import { FinalCTA } from './components/FinalCTA';

const App: React.FC = () => {
  return (
    <main className="min-h-screen w-full bg-brand-bg font-sans text-brand-text overflow-x-hidden">
      <Hero />
      <Problem />
      <Solution />
      <ContentPreview />
      <Author />
      <Future />
      <FinalCTA />
      
      {/* Simple Footer */}
      <footer className="bg-slate-900 text-slate-600 py-8 text-center text-xs border-t border-slate-800">
        <p>© 2023 Mental Care Note. All rights reserved.</p>
        <p className="mt-2">このサイトはデモ用に作成されたランディングページです。</p>
      </footer>
    </main>
  );
};

export default App;