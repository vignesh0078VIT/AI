
import React from 'react';
import Header from './components/Header';
import Background from './components/Background';
import ChatInterface from './components/ChatInterface';
import InfoPanel from './components/InfoPanel';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full text-white flex flex-col font-sans overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-100">
      <Background />
      <Header />

      {/* Main Content Layout */}
      <main className="flex-1 w-full max-w-[1800px] mx-auto p-4 md:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-100px)]">
        
        {/* Center Chat Area - Enforced 60% height minimum on desktop */}
        <section className="lg:col-span-9 flex flex-col h-full min-h-[60vh] relative z-10 perspective-1000">
          <ChatInterface />
        </section>

        {/* Right Side Info Panel - Hidden on mobile, visible on large screens */}
        <aside className="hidden lg:flex lg:col-span-3 flex-col h-full min-h-[500px] relative z-10">
           <InfoPanel />
        </aside>

        {/* Mobile only info hint */}
        <div className="lg:hidden text-center text-xs text-slate-500 pb-safe">
          Tap header icon for system status
        </div>

      </main>
    </div>
  );
};

export default App;
