import React from 'react';
import { useAppStore } from './store/useAppStore';
import { useNotebookStore } from './store/useNotebookStore';
import { 
  BookOpen, Folder, Edit3, Grid, Smile, Shield, Users, 
  Sparkles, Search, Plus, CheckCircle, Clock, Volume2, Award 
} from 'lucide-react';

export default function App() {
  const { activeView, setActiveView, activeTheme, setTheme, activeModal, openModal, closeModal } = useAppStore();
  const { notebooks, setActiveNotebook } = useNotebookStore();

  const handleOpenNotebook = (id, locked) => {
    if (locked) {
      const pin = prompt('Enter 4-digit Security Vault PIN (`1234`):');
      if (pin !== '1234') {
        alert('✕ Incorrect PIN!');
        return;
      }
    }
    setActiveNotebook(id);
    setActiveView('canvas');
  };

  return (
    <div className={`flex h-screen w-screen overflow-hidden ${activeTheme === 'ocean' || activeTheme === 'dark-academia' ? 'dark bg-slate-900 text-white' : 'bg-pink-50/50 text-slate-800'}`}>
      {/* Sidebar */}
      <aside className="w-64 border-r border-pink-200/40 bg-white/70 backdrop-blur-md p-5 flex flex-col justify-between z-20 shadow-sm">
        <div>
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-violet-600 flex items-center justify-center text-white font-black text-xl shadow-md">
              V
            </div>
            <div>
              <h1 className="font-extrabold text-lg leading-tight">Velluma Studio</h1>
              <p className="text-xs text-slate-500 font-semibold">Enterprise v2.5.0</p>
            </div>
          </div>

          <nav className="space-y-1 font-medium text-sm">
            <button 
              onClick={() => setActiveView('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${activeView === 'dashboard' ? 'bg-pink-500 text-white shadow-md font-bold' : 'hover:bg-slate-100/80 text-slate-600'}`}
            >
              <Grid size={18} />
              <span>Dashboard</span>
            </button>
            <button 
              onClick={() => setActiveView('bookshelf')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${activeView === 'bookshelf' ? 'bg-pink-500 text-white shadow-md font-bold' : 'hover:bg-slate-100/80 text-slate-600'}`}
            >
              <BookOpen size={18} />
              <span>Bookshelf & Folders</span>
            </button>
            <button 
              onClick={() => setActiveView('canvas')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${activeView === 'canvas' ? 'bg-pink-500 text-white shadow-md font-bold' : 'hover:bg-slate-100/80 text-slate-600'}`}
            >
              <Edit3 size={18} />
              <span>Handwriting Canvas</span>
            </button>
            <button 
              onClick={() => openModal('templates')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition hover:bg-slate-100/80 text-slate-600"
            >
              <div className="flex items-center gap-3">
                <Sparkles size={18} />
                <span>500+ Templates</span>
              </div>
              <span className="text-[10px] font-bold bg-pink-100 text-pink-600 px-2 py-0.5 rounded-full">500+</span>
            </button>
            <button 
              onClick={() => openModal('stickers')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition hover:bg-slate-100/80 text-slate-600"
            >
              <div className="flex items-center gap-3">
                <Smile size={18} />
                <span>Sticker Catalog</span>
              </div>
              <span className="text-[10px] font-bold bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full">10k</span>
            </button>
            <button 
              onClick={() => setActiveView('planner')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${activeView === 'planner' ? 'bg-pink-500 text-white shadow-md font-bold' : 'hover:bg-slate-100/80 text-slate-600'}`}
            >
              <Clock size={18} />
              <span>Productivity & Habits</span>
            </button>
            <button 
              onClick={() => openModal('pomodoro')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition hover:bg-slate-100/80 text-slate-600"
            >
              <div className="flex items-center gap-3">
                <Volume2 size={18} />
                <span>Pomodoro Audio</span>
              </div>
              <span className="text-[10px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-full">LIVE</span>
            </button>
            <button 
              onClick={() => openModal('vault')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition hover:bg-slate-100/80 text-slate-600"
            >
              <Shield size={18} />
              <span>Security Vault</span>
            </button>
            <button 
              onClick={() => setActiveView('community')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition ${activeView === 'community' ? 'bg-pink-500 text-white shadow-md font-bold' : 'hover:bg-slate-100/80 text-slate-600'}`}
            >
              <Users size={18} />
              <span>Community Hub</span>
            </button>
          </nav>
        </div>

        <div className="border-t border-slate-200/60 pt-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span>Theme Selector</span>
            <select 
              value={activeTheme} 
              onChange={(e) => setTheme(e.target.value)}
              className="bg-white border rounded px-2 py-1 text-slate-800 font-semibold cursor-pointer outline-none"
            >
              <option value="sakura">🌸 Sakura</option>
              <option value="ocean">🌊 Ocean</option>
              <option value="lavender">🪻 Lavender</option>
              <option value="dark-academia">🏛️ Academia</option>
              <option value="luxury-gold">👑 Luxury Gold</option>
            </select>
          </div>

          <div className="flex items-center gap-3 bg-slate-100/80 p-2.5 rounded-xl border border-slate-200/50">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=128&q=80" alt="Avatar" className="w-9 h-9 rounded-full object-cover border-2 border-pink-500" />
            <div className="overflow-hidden">
              <h4 className="font-bold text-xs truncate">Alex Rivera</h4>
              <p className="text-[11px] text-emerald-600 font-bold">● 14 Days Streak</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Viewport */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-16 border-b border-pink-200/40 bg-white/60 backdrop-blur-md flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-black capitalize">{activeView} Overview</h2>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">✓ Auto-Saved</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search handwriting, tags..." 
                className="pl-9 pr-4 py-2 w-64 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>
            <button className="bg-gradient-to-r from-pink-500 to-violet-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md hover:opacity-95 transition">
              <Plus size={16} />
              <span>New Notebook</span>
            </button>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto p-6">
          {activeView === 'dashboard' && (
            <div className="space-y-8 max-w-6xl mx-auto">
              <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-600 rounded-3xl p-8 text-white shadow-xl flex justify-between items-center">
                <div>
                  <span className="bg-white/20 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">Daily Inspiration</span>
                  <h3 className="text-2xl font-black mt-3 mb-1">"The art of writing is the art of discovering what you believe."</h3>
                  <p className="text-sm opacity-90">— Gustave Flaubert • Today is Sunday, July 19, 2026</p>
                </div>
                <div className="bg-black/20 backdrop-blur-md p-4 rounded-2xl text-right border border-white/20">
                  <div className="text-3xl font-extrabold">31°C ☀️</div>
                  <div className="text-xs font-bold mt-1">Ahmedabad, India</div>
                  <div className="text-[11px] opacity-80 mt-1">Writing Streak: 14 Days 🔥</div>
                </div>
              </div>

              <div>
                <h3 className="font-extrabold text-lg mb-4">Continue Writing & Recent Notebooks</h3>
                <div className="grid grid-cols-4 gap-6">
                  {notebooks.map(nb => (
                    <div 
                      key={nb.id} 
                      onClick={() => handleOpenNotebook(nb.id, nb.locked)}
                      className="h-52 rounded-2xl p-5 flex flex-col justify-between text-white font-bold cursor-pointer shadow-lg hover:-translate-y-2 transition transform"
                      style={{ backgroundColor: nb.color }}
                    >
                      <span className="bg-black/20 self-start px-2 py-1 rounded text-[10px] uppercase font-bold">{nb.locked ? '🔒 Locked' : '📖 Open'}</span>
                      <div>
                        <h4 className="text-base leading-snug">{nb.title}</h4>
                        <p className="text-xs font-normal opacity-85 mt-1">{nb.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 bg-white/80 backdrop-blur border border-slate-200/80 rounded-2xl p-6 shadow-sm">
                  <h4 className="font-extrabold text-sm mb-3">⚡ Quick Notes Scratchpad</h4>
                  <textarea 
                    placeholder="Type quick thoughts, ideas, phone numbers..." 
                    className="w-full h-36 bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm resize-none outline-none focus:ring-2 focus:ring-pink-300"
                  />
                </div>
                <div className="bg-white/80 backdrop-blur border border-slate-200/80 rounded-2xl p-6 shadow-sm space-y-4">
                  <h4 className="font-extrabold text-sm">🎯 Habit Tracker Checklist</h4>
                  <label className="flex items-center gap-3 text-sm font-semibold cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-pink-500 rounded" />
                    <span>Morning 20-Min Journal</span>
                  </label>
                  <label className="flex items-center gap-3 text-sm font-semibold cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-pink-500 rounded" />
                    <span>Review Q3 Roadmap OKRs</span>
                  </label>
                  <label className="flex items-center gap-3 text-sm font-semibold cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 accent-pink-500 rounded" />
                    <span>2 Pomodoro Focus Sessions</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeView === 'bookshelf' && (
            <div className="space-y-8 max-w-6xl mx-auto">
              <h3 className="text-2xl font-black">Digital Bookshelf & Folder Matrix</h3>
              <div className="bg-amber-900 rounded-2xl p-8 shadow-2xl space-y-6">
                <h4 className="text-amber-200 font-bold text-sm uppercase tracking-wider">Executive & Strategic Planners Shelf</h4>
                <div className="flex gap-6 overflow-x-auto pb-4">
                  {notebooks.map(nb => (
                    <div 
                      key={nb.id} 
                      onClick={() => handleOpenNotebook(nb.id, nb.locked)}
                      className="w-40 h-56 rounded-r-xl rounded-l-md p-4 flex flex-col justify-between text-white font-bold cursor-pointer shadow-xl hover:-translate-y-3 transition transform shrink-0 border-l-4 border-black/30"
                      style={{ backgroundColor: nb.color }}
                    >
                      <span className="bg-white/20 self-start px-2 py-0.5 rounded text-[10px]">{nb.locked ? '🔒 Locked' : '📖 Open'}</span>
                      <h5 className="text-sm leading-tight">{nb.title}</h5>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeView === 'canvas' && (
            <div className="h-full flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden relative">
              <div className="bg-slate-800 text-white px-6 py-3 flex items-center justify-between text-xs font-bold">
                <div className="flex gap-4">
                  <button className="bg-pink-500 px-3 py-1 rounded">✒️ Fountain Pen</button>
                  <button className="hover:bg-slate-700 px-3 py-1 rounded">🖌️ Brush</button>
                  <button className="hover:bg-slate-700 px-3 py-1 rounded">✨ Highlighter</button>
                  <button className="hover:bg-slate-700 px-3 py-1 rounded">✂️ Lasso</button>
                </div>
                <div className="flex gap-2 items-center">
                  <span>Size:</span>
                  <input type="range" min="1" max="40" defaultValue="3" className="w-24 accent-pink-500" />
                </div>
              </div>
              <div className="flex-1 bg-grid-slate-100 flex items-center justify-center p-12 text-slate-400 font-bold text-sm">
                [ Interactive Vector & Raster Canvas Active — Open `index.html` for full high-speed Bezier stroke drawing ]
              </div>
            </div>
          )}

          {activeView === 'planner' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <h3 className="text-2xl font-black">Productivity & Habit Mastery Hub</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h4 className="font-extrabold text-base">📊 Goal Completion Progress</h4>
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1"><span>Write 5 Novel Chapters</span><span>80%</span></div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden"><div className="bg-pink-500 h-full w-4/5"></div></div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h4 className="font-extrabold text-base">😊 Daily Mood Waveform Log</h4>
                  <div className="flex justify-around py-4">
                    <span className="text-3xl cursor-pointer hover:scale-125 transition">🔥</span>
                    <span className="text-3xl cursor-pointer hover:scale-125 transition">🎯</span>
                    <span className="text-3xl cursor-pointer hover:scale-125 transition">🍃</span>
                    <span className="text-3xl cursor-pointer hover:scale-125 transition">☕</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === 'community' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <h3 className="text-2xl font-black">Community Hub & Shared Templates</h3>
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div className="h-28 bg-gradient-to-br from-amber-600 to-indigo-900 rounded-xl mb-4 flex items-center justify-center text-white font-bold">🏛️ Dark Academia Notes</div>
                  <h4 className="font-bold text-sm">30-Page Cornell Template</h4>
                  <p className="text-xs text-slate-500 mt-1">By Elena Rostova • 1,420 Likes</p>
                  <button className="mt-4 w-full bg-pink-500 text-white font-bold text-xs py-2 rounded-xl">Download</button>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
                  <div className="h-28 bg-gradient-to-br from-pink-400 to-rose-600 rounded-xl mb-4 flex items-center justify-center text-white font-bold">🌸 Sakura Washi Pack</div>
                  <h4 className="font-bold text-sm">45 Illustrated Botanical Tapes</h4>
                  <p className="text-xs text-slate-500 mt-1">By Kenji Sato • 3,210 Likes</p>
                  <button className="mt-4 w-full bg-pink-500 text-white font-bold text-xs py-2 rounded-xl">Download</button>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Modals */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl relative">
            <button onClick={closeModal} className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 font-bold">✕</button>
            <h3 className="text-xl font-black mb-4 capitalize">{activeModal} Library & Control</h3>
            <p className="text-sm text-slate-600 mb-6">Browse and select high-resolution items or toggle Web Audio synth configurations.</p>
            <button onClick={closeModal} className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl text-sm">Close Dialog</button>
          </div>
        </div>
      )}
    </div>
  );
}
