'use client';

import Link from 'next/link';
import { getGenre, getFeeling } from '@/data';
import { notFound } from 'next/navigation';
import { useState, use } from 'react';

// Client component for interactivity (Tabs)
function GenreDetailContent({ genre }: { genre: NonNullable<ReturnType<typeof getGenre>> }) {
  const [activeView, setActiveView] = useState<'music' | 'history'>('music');

  // Helper for links
  const RelatedLink = ({ id }: { id: string }) => {
    const s = getGenre(id);
    if (!s) return <span className="text-neutral-600 cursor-not-allowed" title="暂无详情">{id}</span>;
    return (
      <Link href={`/genre/${s.id}`} className="text-blue-400 hover:text-blue-300 underline underline-offset-4 decoration-blue-400/30 hover:decoration-blue-400 transition-all">
        {s.name}
      </Link>
    );
  };

  return (
    <article className="max-w-5xl mx-auto">
      {/* Header */}
      <header className="mb-12 border-b border-neutral-800 pb-12">
        <div className="flex flex-wrap gap-2 text-sm text-neutral-500 mb-6">
             <span>Home</span> 
             <span>/</span>
             <span>Genre</span>
             <span>/</span>
             <span className="text-white">{genre.name}</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-bold mb-8 tracking-tighter text-white">
          {genre.name}
        </h1>
        <p className="text-2xl md:text-3xl text-neutral-300 font-light leading-relaxed">
          {genre.description}
        </p>
      </header>

      {/* View Switcher */}
      <div className="sticky top-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800 mb-12 -mx-6 px-6 md:mx-0 md:px-0">
        <div className="flex gap-8 overflow-x-auto">
          <button
            onClick={() => setActiveView('music')}
            className={`py-4 text-lg font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeView === 'music'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            A. 音乐视角 (Music View)
          </button>
          <button
            onClick={() => setActiveView('history')}
            className={`py-4 text-lg font-bold border-b-2 transition-colors whitespace-nowrap ${
              activeView === 'history'
                ? 'border-white text-white'
                : 'border-transparent text-neutral-500 hover:text-neutral-300'
            }`}
          >
            B. 历史视角 (History View)
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-16">
        <div className="md:col-span-8">
            {activeView === 'music' ? (
                <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {/* Subjective */}
                    <section>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-6">
                            主观体验
                        </h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-neutral-900/50 p-6 rounded-xl border border-neutral-800">
                                <h3 className="text-lg font-semibold text-white mb-4">听感 / 情绪</h3>
                                <div className="flex flex-wrap gap-2">
                                    {genre.musicView.subjective.feeling.map(t => (
                                        <span key={t} className="px-3 py-1 bg-blue-500/10 text-blue-300 rounded-full text-sm">{t}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-neutral-900/50 p-6 rounded-xl border border-neutral-800">
                                <h3 className="text-lg font-semibold text-white mb-4">氛围描述</h3>
                                <div className="flex flex-wrap gap-2">
                                    {genre.musicView.subjective.atmosphere.map(t => (
                                        <span key={t} className="px-3 py-1 bg-purple-500/10 text-purple-300 rounded-full text-sm">{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Objective */}
                    <section>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-green-400 mb-6">
                            客观分析
                        </h2>
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-3">声学特征</h3>
                                <ul className="list-disc list-inside text-neutral-300 space-y-1">
                                    {genre.musicView.objective.acoustic.map(i => <li key={i}>{i}</li>)}
                                </ul>
                            </div>
                             <div>
                                <h3 className="text-xl font-bold text-white mb-3">乐理结构</h3>
                                <ul className="list-disc list-inside text-neutral-300 space-y-1">
                                    {genre.musicView.objective.theory.map(i => <li key={i}>{i}</li>)}
                                </ul>
                            </div>
                             <div>
                                <h3 className="text-xl font-bold text-white mb-3">制作手法</h3>
                                <ul className="list-disc list-inside text-neutral-300 space-y-1">
                                    {genre.musicView.objective.production.map(i => <li key={i}>{i}</li>)}
                                </ul>
                            </div>
                        </div>
                    </section>

                    {/* AI Placeholder */}
                    <section className="border border-dashed border-neutral-800 rounded-2xl p-8 text-center bg-neutral-900/20">
                         <span className="text-4xl block mb-4">🤖</span>
                         <h3 className="text-lg font-bold text-white mb-2">AI 深度音乐分析</h3>
                         <p className="text-neutral-500 text-sm">此功能将在 v0.2 版本上线，敬请期待。</p>
                    </section>
                </div>
            ) : (
                <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500">
                     {/* History Content */}
                     <section>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-amber-400 mb-6">
                            起源与发展
                        </h2>
                        <div className="prose prose-invert max-w-none">
                             <h3 className="text-white">起源背景</h3>
                             <ul className="text-neutral-300">
                                {genre.historyView.origins.map(i => <li key={i}>{i}</li>)}
                             </ul>

                             <h3 className="text-white mt-8">发展阶段</h3>
                             <ul className="text-neutral-300">
                                {genre.historyView.development.map(i => <li key={i}>{i}</li>)}
                             </ul>
                        </div>
                     </section>

                     <section>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-rose-400 mb-6">
                            文化背景
                        </h2>
                         <ul className="list-disc list-inside text-neutral-300 text-lg space-y-2">
                            {genre.historyView.culturalContext.map(i => <li key={i}>{i}</li>)}
                         </ul>
                     </section>
                </div>
            )}
        </div>

        {/* Sidebar / Global Nav */}
        <aside className="md:col-span-4 space-y-12">
            <div className="p-6 bg-neutral-900 rounded-2xl border border-neutral-800 sticky top-32">
                <h3 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-6">
                    关联探索
                </h3>
                
                <div className="space-y-8">
                    {/* Related Genres */}
                    <div>
                        <span className="text-xs font-medium text-neutral-600 uppercase mb-3 block">Related Genres</span>
                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                             {genre.relatedGenres.upstream.map(id => <RelatedLink key={id} id={id} />)}
                             {genre.relatedGenres.downstream.map(id => <RelatedLink key={id} id={id} />)}
                             {genre.relatedGenres.similar.map(id => <RelatedLink key={id} id={id} />)}
                        </div>
                    </div>

                    {/* Back to Entries */}
                    <div className="pt-8 border-t border-neutral-800 flex flex-col gap-3">
                         <Link href="/" className="flex items-center justify-between p-3 rounded-lg hover:bg-neutral-800 transition-colors group">
                            <span className="text-neutral-400 group-hover:text-white">所有音乐类型</span>
                            <span className="text-neutral-600 group-hover:text-neutral-400">&rarr;</span>
                         </Link>
                          <Link href={`/timeline/${genre.timelineId}`} className="flex items-center justify-between p-3 rounded-lg hover:bg-neutral-800 transition-colors group">
                            <span className="text-neutral-400 group-hover:text-white">所属时期 ({genre.timelineId})</span>
                            <span className="text-neutral-600 group-hover:text-neutral-400">&rarr;</span>
                         </Link>
                    </div>
                </div>
            </div>
        </aside>
      </div>
    </article>
  );
}

// Main Page Component
export default function GenreDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  // Use `use` to unwrap params in Next.js 15 client component pattern if needed, 
  // but since we are wrapping the content in a client component, we can await it here if this was a server component.
  // Actually, let's make the Page a Server Component and pass data to the Client Component.
  const { slug } = use(params);
  const genre = getGenre(slug);

  if (!genre) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6 md:p-12 font-sans selection:bg-white selection:text-black">
      <nav className="mb-12">
        <Link href="/" className="inline-flex items-center text-neutral-500 hover:text-white transition-colors group">
          <span className="mr-2 group-hover:-translate-x-1 transition-transform">&larr;</span> 
          返回首页
        </Link>
      </nav>
      
      <GenreDetailContent genre={genre} />
    </main>
  );
}
