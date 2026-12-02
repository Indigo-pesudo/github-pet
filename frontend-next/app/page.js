
import styles from "./page.module.css";
import Pet from "./components/Pet";

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.dashboard}>
        <header className={styles.header}>
          <div className={styles.brand}>
            <span className={styles.brandIcon}>🐾</span>
            <span>GitHub Pet</span>
          </div>

          <span className={styles.headerTag}>
            YOUR CODING COMPANION
          </span>
        </header>

        <section className={styles.welcome}>
          <p className={styles.eyebrow}>WELCOME BACK</p>
          <h1>Your GitHub activity, brought to life.</h1>
          <p className={styles.subtitle}>
            Keep coding, make contributions, and watch Buddy grow.
          </p>
        </section>

        <Pet />

        <footer className={styles.footer}>
          Made with ❤️ for developers
        </footer>
      </div>
    </main>
  );
}
