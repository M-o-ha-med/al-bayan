import React, { useState } from 'react'
import { FiSearch } from "react-icons/fi";
import type { SurahVerse } from './Type/SurahVerse';
import Card from './Components/Card.tsx';
import axios from 'axios'
import logoImage from './assets/logo.png';

function App() {
  const [SearchQuery, setSearchQuery] = useState<string>('');
  const [isFormSubmitted, setIsFormSubmitted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [SearchResult, setSearchResult] = useState<SurahVerse[]>([]);

  async function SubmitQuery(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/search', { "query": SearchQuery })
      setSearchResult(response.data);
      setIsFormSubmitted(true);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 selection:bg-emerald-100">
      {/* Decorative Background Element */}
      <div className="fixed inset-0 z-0 opacity-5 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 rounded-full bg-emerald-500 blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-teal-500 blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        {isFormSubmitted ? (
          <div className="flex flex-col gap-6 items-center py-12 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Minimal Header for Result Page */}
            <div className="w-full flex justify-between items-center mb-8 border-b border-emerald-100 pb-4">
              <h2 className="text-xl font-semibold text-emerald-900 italic">Results for: "{SearchQuery}"</h2>
              <button 
                onClick={() => setIsFormSubmitted(false)}
                className="text-sm text-emerald-700 hover:text-emerald-500 underline underline-offset-4"
              >
                New Search
              </button>
            </div>

            {SearchResult.map((item, index) => (
              <Card {...item} key={index} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-8 items-center justify-center h-screen">
            {/* Brand Section */}
            <div className="text-center space-y-2">
              <div className="mx-auto w-50 h-50 bg-transparent flex items-center justify-center mb-6">
                 <img src={logoImage}/>
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900 tracking-tight">
                Al-Bayan <span className="font-light text-emerald-700">Search</span>
              </h2>
              <p className="text-slate-500 font-medium">Deep semantic search for the Holy Quran</p>
            </div>

            {/* Form Section */}
            <form 
              className="group flex flex-row gap-2 w-full max-w-2xl items-center p-2 bg-white border border-emerald-100 rounded-2xl shadow-2xl shadow-emerald-100/50 transition-all focus-within:ring-2 focus-within:ring-emerald-500/20" 
              onSubmit={e => SubmitQuery(e)}
            >
              <input 
                type='text' 
                className='w-full h-14 px-4 bg-transparent border-none focus:outline-none text-lg placeholder:text-slate-300' 
                onChange={e => setSearchQuery(e.target.value)} 
                placeholder='Explore verses, tafsir, or meanings...' 
              />
              <button 
                type='submit' 
                disabled={isLoading}
                className='flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-8 h-14 rounded-xl font-semibold transition-all active:scale-95 disabled:opacity-50'
              >
                {isLoading ? "Searching..." : <><FiSearch className="stroke-[3px]" /> Search</>}
              </button>
            </form>
            
            <p className="text-xs text-slate-400 uppercase tracking-widest mt-4">Discover the wisdom of the revelation</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App