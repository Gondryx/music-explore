import Link from 'next/link';
import { getFeeling, getGenresByIds, Genre } from '@/data';
import { notFound } from 'next/navigation';

export default async function FeelingListPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const feeling = getFeeling(slug);

  if (!feeling) {
    notFound();
  }

  const genres = getGenresByIds(feeling.associatedGenreIds);

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6 md:p-12 font-sans selection:bg-white selection:text-black">
      <nav className="mb-12">
        <Link href="/" className="inline-flex items-center text-neutral-500 hover:text-white transition-colors group">
          <span className="mr-2 group-hover:-translate-x-1 transition-transform">&larr;</span> 
          返回首页
        </Link>
      </nav>

      <header className={`mb-16 p-12 rounded-3xl ${feeling.color} bg-opacity-20 relative overflow-hidden`}>
         <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent" />
         <div className="relative z-10">
            <span className="text-sm font-bold uppercase tracking-widest text-white/60 mb-4 block">
                Mood / Atmosphere
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tighter">
                {feeling.label}
            </h1>
            <p className="text-xl text-white/80">
                探索与此情绪相关的音乐类型
            </p>
         </div>
      </header>

      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-8">
            推荐音乐类型
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {genres.map(genre => (
                <Link 
                    key={genre.id} 
                    href={`/genre/${genre.id}`}
                    className="group bg-neutral-900 border border-neutral-800 p-8 rounded-2xl hover:bg-neutral-800 hover:border-neutral-600 transition-all"
                >
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
                        {genre.name}
                    </h3>
                    <p className="text-neutral-400 line-clamp-3 mb-6">
                        {genre.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {genre.musicView.subjective.feeling.slice(0, 3).map(tag => (
                            <span key={tag} className="text-xs px-2 py-1 bg-white/5 rounded-full text-neutral-500">
                                {tag}
                            </span>
                        ))}
                    </div>
                </Link>
            ))}
        </div>
      </div>
    </main>
  );
}
