import Link from 'next/link'
import styles from './about.module.css'

export default function About() {
  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <Link href="/" className={styles.back}>← back</Link>

        <header className={styles.header}>
          <h1 className={styles.title}>About</h1>
        </header>

        <div className={styles.content}>
          <p>
            I'm Romel — actuarial science student at Universidad Anáhuac México.
            I spend most of my time doing math, building things, and thinking too much.
          </p>
          <p>
            This blog is where I put ideas that don't fit in a homework assignment.
            Sometimes it's a technical project. Sometimes it's a thought I couldn't shake.
            Usually both at the same time.
          </p>
          <p>
            I'm interested in probability, philosophy, numerical methods, and the
            uncomfortable spaces where they intersect.
          </p>

          <div className={styles.links}>
            <a href="mailto:tu@email.com" className={styles.link}>email</a>
            <a href="https://github.com" target="_blank" rel="noopener" className={styles.link}>github</a>
          </div>
        </div>
      </div>
    </main>
  )
}
