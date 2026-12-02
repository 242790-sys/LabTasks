import styles from './Footer.module.css'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>&copy; {currentYear} Developer Profiles. CS-301L Lab 11, Air University Islamabad.</p>
    </footer>
  )
}

export default Footer
