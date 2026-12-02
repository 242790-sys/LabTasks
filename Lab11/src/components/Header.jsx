import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.title}>Developer Profiles</h1>
        <p className={styles.subtitle}>
          Meet the team and see who is free for your next project.
        </p>
      </div>
    </header>
  )
}

export default Header
