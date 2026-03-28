import Link from 'next/link';
import { getTimelineNode, getGenresByIds } from '@/data';
import { notFound } from 'next/navigation';

export default async function TimelineListPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const node = getTimelineNode(slug);

  if (!node) {
    notFound();
  }

  const genres = getGenresByIds(node.representativeGenreIds);

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-6 md:p-12 font-sans selection:bg-white selection:text-black">
      <nav className="mb-12">
        <Link href="/" className="inline-flex items-center text-neutral-500 hover:text-white transition-colors group">
          <span className="mr-2 group-hover:-translate-x-1 transition-transform">&larr;</span> 
          返回首页
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto mb-24">
         <span className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-4 block">
            Timeline / Era
        </span>
        <h1 className="text-6xl md:text-9xl font-bold mb-8 tracking-tighter text-neutral-100">
            {node.label}
        </h1>
        <p className="text-2xl md:text-3xl text-neutral-400 font-light leading-relaxed border-l-4 border-neutral-800 pl-8">
            {node.description}
        </p>
      </div>

      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-8">
            该时期代表风格
        </h2>
        
        <div className="space-y-4">
            {genres.map(genre => (
                <Link 
                    key={genre.id} 
                    href={`/genre/${genre.id}`}
                    className="group block bg-neutral-900 border border-neutral-800 p-8 rounded-2xl hover:bg-neutral-800 hover:border-neutral-600 transition-all"
                >
                    <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                        <h3 className="text-3xl font-bold group-hover:text-blue-400 transition-colors">
                            {genre.name}
                        </h3>
                        <span className="text-neutral-500 text-sm group-hover:text-white transition-colors">
                            查看详情 &rarr;
                        </span>
                    </div>
                    <p className="text-neutral-400 mt-4 max-w-2xl">
                        {genre.description}
                    </p>
                </Link>
            ))}
        </div>
      </div>
    </main>
  );
}
