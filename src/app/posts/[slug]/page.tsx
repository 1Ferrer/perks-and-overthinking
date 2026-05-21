import { getPostBySlug, getAllPosts } from '@/lib/posts'
import Link from 'next/link'
import styles from './post.module.css'

export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map(p => ({ slug: p.slug }))
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)

  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <Link href="/" className={styles.back}>← back</Link>

        <header className={styles.header}>
          <div className={styles.meta}>
            <span className={styles.tag}>{post.tag}</span>
            <span className={styles.date}>{formatDate(post.date)}</span>
          </div>
          <h1 className={styles.title}>{post.title}</h1>
          <p className={styles.excerpt}>{post.excerpt}</p>
        </header>

        <div
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: post.content || '' }}
        />

        <footer className={styles.footer}>
          <Link href="/" className={styles.footerBack}>← all posts</Link>
        </footer>
      </div>
    </main>
  )
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}
