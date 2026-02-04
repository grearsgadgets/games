
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import GameCard from './components/GameCard';
import { GameMode } from './types';
import { GAMES } from './constants';
import NeonDash from './games/NeonDash';
import AIQuest from './games/AIQuest';
import SnakeIO from './games/SnakeIO';
import { gemini } from './services/geminiService';
import { Sparkles, Trophy, User } from 'lucide-react';

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameMode>(GameMode.IDLE);
  const [announcerText, setAnnouncerText] = useState("Welcome to the Nexus, Traveler.");
  const [highScore, setHighScore] = useState(0);

  const handleGameSelect = (mode: string) => {
    setActiveGame(mode as GameMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setAnnouncerText("Initiating neural link... Stand by.");
  };

  const handleGameOver = async (score: number) => {
    if (score > highScore) setHighScore(score);
    try {
      const comment = await gemini.getGameMasterCommentary(score, "Nexus Challenge");
      setAnnouncerText(comment || `Impressive! You scored ${score}.`);
    } catch {
      setAnnouncerText(`Battle concluded. Final Score: ${score}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white">
      <Navbar onHome={() => setActiveGame(GameMode.IDLE)} />

      {/* Main Content */}
      <main className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Active Game Section */}
          {activeGame !== GameMode.IDLE ? (
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
                <div>
                  <h2 className="text-3xl font-orbitron font-black text-indigo-400 flex items-center gap-3">
                    <Sparkles className="w-8 h-8" />
                    {GAMES.find(g => g.id === activeGame)?.title}
                  </h2>
                  <p className="text-slate-400 mt-2 italic">{announcerText}</p>
                </div>
                <button 
                  onClick={() => setActiveGame(GameMode.IDLE)}
                  className="text-slate-500 hover:text-white transition-colors underline underline-offset-4"
                >
                  Return to Dashboard
                </button>
              </div>

              {activeGame === GameMode.SNAKE_IO && <SnakeIO />}
              {activeGame === GameMode.NEON_DASH && <NeonDash onGameOver={handleGameOver} />}
              {activeGame === GameMode.TEXT_ADVENTURE && <AIQuest />}
              {activeGame === GameMode.PATTERN_NEXUS && (
                <div className="glass p-20 rounded-2xl text-center">
                  <h3 className="text-2xl font-bold mb-4">Neural Nexus - Calibration Required</h3>
                  <p className="text-slate-400 max-w-md mx-auto">This neural link is currently under maintenance. Please check back in the next epoch.</p>
                </div>
              )}
            </section>
          ) : (
            <>
              {/* Hero Dashboard */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <Hero onPlay={() => setActiveGame(GameMode.SNAKE_IO)} />
                </div>
                
                {/* User Stats Card */}
                <div className="glass rounded-2xl p-8 border border-slate-800 flex flex-col gap-6">
                  <div className="flex items-center gap-4 border-b border-slate-800 pb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-400 p-1">
                      <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                        <User className="w-8 h-8 text-indigo-400" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-orbitron font-bold text-lg">NEON_PILOT_42</h3>
                      <p className="text-xs text-indigo-400 tracking-widest font-bold">LEVEL 12 ARCHON</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">HIGHEST SCORE</span>
                      <span className="font-orbitron text-white">{highScore}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-400">QUESTS COMPLETED</span>
                      <span className="font-orbitron text-white">12</span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[65%] shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                    </div>
                  </div>

                  <div className="mt-auto">
                    <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      GLOBAL LEADERBOARD
                    </button>
                  </div>
                </div>
              </div>

              {/* Game Grid */}
              <section>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-orbitron font-bold tracking-tight">AVAILABLE LINKS</h2>
                  <div className="h-px flex-1 mx-8 bg-slate-800" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {GAMES.map(game => (
                    <GameCard 
                      key={game.id} 
                      game={game} 
                      onClick={handleGameSelect} 
                    />
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 grayscale hover:grayscale-0 transition-all cursor-default">
            <span className="font-orbitron text-sm font-bold tracking-tighter text-slate-500">
              POWERED BY GEMINI ENGINE
            </span>
          </div>
          <div className="flex gap-8 text-sm text-slate-500 font-semibold">
            <a href="#" className="hover:text-indigo-400 transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">TERMS</a>
            <a href="#" className="hover:text-indigo-400 transition-colors">DEVELOPERS</a>
          </div>
          <p className="text-slate-600 text-xs">© 2124 NEXUS ENTERTAINMENT SYSTEMS</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
