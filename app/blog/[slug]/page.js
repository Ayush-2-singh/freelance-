import { articles } from '@/lib/articles'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }))
}

export default function ArticlePage({ params }) {
  const article = articles.find((a) => a.slug === params.slug)
  if (!article) notFound()
  return (
    <main className="min-h-screen bg-black text-white px-6 py-24">
      <article className="max-w-3xl mx-auto">
        <Link href="/blog" className="text-purple-300 hover:text-white text-sm">← All articles</Link>
        <div className="flex items-center gap-3 mt-6 mb-3">
          <span className="text-[10px] uppercase tracking-widest text-purple-300">{article.tag}</span>
          <span className="text-[10px] text-white/40">{article.date}</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-8">{article.title}</h1>
        <div className="space-y-5 text-white/70 leading-relaxed">
          {article.content.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <div className="mt-12">
          <Link href="/" className="text-purple-300 hover:text-white">← Back to home</Link>
        </div>
      </article>
    </main>
  )
}
