import SkillList from './SkillList'
import styles from './ProfileCard.module.css'

// Props are destructured in the parameter list.
// isAvailable defaults to true and skills defaults to [].
function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  onContact,
  children,
}) {
  // Conditional class names: combine the base class with a state class.
  const cardClass = `${styles.card} ${
    isAvailable ? styles.available : styles.unavailable
  }`

  return (
    <article className={cardClass}>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.role}>{role}</p>

      <p className={styles.status}>
        {isAvailable ? 'Available' : 'Not available'}
      </p>

      {/* Inline style: the width is computed from the level prop. */}
      <div className={styles.levelTrack} aria-label={`Skill level ${level}%`}>
        <div className={styles.levelFill} style={{ width: `${level}%` }} />
      </div>
      <p className={styles.levelText}>Level: {level}/100</p>

      <SkillList skills={skills} color={isAvailable ? undefined : '#64748b'} />

      <p className={styles.email}>{email}</p>

      {/* children: extra content passed between the card's tags */}
      {children && <div className={styles.extra}>{children}</div>}

      {/* onClick={() => onContact(name)} wraps the call so it runs on click,
          not while rendering. */}
      <button
        type="button"
        className={styles.button}
        onClick={() => onContact(name)}
      >
        Contact
      </button>
    </article>
  )
}

export default ProfileCard
