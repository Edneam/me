/**
 * Single source of truth for all profile data.
 * Update here, every view stays in sync.
 */

export const PROFILE = {
  name: "Chethas Dileep",
  handle: "edneam",
  role: "Penetration Tester · Security Developer",
  location: "Bengaluru, IN",
  email: "chethasdileepz@gmail.com",
  site: "https://edneam.site",
  github: {
    user: "Edneam",
    url: "https://github.com/Edneam",
  },
  linkedin: {
    user: "chethas-dileep",
    url: "https://www.linkedin.com/in/chethas-dileep-530722211/",
  },
  resumePath: "/Chethas-dileep.pdf",
  bio: "I craft custom pentesting tools and dissect zero-day vulnerabilities. My mission is to outsmart threats before they manifest.",
} as const;

/**
 * Truthful stats for the About card. Update as life happens.
 * Coding-since: 2022 (first GitHub commits). Projects: pinned shipped on GitHub.
 */
export const STATS = {
  role: "Red Team",
  location: "Bengaluru",
  buildsShipped: 6,
  certifications: 2,
  yearsCoding: 4,
} as const;

export const EDUCATION = [
  {
    degree: "Bachelor in Computer Application",
    school: "Yenepoya University",
    location: "Bengaluru",
    date: "2023 – 2026",
    status: "COMPLETED",
    code: "200 OK",
  },
  {
    degree: "Higher Secondary Education",
    school: "Palora Higher Secondary School",
    location: "Kerala",
    date: "2021 – 2023",
    grade: "SCORE: 91%",
    status: "COMPLETED",
    code: "201 CREATED",
  },
] as const;
