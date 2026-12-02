// Six developer profiles.
// Profile 4 (Hamza) has NO `skills` field on purpose: ProfileCard's default
// value (skills = []) kicks in and SkillList shows "No skills listed".
// Profile 2 (Sara) has `mentor: true`, which ProfileList turns into the
// `children` paragraph "Mentor of the month".
const profiles = [
  {
    id: 1,
    name: "Ali Raza",
    role: "Front-End Developer",
    level: 80,
    isAvailable: true,
    skills: ["React", "CSS", "JavaScript"],
    email: "ali@example.com",
  },
  {
    id: 2,
    name: "Sara Khan",
    role: "Full-Stack Developer",
    level: 92,
    isAvailable: true,
    skills: ["Node.js", "Express", "MongoDB", "React"],
    email: "sara@example.com",
    mentor: true,
  },
  {
    id: 3,
    name: "Usman Tariq",
    role: "Back-End Developer",
    level: 65,
    isAvailable: false,
    skills: ["Node.js", "PostgreSQL", "Docker"],
    email: "usman@example.com",
  },
  {
    id: 4,
    name: "Hamza Malik",
    role: "UI Designer",
    level: 48,
    isAvailable: true,
    email: "hamza@example.com",
  },
  {
    id: 5,
    name: "Ayesha Noor",
    role: "Mobile Developer",
    level: 74,
    isAvailable: false,
    skills: ["React Native", "TypeScript"],
    email: "ayesha@example.com",
  },
  {
    id: 6,
    name: "Bilal Ahmed",
    role: "DevOps Engineer",
    level: 58,
    isAvailable: true,
    skills: ["Linux", "Git", "CI/CD", "AWS"],
    email: "bilal@example.com",
  },
];

export default profiles;
