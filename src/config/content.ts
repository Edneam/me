export const projectsData = [
  {
    id: 'project-01',
    name: 'WPT',
    title: 'Web Penetration Testing Tool (WPT)',
    description: 'A modular open-source web application security scanner. Performs DNS enumeration, SSL/TLS analysis, WAF detection, API endpoint discovery, JavaScript and cookie security analysis, and form validation testing for vulnerability identification.',
    files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Edneam/WPT', type: 'site' }],
  },
  {
    id: 'project-02',
    name: 'verric',
    title: 'verric',
    description: 'Evidence-grounded AI pentest reporting engine. Every claim links to its source artifact; an independent grounding pass flags anything the AI cannot prove. Computed CVSS 3.1 + real Nmap parser. HackArena 2.0 — Team Stratosix.',
    files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Edneam/verric', type: 'site' }],
  },
  {
    id: 'project-03',
    name: 'BrowserVault',
    title: 'BrowserVault',
    description: 'Post-exploitation credential harvester simulating DPAPI browser decryption, clipboard scraping, and email exfiltration. Built for authorized red-team labs and security research.',
    files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Edneam/browser_vault', type: 'site' }],
  },
  {
    id: 'project-04',
    name: 'Enigma',
    title: 'Enigma',
    description: 'A CLI-based IoT cybersecurity toolkit built on ESP32 NodeMCU. Supports Wi-Fi monitoring, BLE attack simulation, RFID/NFC access control, and real-time CLI control for ethical wireless security testing.',
    files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Akashcp111/Enigma', type: 'site' }],
  },
  {
    id: 'project-05',
    name: 'Keylogger',
    title: 'Keylogger',
    description: 'Python-based Windows keystroke capture tool. Logs to an obfuscated temp file, base64-encodes, and exfiltrates over SMTP. Conceals activity by displaying a benign image while running in the background.',
    files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Edneam/Keylogger', type: 'site' }],
  },
  {
    id: 'project-06',
    name: 'Track1_Requiem',
    title: 'Track1 Requiem',
    description: 'A modern Telegram bot with receipt-vision recognition and multilingual support. Built with VectorFlow.',
    files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/VectorFlow-vvce/Track1_Requiem', type: 'site' }],
  },
];

export const certificationsData = [
  {
    title: 'Certified Penetration Tester',
    date: 'Jun–Jul 2025',
    imgSrc: '/redteam.jpg',
  },
  {
    title: 'Google Cybersecurity Specialisation',
    date: 'Jun–Jul 2025',
    imgSrc: '/google.png',
  },
];

// Category names match the icon map in SkillsView.tsx so icons actually render.
export const skillsData = {
  "Cybersecurity": [
    { name: "Network Penetration Testing", level: 90 },
    { name: "Web Application Security", level: 85 },
    { name: "Malware Analysis & Dev", level: 85 },
    { name: "IoT & Hardware Hacking", level: 75 },
    { name: "Vulnerability Assessment", level: 90 },
  ],
  "Software & Systems": [
    { name: "Python & Scripting", level: 90 },
    { name: "Cryptography & Forensics", level: 80 },
    { name: "Secure Tool Development", level: 85 },
    { name: "Linux Administration", level: 85 },
  ],
  "Professional Skills": [
    { name: "Strategic Security Planning", level: 80 },
    { name: "Technical Reporting", level: 80 },
  ],
};
