/* Games for CyberGuide. Add a game here and it shows up on games.html. */
const GAMES = [
  {
    id: 'white-hat',
    title: 'WHITE HAT',
    tag: 'Ethical hacking lab',
    icon: '😼',
    blurb: 'Learn ethical hacking and Python from zero. You are the new rookie at a security lab: use a simulated terminal, write real Python (it runs right in the page, offline), read logs, scan a lab network the legal way, break and fix a fake login, and capture a flag. Ten short missions, narrated by a talkative cat. Everything is a safe simulation and the golden rule is permission first.',
    href: 'games/white-hat/index.html',
    saveKey: 'white-hat-save-v1',
    controls: 'Keyboard and mouse. Type commands in the terminal, write Python in the editor (Ctrl+Enter runs it). Press H any time for "what do I do now?". A Words button explains the jargon.',
    missions: [
      { id: 'shell', no: 1, title: 'Meet the terminal', goal: 'pwd, ls, cd, cat and hidden files.', concepts: ['command-line-essentials', 'os-basics', 'ethics-law'] },
      { id: 'logs', no: 2, title: 'Read the logs', goal: 'grep, pipes and spotting a brute-force attacker.', concepts: ['monitoring-siem', 'incident-response', 'command-line-essentials'] },
      { id: 'py1', no: 3, title: 'Say hello in Python', goal: 'print, variables, f-strings and math.', concepts: ['command-line-essentials', 'os-basics', 'labs-learning-path'] },
      { id: 'py2', no: 4, title: 'Loops and decisions', goal: 'for, while and if with password checks.', concepts: ['passwords-mfa', 'command-line-essentials', 'security-controls'] },
      { id: 'py3', no: 5, title: 'Functions, lists and dicts', goal: 'Functions, lists and dictionaries with ports and services.', concepts: ['tcp-udp-ports', 'network-services', 'labs-learning-path'] },
      { id: 'scope', no: 6, title: 'Rule one: get permission', goal: 'Authorization, scope and a legal port scan.', concepts: ['ethics-law', 'pentest-overview', 'recon-osint', 'scanning-enumeration'] },
      { id: 'brute', no: 7, title: 'Why weak passwords fall', goal: 'Hashes, wordlists, password math and lockouts.', concepts: ['hashing', 'password-hashing-kdf', 'passwords-mfa', 'auth-attacks-defense'] },
      { id: 'sqli', no: 8, title: 'Fool the login (safely)', goal: 'SQL injection and parameterized queries in a simulation.', concepts: ['owasp-top10', 'injection-defense', 'secure-sdlc-devsecops'] },
      { id: 'detect', no: 9, title: 'Catch the attacker', goal: 'Python log analysis to build a block list.', concepts: ['monitoring-siem', 'incident-response', 'security-controls', 'defense-in-depth'] },
      { id: 'ctf', no: 10, title: 'Capture the flag', goal: 'Terminal clues, a Python decoder and a flag.', concepts: ['classical-cryptanalysis', 'ethics-law', 'labs-learning-path', 'crypto-mistakes-applied'] },
    ],
  },
]
