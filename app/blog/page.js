import { articles } from '@/lib/articles'
import Link from 'next/link'

export const metadata = {
  title: 'Articles & Notes',
  description: 'Thoughts on web, business and shipping real products.',
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-24">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-4">Articles & notes</h1>
        <p className="text-white/60 mb-12">Thoughts on web, business and shipping real products.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {articles.map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="glass rounded-2xl p-6 hover:border-white/20 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-widest text-purple-300">{a.tag}</span>
                <span className="text-[10px] text-white/40">{a.date}</span>
              </div>
              <h2 className="text-xl font-semibold tracking-tight mb-2">{a.title}</h2>
              <p className="text-white/55 text-sm leading-relaxed">{a.excerpt}</p>
            </Link>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/" className="text-purple-300 hover:text-white">← Back to home</Link>
        </div>
      </div>
    </main>
  )
}
