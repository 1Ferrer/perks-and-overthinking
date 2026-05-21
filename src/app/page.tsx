import { getAllPosts } from '@/lib/posts'
import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  const posts = getAllPosts()

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brand}>
            <h1 className={styles.title}>Perks &amp; Overthinking</h1>
            <p className={styles.subtitle}>
              Projects, proofs, and thoughts that refused to stay quiet.
            </p>
          </div>
          <nav className={styles.nav}>
            <Link href="/" className={styles.navLink}>writing</Link>
            <Link href="/about" className={styles.navLink}>about</Link>
          </nav>
        </div>
      </header>

      <section className={styles.feed}>
        {posts.map((post, i) => (
          <Link href={`/posts/${post.slug}`} key={post.slug} className={styles.postRow}>
            <div className={styles.postMeta}>
              <span className={styles.postTag}>{post.tag}</span>
              <span className={styles.postDate}>{formatDate(post.date)}</span>
            </div>
            <div className={styles.postBody}>
              <h2 className={styles.postTitle}>{post.title}</h2>
              <p className={styles.postExcerpt}>{post.excerpt}</p>
            </div>
            <span className={styles.postArrow}>→</span>
          </Link>
        ))}
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerText}>
          Romel · Actuaría · Anáhuac México
        </p>
        <div className={styles.footerLinks}>
          <a href="https://github.com" target="_blank" rel="noopener">github</a>
          <a href="mailto:tu@email.com">email</a>
        </div>
      </footer>
    </main>
  )
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}
