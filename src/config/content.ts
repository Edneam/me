export const projectsData = [
  { id: 'project-01', name: 'Enigma', title: 'Enigma', description: 'An open-source, portable cybersecurity toolkit built on ESP32 for ethical wireless security testing. Supports Wi-Fi monitoring, iPhone BLE spamming, RFID/NFC access control, and real-time CLI control for researchers and students.', files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Akashcp111/Enigma', type: 'site' }] },
  { id: 'project-02', name: 'WPT', title: 'Web Penetration Testing Tool (WPT)', description: 'A comprehensive web application security scanner. Performs DNS enumeration, SSL/TLS analysis, WAF detection, API endpoint discovery, JavaScript and cookie security analysis, and form validation testing for vulnerability identification.', files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Dawn-Fighter/WPT', type: 'site' }] },
  { id: 'project-03', name: 'ForgeCrypt', title: 'ForgeCrypt', description: 'A production-level CLI tool for secure file management. Offers automated file recovery, SHA-256 encryption/decryption, and detailed file metadata analysis, with robust error handling and logging.', files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Dawn-Fighter/Forgecrypt', type: 'site' }] },
  { id: 'project-04', name: 'Keylogger', title: 'Keylogger', description: 'Python-based Windows keylogger capturing keystrokes, storing them in obfuscated logs, and emailing the results. Conceals activity by showing a benign image while running in the background.', files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Dawn-Fighter/pass_ex', type: 'site' }] },
  { id: 'project-05', name: 'Password Extractor', title: 'Password Extractor', description: 'Python script for extracting saved browser credentials, system info, and clipboard data on Windows. Encrypts and sends reports to a trusted email before securely deleting traces.', files: [{ name: 'README.md', type: 'file' }, { name: 'https://github.com/Dawn-Fighter/pass_ex', type: 'site' }] },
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

export const skillsData = {
  "Offensive Security": [
    { name: "Network Penetration Testing", level: 90 },
    { name: "Web Application Security", level: 85 },
    { name: "Malware Analysis & Dev", level: 85 },
    { name: "IoT & Hardware Hacking", level: 75 },
  ],
  "Engineering & Tools": [
    { name: "Python & Scripting", level: 90 },
    { name: "Cryptography & Forensics", level: 80 },
    { name: "Secure Tool Development", level: 85 },
    { name: "Linux Administration", level: 85 },
  ],
  "Core Competencies": [
    { name: "Vulnerability Assessment", level: 90 },
    { name: "Strategic Security Planning", level: 80 },
  ]
};
