'use client';

import Link from 'next/link';
import { feelings, timelineNodes, genres } from '@/data';
import { useState } from 'react';

export default function Home() {
  const [activeFeelingTab, setActiveFeelingTab] = useState<'keywords' | 'ai'>('keywords');

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 p-6 md:p-12 font-sans selection:bg-white selection:text-black">
      <header className="mb-24 max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-8xl font-bold mb-6 tracking-tighter">
          Music Explore
        </h1>
        <p className="text-neutral-400 text-xl md:text-2xl leading-relaxed">
          以<span className="text-white font-medium">音乐类型</span>为核心，通过多维视角探索声音的宇宙。
        </p>
      </header>

      <div className="max-w-7xl mx-auto space-y-32">
        
        {/* Entry 1: Genre (The Core) */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">01</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">按音乐类型探索 (Genre)</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {genres.map((genre) => (
              <Link
                key={genre.id}
                href={`/genre/${genre.id}`}
                className="group flex flex-col p-6 bg-neutral-900 border border-neutral-800 rounded-2xl hover:bg-neutral-800 hover:border-neutral-700 transition-all"
              >
                <span className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {genre.name}
                </span>
                <span className="text-xs text-neutral-500 line-clamp-2">
                  {genre.description}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Entry 2: Feeling */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">02</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">按情绪/氛围探索 (Feeling)</h2>
          </div>

          <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-2 md:p-8">
            {/* Tabs */}
            <div className="flex gap-2 mb-8 p-1 bg-black/20 rounded-xl w-fit mx-auto md:mx-0">
              <button
                onClick={() => setActiveFeelingTab('keywords')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFeelingTab === 'keywords'
                    ? 'bg-neutral-800 text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                情绪关键词
              </button>
              <button
                onClick={() => setActiveFeelingTab('ai')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeFeelingTab === 'ai'
                    ? 'bg-neutral-800 text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-300'
                }`}
              >
                AI 情绪对话 (待开发)
              </button>
            </div>

            {/* Content */}
            {activeFeelingTab === 'keywords' ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {feelings.map((f) => (
                  <Link
                    key={f.id}
                    href={`/feeling/${f.id}`}
                    className={`relative aspect-[16/9] md:aspect-[2/1] flex items-center justify-center rounded-xl overflow-hidden group ${f.color}`}
                  >
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <span className="relative z-10 text-xl font-bold text-white tracking-tight group-hover:scale-105 transition-transform">
                      {f.label}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-neutral-500 border-2 border-dashed border-neutral-800 rounded-xl">
                <span className="text-4xl mb-4">🤖</span>
                <p className="text-lg font-medium">AI 情绪对话功能正在开发中...</p>
                <p className="text-sm mt-2 opacity-60">Coming Soon in v0.2</p>
              </div>
            )}
          </div>
        </section>

        {/* Entry 3: Timeline */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-500">03</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">按时间线探索 (Timeline)</h2>
          </div>

          <div className="relative border-l border-neutral-800 ml-4 md:ml-8 space-y-12 py-4">
            {timelineNodes.map((node) => (
              <div key={node.id} className="relative pl-8 md:pl-12 group">
                {/* Dot */}
                <div className="absolute left-[-5px] top-3 w-2.5 h-2.5 rounded-full bg-neutral-700 group-hover:bg-white group-hover:scale-125 transition-all ring-4 ring-neutral-950" />
                
                <Link href={`/timeline/${node.id}`} className="block">
                  <span className="text-5xl md:text-7xl font-bold text-neutral-800 group-hover:text-neutral-600 transition-colors block mb-2">
                    {node.label}
                  </span>
                  <div className="md:max-w-xl">
                    <p className="text-neutral-400 group-hover:text-neutral-200 transition-colors text-lg">
                      {node.description}
                    </p>
                    <div className="mt-4 inline-flex items-center text-sm font-medium text-blue-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                      探索该时期 &rarr;
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
