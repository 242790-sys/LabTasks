import styles from './AboutMe.module.css'

// ----- data for the About Me section (edit these to match yourself) -----
const name = 'Muhammad Haris Mobeen Siddiqi'
const department = 'Computer Science'
const semester = '5th'
const startYear = 2024
const skills = ['HTML', 'CSS', 'JavaScript', 'React', 'Git']

// Change this to false to make the "Open to work" message disappear.
const openToWork = false

// Calculated OUTSIDE the component function, as the lab requires.
const today = new Date().toLocaleDateString()
const hour = new Date().getHours()

// A function call used inside JSX.
function formatName(fullName) {
  return fullName.toUpperCase()
}

// An inline style object with camelCase properties (at least three).
const highlightStyle = {
  backgroundColor: '#fff4cc',
  borderLeft: '4px solid #d99a00',
  paddingLeft: '0.75rem',
  fontStyle: 'italic',
}

function AboutMe() {
  return (
    <>
      {/* This is a JSX comment: it does not appear in the page. */}
      <section className={styles.about}>
        <h2 className={styles.heading}>About Me</h2>

        {/* Ternary expression */}
        <p className={styles.greeting}>
          {hour < 12 ? 'Good morning' : 'Good afternoon'}, I am {formatName(name)}.
        </p>

        {/* Variables in { } and a calculation */}
        <p>Department: {department}</p>
        <p>Semester: {semester}</p>
        <p>Expected graduation year: {startYear + 4}</p>

        {/* Current date */}
        <p>Today is {today}</p>

        {/* Logical AND */}
        {openToWork && <p className={styles.open}>Open to work</p>}

        {/* Inline style object */}
        <p style={highlightStyle}>I like building small, clean React apps.</p>

        {/* List with map() and key */}
        <h3 className={styles.subheading}>My skills</h3>
        <ul className={styles.skills}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default AboutMe
