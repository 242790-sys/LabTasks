// The colour comes from a prop with a default value and is applied inline,
// because the value can change per badge at run time.
function SkillBadge({ label, color = '#0f766e' }) {
  const badgeStyle = {
    display: 'inline-block',
    padding: '0.15rem 0.6rem',
    borderRadius: '999px',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#ffffff',
    backgroundColor: color,
  }

  return <span style={badgeStyle}>{label}</span>
}

export default SkillBadge
