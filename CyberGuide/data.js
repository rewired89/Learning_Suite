/* CyberGuide content. Style rule: best-gossip-in-town. Do not change the teaching voice. */
const COURSE = {
  name: 'Cyber',
  key: 'cyberguide_learned',
  ytSuffix: 'cybersecurity explained',
  insightLabel: 'The juicy part (key insight)',
  searchHint: 'Search: TCP, subnet, phishing, SQLi, RAG, AES…',
  heroTitle: 'Cyber<span>Guide</span>',
  heroText: 'Networking, security, ethical hacking concepts, AI engineering, machine learning and cryptography, told like the best gossip in town. Aligned with CompTIA Network+ (N10-009) and Security+ (SY0-701), and built to take you toward a security architect path.',
  footer: 'Educational and defensive. Offensive topics are explained as concepts so you can defend against them. Only test systems you own or have written permission to test. Exam details change, so check the official CompTIA pages.'
};

const TAGS = {
  basics:  { label: 'Foundations',   color: '#00e5ff' },
  net:     { label: 'Network+',      color: '#4dd0ff' },
  sec:     { label: 'Security+',     color: '#2ee6a6' },
  off:     { label: 'Offensive',     color: '#ff2d78' },
  ai:      { label: 'AI Eng',        color: '#c58bff' },
  ml:      { label: 'ML',            color: '#a78bfa' },
  arch:    { label: 'Architect',     color: '#ffb454' },
  crypto:  { label: 'Crypto',        color: '#ffe066' },
  ref:     { label: 'Cheat sheet',   color: '#9fb6c4' }
};

const SECTIONS = [
{
  id: 'foundations', icon: '🛡️', title: 'Foundations',
  subtitle: 'The core ideas, the cast of villains, and the rules of the game.',
  concepts: [
    {
      id: 'cia-triad', title: 'The CIA Triad', tags: ['basics'],
      chain: ["Confidentiality: secrets stay secret", "Integrity: data stays true", "Availability: it works when needed", "Every attack hits one of them", "Security = balancing all three"],
      blurb: 'Three words that sum up what security is trying to protect. If you can name which one is under attack, you are already thinking like a defender.',
      detail: `Okay, so every security problem boils down to three questions:
• <strong>Confidentiality</strong>: can only the right people <em>see</em> this? Broken by data leaks, snooping, stolen laptops. Protected by encryption, access control.
• <strong>Integrity</strong>: can I trust that this has not been <em>changed</em>? Broken by tampering, malware that edits files, a rogue admin. Protected by hashes, digital signatures, change control.
• <strong>Availability</strong>: can people <em>use</em> it when they need it? Broken by DDoS, ransomware, power cuts. Protected by backups, redundancy, DDoS protection.

Examples:
• A hospital's patient records posted online: confidentiality.
• Someone changes a drug dosage in a database: integrity.
• Ransomware locks every computer: availability.

Companion ideas (you will see them on exams):
• <strong>Authenticity</strong>: is it really from who it says?
• <strong>Non-repudiation</strong>: can the sender deny sending it? (Digital signatures prevent that.)
• <strong>AAA</strong>: authentication, authorization, accounting.

The tension: more of one costs another. A vault with no door is perfectly confidential and totally unavailable. Security is about <strong>balance for the risk</strong>, not maximum locks.

Link to the suite: the BCI and EEG data from the Neuro course is personal. Confidentiality (who sees brain data) and integrity (is the recording unaltered) both matter.`,
      memory: 'CIA = Can I Access it? (Availability), Is it Accurate? (Integrity), Is it Concealed from others? (Confidentiality).',
      examTip: 'Exam trick: ask "what got harmed?" Data exposed means confidentiality, data altered means integrity, service down means availability.',
      facts: ["Confidentiality, Integrity, Availability", "Encryption protects confidentiality", "Hashes protect integrity", "Backups protect availability", "Non-repudiation = cannot deny", "Balance the three for the risk"]
    },
    {
      id: 'threat-actors', title: 'Threat Actors and Motives', tags: ['basics', 'sec'],
      chain: ["Who is attacking?", "Why do they do it?", "What resources do they have?", "How sophisticated?", "Defend based on who you face"],
      blurb: 'Not every attacker is a hoodie-wearing genius. Knowing who comes after you and why decides what defenses are worth paying for.',
      detail: `Types of <strong>threat actors</strong>:
• <strong>Script kiddies</strong> (unskilled): use ready-made tools. Low skill, can still do damage.
• <strong>Hacktivists</strong>: ideology. Defacements, DDoS, leaks.
• <strong>Organized crime</strong>: money. Ransomware, fraud, stolen card data. Run like companies.
• <strong>Nation-state / APT</strong> (advanced persistent threat): espionage and sabotage. High skill, patient, well-funded.
• <strong>Insiders</strong>: employees or contractors, malicious or just careless. They already have access.
• <strong>Competitors</strong>: industrial espionage.
• <strong>Shadow IT</strong>: staff using unapproved tools, creating unseen risk (not an attacker, but a risk source).

<strong>Motivations</strong>: financial gain, espionage, disruption, ideology/revenge, fun/challenge, war.

<strong>Attributes</strong> (exam favorites): internal vs external, resources and funding, level of sophistication.

<strong>Hat colors</strong>:
• <strong>White hat</strong>: authorized, ethical (pentesters).
• <strong>Black hat</strong>: malicious.
• <strong>Gray hat</strong>: in between, no permission but no malice (still often illegal).
• <strong>Blue/red/purple teams</strong>: blue defends, red attacks (with permission), purple combines them.

<strong>Threat intelligence</strong>: information about attackers' tactics and indicators (IoCs), shared via feeds, ISACs, and frameworks like MITRE ATT&CK.

The most common real-world story is boring: criminals looking for easy money via phishing, weak passwords and unpatched systems. You rarely need to be safe from a nation-state to beat most attacks, you need to not be the easiest target.`,
      memory: 'Money, Spies, Rage, Fun: criminals, nation-states, hacktivists and script kiddies map to the four biggest motives.',
      examTip: 'Insiders are special: they bypass perimeter defenses entirely. Least privilege and monitoring are the controls that matter most against them.',
      facts: ["Script kiddie: low skill", "Organized crime: money", "APT: nation-state, patient", "Insider: already has access", "White, black, gray hat", "Red attacks, blue defends"]
    },
    {
      id: 'risk-basics', title: 'Risk: Likelihood Times Impact', tags: ['basics', 'sec'],
      chain: ["Threat meets vulnerability", "Likelihood and impact", "Risk = likelihood x impact", "Decide: accept, avoid, transfer, mitigate", "Residual risk remains"],
      blurb: 'You cannot fix everything. Risk is how you decide what to fix first.',
      detail: `<strong>Terms</strong>:
• <strong>Asset</strong>: something of value (data, server, reputation).
• <strong>Threat</strong>: something that could cause harm (attacker, fire, flood).
• <strong>Vulnerability</strong>: a weakness (unpatched software, weak password).
• <strong>Risk</strong>: the chance a threat exploits a vulnerability and the damage if it does.

<strong>Risk = likelihood x impact</strong>.

<strong>Quantitative formulas</strong> (exam classics):
• <strong>SLE</strong> (single loss expectancy) = asset value x exposure factor.
• <strong>ARO</strong> (annualized rate of occurrence): how often per year.
• <strong>ALE = SLE x ARO</strong>.
Example: a server worth 100,000 would lose 40% in a breach (SLE = 40,000). Expected once every 4 years (ARO = 0.25). ALE = 10,000 per year. A control that costs 2,000 per year and cuts risk by 80% saves 8,000. Worth it.

<strong>Qualitative</strong>: rate low/medium/high on a risk matrix (heat map).

<strong>Risk responses</strong>:
• <strong>Mitigate</strong>: reduce it (patch, firewall).
• <strong>Transfer</strong>: shift it (insurance, outsourcing).
• <strong>Avoid</strong>: stop the risky activity.
• <strong>Accept</strong>: live with it, documented (when the fix costs more than the risk).
• <strong>Residual risk</strong>: what is left after controls. <strong>Risk appetite</strong>: how much the organization is willing to take.

<strong>Rule of thumb</strong>: never spend more on a control than the asset or loss it protects.

Link to the Math course: expected value and probability. Same math, different uniform.`,
      memory: 'Four Ms: Mitigate, Move (transfer), Maintain (accept), Make it go away (avoid).',
      examTip: 'If a question mentions buying insurance, the answer is "transfer". If someone signs off and moves on, it is "accept".',
      facts: ["Risk = likelihood x impact", "ALE = SLE x ARO", "SLE = asset value x exposure factor", "Mitigate, transfer, avoid, accept", "Residual risk remains", "Control cost should be below the loss"]
    },
    {
      id: 'defense-in-depth', title: 'Defense in Depth', tags: ['basics', 'arch'],
      chain: ["No single lock is enough", "Layer many controls", "Physical, network, host, app, data", "Attackers must beat all", "Failure of one is survivable"],
      blurb: 'A castle has a moat, walls, gates, guards and an inner keep. Security works the same: assume each layer will eventually fail.',
      detail: `The idea: <strong>layer</strong> independent controls so a single failure does not mean total breach.

Layers (outside in):
1. <strong>Policies and training</strong> (people).
2. <strong>Physical</strong>: fences, badges, locks, cameras.
3. <strong>Perimeter</strong>: firewalls, DDoS protection.
4. <strong>Network</strong>: segmentation, IDS/IPS, VPN.
5. <strong>Host / endpoint</strong>: patching, EDR, hardening, disk encryption.
6. <strong>Application</strong>: input validation, authentication, WAF.
7. <strong>Data</strong>: encryption, backups, DLP, access control.

Properties of a good layered defense:
• <strong>Diversity</strong>: different vendors and technologies, so one bug does not break everything (do not use the same type of control twice).
• <strong>Independence</strong>: one layer failing does not take others with it.
• <strong>Detection plus prevention</strong>: assume breach, so also detect and respond.

Examples:
• Phishing email: email filter (layer 1), user training (2), MFA stops stolen password (3), EDR catches malware (4), segmentation limits spread (5), backups recover (6).
• Home: lock, alarm, camera, safe.

Related idea: <strong>security through obscurity</strong> (hiding things as the only defense) is NOT a layer to rely on. It can add a bit, but it is not a real control.

Also called "layered security". Pair it with <strong>least privilege</strong> and <strong>zero trust</strong>.`,
      memory: 'Onion, not eggshell. Many thin layers beat one thick shell.',
      examTip: 'Defense in depth means different types of controls at different layers (technical, physical, administrative). Three firewalls in a row is not depth.',
      facts: ["Layered controls", "Assume each layer can fail", "Diversity of controls", "Prevention and detection", "Obscurity is not a control", "Pair with least privilege"]
    },
    {
      id: 'least-privilege-zero-trust', title: 'Least Privilege and Zero Trust', tags: ['basics', 'arch'],
      chain: ["Give only the access needed", "For only the time needed", "Never trust by location", "Verify every request", "Assume breach"],
      blurb: 'Two principles that quietly prevent most disasters: do not hand out keys you do not need to, and do not trust something just because it is inside.',
      detail: `<strong>Least privilege</strong>: users, apps and services get the <strong>minimum</strong> access to do the job, no more.
• A receptionist does not need database admin rights.
• A web server process should not run as root.
• Related: <strong>need to know</strong>, <strong>separation of duties</strong> (no one person can complete a critical action alone, like approving and paying invoices), and <strong>job rotation</strong>.
• Techniques: role-based access (RBAC), just-in-time admin access, regular access reviews, removing accounts when people leave.

<strong>Why it matters</strong>: when an account is hacked, the damage equals what that account could do. Smaller privileges, smaller blast radius.

<strong>Zero trust</strong>: the old model was "hard shell, soft inside": trust anything on the corporate network. Attackers who got in could roam. Zero trust says:
• <strong>Never trust, always verify</strong>, even from inside.
• Authenticate and authorize each request using identity, device health, location, behavior.
• <strong>Microsegmentation</strong>: tiny network zones, so access is per application.
• <strong>Assume breach</strong>: monitor and limit movement.
• Policy engine and policy enforcement points (NIST SP 800-207 describes this).

Why now: remote work, cloud, and phones erased the old perimeter.

Putting them together: zero trust decides <em>whether</em> a request is allowed. Least privilege decides <em>how much</em>.

Practical steps: turn on MFA, remove standing admin rights, segment networks, log everything.

Home analogy: a visitor in your house should not have the key to your safe just because they came through the front door.`,
      memory: 'Least privilege: only the keys you need. Zero trust: even with a badge, show it again at every door.',
      examTip: 'Zero trust is a strategy, not a product. If a vendor says "buy our zero trust box", be skeptical.',
      facts: ["Minimum access needed", "Separation of duties", "Zero trust: never trust, always verify", "Assume breach", "Microsegmentation", "NIST SP 800-207"]
    },
    {
      id: 'aaa-identity', title: 'AAA: Authentication, Authorization, Accounting', tags: ['basics', 'sec'],
      chain: ["Who are you? (authentication)", "What may you do? (authorization)", "What did you do? (accounting)", "Factors: know, have, are", "Together they control access"],
      blurb: 'Three steps in every login: prove who you are, get only what you are allowed, and leave a trail.',
      detail: `<strong>Authentication (AuthN)</strong>: proving identity.
Factors:
• <strong>Something you know</strong>: password, PIN.
• <strong>Something you have</strong>: phone, hardware key, smart card.
• <strong>Something you are</strong>: fingerprint, face, iris (biometrics).
• <strong>Somewhere you are</strong>: location/IP. <strong>Something you do</strong>: behavior.
<strong>MFA</strong> = two or more DIFFERENT factors. Two passwords is not MFA.

<strong>Authorization (AuthZ)</strong>: after login, decide what is allowed (permissions, roles, policies).
• <strong>DAC</strong> (discretionary): owner decides (file permissions).
• <strong>MAC</strong> (mandatory): system enforces labels (classified data).
• <strong>RBAC</strong> (role-based): by job role. <strong>ABAC</strong> (attribute-based): rules over attributes (department, time, device).

<strong>Accounting (auditing)</strong>: record who did what, when. Logs enable detection, forensics and non-repudiation.

Protocols you will meet:
• <strong>RADIUS</strong> and <strong>TACACS+</strong>: central AAA for network devices and Wi-Fi.
• <strong>Kerberos</strong>: ticket-based authentication in Windows domains.
• <strong>LDAP</strong>: directory lookups. <strong>SAML, OAuth 2.0, OpenID Connect</strong>: web single sign-on.

<strong>Biometric terms</strong>: <strong>FAR</strong> (false accept rate: imposter let in) and <strong>FRR</strong> (false reject rate: real user blocked). The point where they are equal is the <strong>CER/EER</strong>.

Common mistake: mixing authentication and authorization. Logging in correctly does not mean you can open every file.`,
      memory: 'Authentication = ID at the club door. Authorization = which rooms you may enter. Accounting = the camera logging you.',
      examTip: 'MFA needs different CATEGORIES of factors. A password plus a PIN is two "know" factors, so still single-factor.',
      facts: ["Know, have, are", "MFA = different factors", "RBAC and ABAC", "RADIUS and TACACS+", "Kerberos uses tickets", "FAR vs FRR"]
    },
    {
      id: 'internet-basics', title: 'How the Internet Works (Fast Tour)', tags: ['basics', 'net'],
      chain: ["Devices have IP addresses", "DNS turns names into IPs", "Packets hop across routers", "TCP makes it reliable", "HTTP carries web pages"],
      blurb: 'You type a web address and a page appears in under a second. Here is the whole relay race in one go.',
      detail: `What happens when you open <code>example.com</code>:
1. <strong>DNS lookup</strong>: your computer asks a DNS server "what is the IP address of example.com?" and gets something like 93.184.216.34.
2. <strong>Routing</strong>: your data is cut into <strong>packets</strong>. Each is passed from router to router across the internet toward that IP.
3. <strong>TCP connection</strong>: a three-way handshake (SYN, SYN-ACK, ACK) sets up a reliable channel.
4. <strong>TLS</strong>: client and server agree on encryption keys so nobody in the middle can read the traffic (that is the padlock, HTTPS).
5. <strong>HTTP request</strong>: "GET /index.html". The server replies with the page.
6. Your browser draws the page, possibly requesting more files (images, scripts).

Numbers:
• A round trip across a continent takes about 50 to 150 ms.
• The speed of light in fiber is about 200,000 km/s, so New York to London (5,600 km) has a minimum one-way delay of about 28 ms.
• Home broadband: 100 Mbit/s to 1 Gbit/s.

Players:
• <strong>ISPs</strong> carry traffic. <strong>BGP</strong> is how networks announce which IP ranges they hold.
• <strong>CDNs</strong> keep copies of content near users.
• <strong>Certificate authorities</strong> vouch for website identities.

Where attacks fit: DNS can be spoofed, packets can be sniffed on open Wi-Fi, fake sites can imitate real ones, servers can be overloaded. Each step has a matching defense (DNSSEC, TLS, certificates, rate limiting).

This overview is expanded in the Network+ section. Keep it as your map.`,
      memory: 'Name, route, connect, encrypt, ask. DNS, IP, TCP, TLS, HTTP: the five stops of every web page.',
      examTip: 'When something "cannot reach a site", ask which stop failed: name resolution (DNS), reachability (IP/routing), port (TCP), or the application (HTTP).',
      facts: ["DNS: name to IP", "TCP: SYN, SYN-ACK, ACK", "TLS gives the padlock", "HTTP carries pages", "BGP routes between networks", "Light in fiber: 200,000 km/s"]
    },
    {
      id: 'os-basics', title: 'Operating System Basics: Linux and Windows', tags: ['basics'],
      chain: ["Kernel manages hardware", "Users and permissions", "Files and processes", "Logs record events", "Hardening reduces risk"],
      blurb: 'You cannot defend a system you do not understand. Learn how files, users and processes work on Linux and Windows.',
      detail: `<strong>Linux basics</strong>
• Everything is a file. Key paths: <code>/etc</code> (config), <code>/var/log</code> (logs), <code>/home</code> (users), <code>/tmp</code>.
• Users: <strong>root</strong> (UID 0) can do anything. Regular users use <code>sudo</code> for admin tasks.
• <strong>Permissions</strong>: read (4), write (2), execute (1) for owner, group, others. <code>chmod 755 file</code> = owner rwx (7), group r-x (5), others r-x (5). <code>chmod 600</code> = only owner reads and writes (good for private keys).
• Commands: <code>ls, cd, cat, grep, find, ps, top, chmod, chown, sudo, ssh, systemctl, journalctl</code>.

<strong>Windows basics</strong>
• <strong>Registry</strong> (settings database), <strong>services</strong>, <strong>Active Directory</strong> (central user and computer management in companies).
• Users and groups (Administrators). <strong>UAC</strong> asks before admin actions.
• NTFS permissions (ACLs). Event Viewer shows logs. PowerShell is the modern shell.
• Key built-ins: Defender, BitLocker (disk encryption), Group Policy.

<strong>Concepts for both</strong>
• <strong>Processes</strong>: running programs. Look for unknown or high-CPU ones.
• <strong>Services/daemons</strong>: background programs. Disable ones you do not need.
• <strong>Updates</strong>: patch regularly.
• <strong>Logs</strong>: login attempts, errors, changes.
• <strong>Hardening</strong>: remove unused software, close unused ports, strong passwords/MFA, least privilege, encrypt disks, enable a firewall.

<strong>File integrity</strong>: hashes (sha256sum) reveal changes.

Practice: install a Linux VM (Ubuntu), explore with the terminal, read <code>/var/log/auth.log</code> to see logins. Great for understanding what attackers leave behind and what defenders see.`,
      memory: 'Linux permissions: r=4, w=2, x=1. Add them per group: 7 = rwx, 6 = rw-, 5 = r-x, 4 = r--.',
      examTip: 'chmod 777 means "anyone can do anything". It fixes problems and creates bigger ones. Prefer 750 or 640.',
      tryTip: 'Install Ubuntu in a VM. Run <code>ls -l /etc/passwd /etc/shadow</code> and notice which one regular users cannot read. Ask yourself why.',
      facts: ["root = UID 0", "chmod 755 = rwxr-xr-x", "Logs live in /var/log", "Windows: Active Directory", "BitLocker encrypts disks", "Disable unused services"]
    },
    {
      id: 'command-line-essentials', title: 'Command-Line Essentials', tags: ['basics'],
      chain: ["Terminal is a text conversation", "Navigate and read files", "Pipe commands together", "Network tools", "Script repeated tasks"],
      blurb: 'The terminal looks scary until you realize it is just very fast typing with a few dozen words you need.',
      detail: `<strong>Navigation and files (Linux/macOS, and similar in PowerShell)</strong>
• <code>pwd</code> where am I. <code>ls -la</code> list with details. <code>cd dir</code> move.
• <code>cat file</code> show. <code>less file</code> scroll. <code>head/tail</code> start/end of a file. <code>tail -f</code> follow a log live.
• <code>grep "word" file</code> find lines. <code>find / -name file</code> search.
• <code>cp, mv, rm, mkdir</code>. Careful with <code>rm -r</code>, there is no recycle bin.

<strong>Pipes</strong>: send output of one command into another.
<code>cat access.log | grep "404" | sort | uniq -c | sort -rn | head</code>
This counts the most common 404 errors. Pipes are a log analyst's best friend.

<strong>Network tools</strong>
• <code>ping host</code> reachable? <code>traceroute host</code> (Windows: <code>tracert</code>) the path.
• <code>nslookup / dig name</code> DNS. <code>ip addr</code> (Windows: <code>ipconfig</code>) your addresses.
• <code>ss -tuln</code> or <code>netstat -an</code> open ports and connections.
• <code>curl url</code> fetch a web page. <code>ssh user@host</code> remote shell.

<strong>Text tools</strong>: <code>sort, uniq, wc, cut, awk, sed</code>.

<strong>Help</strong>: <code>man command</code>, <code>command --help</code>.

<strong>Scripting</strong>: put commands in a file with <code>#!/bin/bash</code>, <code>chmod +x</code>, run. Python is the other popular choice for security automation.

<strong>Habits</strong>
• Read a command before pasting it from the internet. Never run something you do not understand, especially with <code>sudo</code>.
• Use tab completion and history (up arrow, Ctrl+R).
• Try destructive commands in a VM first.

On Windows: PowerShell (<code>Get-Process, Get-Service, Get-EventLog</code>), and the classic <code>cmd</code> tools.`,
      memory: 'Pipe = a conveyor belt of text: each command does one small job and hands the result to the next.',
      examTip: 'Learn grep, pipes, and tail -f. They turn a thousand-line log into the three lines that matter.',
      tryTip: 'Run <code>history | awk \'{print $2}\' | sort | uniq -c | sort -rn | head</code> to see your most-used commands.',
      facts: ["ls, cd, cat, grep", "Pipes chain commands", "tail -f follows logs", "ping, traceroute, dig", "ss shows open ports", "Read commands before running"]
    },
    {
      id: 'ethics-law', title: 'Ethics, Law and Responsible Practice', tags: ['basics', 'off'],
      chain: ["Authorization is everything", "Written permission", "Scope and rules", "Report responsibly", "Unauthorized access is a crime"],
      blurb: 'The line between a security professional and a criminal is permission. Not skill, not intent. Permission.',
      detail: `<strong>The golden rule</strong>: only test systems you <strong>own</strong> or have <strong>explicit written permission</strong> to test. Port-scanning, probing or "just looking" at someone else's system without permission can be illegal, even with good intentions.

Laws (examples, varies by country):
• <strong>USA</strong>: Computer Fraud and Abuse Act (CFAA). <strong>UK</strong>: Computer Misuse Act. <strong>EU</strong>: national laws plus directives. Many countries have similar laws.
• <strong>Privacy and data protection</strong>: GDPR (EU), CCPA (California), HIPAA (US health data).
This is general education, not legal advice.

<strong>Professional practice</strong>
• <strong>Scope and rules of engagement (RoE)</strong>: exactly which systems, which times, which techniques are allowed.
• <strong>Authorization letter</strong> ("get out of jail free" card).
• <strong>Confidentiality</strong>: never share what you find outside the engagement.
• <strong>Do no harm</strong>: avoid outages and data loss. Stop if you hit something critical or out of scope.
• <strong>Report</strong> findings clearly.

<strong>Responsible disclosure</strong>: if you find a bug in someone else's system, report privately to the owner (security.txt, security@ address, or a bug bounty program) and give them time (often 90 days) to fix it before going public. Do not exploit it, copy data or demand money.

<strong>Bug bounties</strong>: HackerOne, Bugcrowd and company programs give legal permission within their rules. Read the scope carefully.

<strong>Safe places to practice</strong>: your own lab VMs, Hack The Box, TryHackMe, OverTheWire, PortSwigger Academy, DVWA. All made for this.

<strong>Codes of ethics</strong>: (ISC)2 and ISACA codes: protect society, act honorably, provide diligent service, advance the profession.

Ethics in this course: everything offensive is taught as <em>concepts to understand and defend against</em>, not as instructions to attack real targets.`,
      memory: 'Permission slip first, scan second. "I was just curious" is not a legal defense.',
      examTip: 'Before any test: scope, written authorization, contact for emergencies, and a plan to stop. Missing any of these means the test is not ready.',
      facts: ["Written permission required", "Scope and rules of engagement", "Responsible disclosure about 90 days", "Bug bounties define legal scope", "Practice in your own lab", "CFAA, Computer Misuse Act"]
    }
  ]
},
{
  id: 'network', icon: '🌐', title: 'Network+ (N10-009)',
  subtitle: 'Networking from the cable to the cloud. Five exam domains: concepts, implementation, operations, security, troubleshooting.',
  concepts: [
    {
      id: 'osi-tcpip', title: 'OSI and TCP/IP Models', tags: ['net'],
      chain: ["Layers split the job", "7 OSI layers", "4 TCP/IP layers", "Data wrapped at each layer", "Troubleshoot layer by layer"],
      blurb: 'A stack of layers, each doing one small job. It is the vocabulary every network person uses, and a big chunk of the exam.',
      detail: `<strong>OSI model (7 layers)</strong>, top to bottom:
7. <strong>Application</strong>: user-facing protocols (HTTP, DNS, SMTP).
6. <strong>Presentation</strong>: encoding, encryption, compression (TLS is often placed here).
5. <strong>Session</strong>: opens, manages, closes conversations.
4. <strong>Transport</strong>: end-to-end delivery. <strong>TCP</strong> (reliable) and <strong>UDP</strong> (fast). PDU: <strong>segment</strong> (TCP) or datagram (UDP). Ports.
3. <strong>Network</strong>: logical addressing and routing. <strong>IP</strong>, routers. PDU: <strong>packet</strong>.
2. <strong>Data Link</strong>: local delivery with MAC addresses, switches. PDU: <strong>frame</strong>.
1. <strong>Physical</strong>: cables, radio, bits.

<strong>TCP/IP model (4 layers)</strong>: Application (OSI 5-7), Transport, Internet, Network Access (OSI 1-2).

<strong>Encapsulation</strong>: data goes down the stack, each layer adds a header: Data, then Segment (adds ports), then Packet (adds IPs), then Frame (adds MACs), then Bits.

<strong>Device layers</strong>: hub (1), switch (2), router (3), firewall (3 to 7), load balancer (4 to 7).

<strong>Troubleshooting by layer</strong>:
• Cable unplugged or link light off: layer 1.
• Wrong VLAN, MAC, duplex: layer 2.
• Wrong IP, gateway, routing: layer 3.
• Port blocked, service down: layer 4.
• App bug or credentials: layer 7.

Mnemonic top-down: "All People Seem To Need Data Processing". Bottom-up: "Please Do Not Throw Sausage Pizza Away".`,
      memory: 'Layers 1 to 7: Physical, Data link, Network, Transport, Session, Presentation, Application. "Please Do Not Throw Sausage Pizza Away".',
      examTip: 'PDUs by layer: bits (1), frames (2), packets (3), segments (4). If a question mentions MAC addresses, think layer 2. IP addresses, layer 3. Ports, layer 4.',
      facts: ["7 OSI layers", "L2 frame, L3 packet, L4 segment", "Switch = layer 2", "Router = layer 3", "Encapsulation adds headers", "TCP/IP has 4 layers"]
    },
    {
      id: 'ipv4-subnetting', title: 'IPv4 Addressing and Subnetting', tags: ['net'],
      chain: ["32-bit address", "Network part + host part", "Mask or /prefix divides them", "Hosts = 2^h - 2", "Private ranges stay local"],
      blurb: 'Subnetting looks like black magic until you realize it is powers of two. Learn the trick once and it is fast.',
      detail: `An <strong>IPv4 address</strong> is 32 bits, written as four decimal bytes: <code>192.168.1.10</code>.

The <strong>subnet mask</strong> (or <strong>CIDR prefix</strong>) says how many bits are the network part.
• /24 = 255.255.255.0: 24 network bits, 8 host bits.
• /16 = 255.255.0.0. /8 = 255.0.0.0.

<strong>Hosts per subnet = 2^(host bits) - 2</strong> (minus network address and broadcast).
• /24: 2^8 - 2 = <strong>254</strong> hosts.
• /26: 6 host bits: 2^6 - 2 = <strong>62</strong> hosts. Block size 64.
• /27: 30 hosts (block 32). /28: 14 (block 16). /30: 2 hosts (point-to-point links).

<strong>Subnetting example</strong>: split 192.168.1.0/24 into /26 subnets (block size 64):
• 192.168.1.0 to .63 (network .0, broadcast .63, usable .1 to .62)
• 192.168.1.64 to .127
• 192.168.1.128 to .191
• 192.168.1.192 to .255

Quick method: block size = 256 - mask value in the interesting octet. /26 mask octet 192, so 256 - 192 = 64.

<strong>Private ranges (RFC 1918)</strong>: <strong>10.0.0.0/8</strong>, <strong>172.16.0.0/12</strong> (172.16 to 172.31), <strong>192.168.0.0/16</strong>. Not routed on the internet, need NAT.
• <strong>APIPA</strong> 169.254.0.0/16: self-assigned when DHCP fails. <strong>Loopback</strong> 127.0.0.1. <strong>Multicast</strong> 224.0.0.0/4.

<strong>Special addresses</strong>: network address (all host bits 0), broadcast (all 1s), default gateway (the router on your subnet).

<strong>Classes</strong> (historic): A 1-126, B 128-191, C 192-223. Modern networks use CIDR.

<strong>NAT/PAT</strong>: many private hosts share one public IP, using different ports.

Why security cares: segmentation by subnet limits attacker movement, and firewall rules use CIDR ranges.`,
      memory: 'Block size = 256 minus the mask byte. /26 mask 192, block 64. Powers of two: 2, 4, 8, 16, 32, 64, 128, 256.',
      examTip: 'Usable hosts = total minus 2. A /30 has 4 addresses but only 2 hosts. Do not forget the network and broadcast addresses.',
      tryTip: 'Write down 10 subnets by hand: for 10.1.0.0/20, list the block size (16 in the third octet) and the first three ranges. Check with an online calculator.',
      facts: ["IPv4 = 32 bits", "/24 = 254 hosts", "/26 = 62 hosts", "Private: 10/8, 172.16/12, 192.168/16", "APIPA: 169.254.x.x", "Block size = 256 - mask byte"]
    },
    {
      id: 'ipv6', title: 'IPv6', tags: ['net'],
      chain: ["128-bit addresses", "Hex, with :: shortcut", "Built-in autoconfiguration", "No need for NAT", "Link-local, global, unique-local"],
      blurb: 'IPv4 ran out of addresses. IPv6 has so many that every grain of sand could have its own.',
      detail: `<strong>IPv6</strong> addresses are <strong>128 bits</strong>, written as eight groups of four hex digits: <code>2001:0db8:0000:0000:0000:0000:0000:0001</code>.

<strong>Shortening</strong>:
1. Drop leading zeros in each group.
2. Replace ONE run of all-zero groups with <code>::</code>.
So the example becomes <code>2001:db8::1</code>.

Size: 2^128 = about 3.4 x 10^38 addresses.

<strong>Address types</strong>
• <strong>Global unicast</strong> (public): 2000::/3. Example 2001:db8::/32 is the documentation range.
• <strong>Link-local</strong>: <strong>fe80::/10</strong>. Automatic on every interface, only works on the local link.
• <strong>Unique local</strong> (private-ish): fc00::/7 (usually fd00::/8).
• <strong>Loopback</strong>: <strong>::1</strong>. <strong>Unspecified</strong>: ::.
• <strong>Multicast</strong>: ff00::/8. (No broadcast in IPv6.)
• <strong>Anycast</strong>: one address, nearest of many servers.

<strong>Autoconfiguration</strong>:
• <strong>SLAAC</strong>: the router advertises a prefix (/64) and the host builds its own address. DHCPv6 is optional.
• <strong>NDP</strong> (Neighbor Discovery Protocol) replaces ARP.

<strong>Standard subnet</strong>: /64 (64 bits for the host part).

<strong>Transition methods</strong>: <strong>dual stack</strong> (run IPv4 and IPv6 together), tunneling (6to4, Teredo), NAT64.

<strong>Security notes</strong>
• IPv6 does not remove the need for a firewall. NAT was never real security.
• Many networks forget to secure IPv6 while it is enabled by default. Attackers use it.
• Rogue Router Advertisements can redirect traffic (RA Guard on switches).
• IPsec was designed in, but is optional in practice.

Exam favorites: shortening addresses, link-local fe80::, the loopback ::1, and the fact that there is no broadcast.`,
      memory: 'IPv6: 128 bits, 8 groups of hex, one "::" allowed per address, fe80 means link-local, ::1 means "me".',
      examTip: 'You can use "::" only ONCE in an address. If you used it twice, you cannot tell how many zeros each one replaced.',
      facts: ["128-bit addresses", "fe80::/10 = link-local", "::1 = loopback", "No broadcast", "SLAAC autoconfig", "Standard subnet is /64"]
    },
    {
      id: 'tcp-udp-ports', title: 'TCP, UDP and Common Ports', tags: ['net', 'sec'],
      chain: ["TCP: reliable, connection-oriented", "Three-way handshake", "UDP: fast, no guarantees", "Ports pick the service", "Memorize the common ones"],
      blurb: 'The two ways data travels, and the phone-extension numbers (ports) of the internet. You need the common ones in your head.',
      detail: `<strong>TCP</strong>: reliable. Handshake, ordered delivery, retransmission, flow control. Used for web, email, file transfer.
<strong>Three-way handshake</strong>: client SYN, server SYN-ACK, client ACK. Teardown uses FIN (or RST to abort).

<strong>UDP</strong>: no handshake, no guarantee. Low delay. Used for DNS queries, streaming, VoIP, gaming, DHCP.

<strong>Ports</strong>: 16-bit numbers (0 to 65,535). Well-known: 0 to 1023. Registered: 1024 to 49151. Dynamic/ephemeral: 49152 to 65535.

<strong>Must-know ports</strong>
• <strong>20/21</strong> FTP (data/control, unencrypted). <strong>22</strong> SSH, SFTP. <strong>23</strong> Telnet (unencrypted).
• <strong>25</strong> SMTP. <strong>110</strong> POP3. <strong>143</strong> IMAP. (Secure: 465/587 SMTP, 995 POP3S, 993 IMAPS.)
• <strong>53</strong> DNS (UDP, TCP for big replies). <strong>67/68</strong> DHCP (UDP).
• <strong>80</strong> HTTP. <strong>443</strong> HTTPS. <strong>123</strong> NTP (UDP).
• <strong>161/162</strong> SNMP (UDP). <strong>389</strong> LDAP. <strong>636</strong> LDAPS.
• <strong>445</strong> SMB. <strong>3389</strong> RDP. <strong>514</strong> Syslog (UDP). <strong>69</strong> TFTP (UDP).
• <strong>1433</strong> MS SQL. <strong>3306</strong> MySQL. <strong>5432</strong> PostgreSQL.

<strong>Socket</strong> = IP + port. A connection is identified by source IP, source port, destination IP, destination port, and protocol.

<strong>Stateful vs stateless</strong>: stateful firewalls remember connections and allow return traffic automatically. Stateless filters check each packet alone.

<strong>Security notes</strong>
• Prefer encrypted versions: SSH over Telnet, SFTP/FTPS over FTP, HTTPS over HTTP.
• Close ports you do not use. Open ports are the attack surface.
• SYN flood: attacker sends many SYNs and never finishes, exhausting server resources. Mitigated by SYN cookies and rate limiting.`,
      memory: 'Secure pairs: 22 (SSH) replaces 23 (Telnet), 443 replaces 80, 993/995 replace 143/110. Remember 22, 25, 53, 80, 443 first.',
      examTip: 'DNS uses UDP 53 for normal queries and TCP 53 for zone transfers and big replies. Exams love this detail.',
      facts: ["TCP: SYN, SYN-ACK, ACK", "UDP: no handshake", "22 SSH, 23 Telnet", "53 DNS, 67/68 DHCP", "80 HTTP, 443 HTTPS", "3389 RDP, 445 SMB"]
    },
    {
      id: 'dns-dhcp', title: 'DNS and DHCP', tags: ['net'],
      chain: ["DHCP gives you an address", "DORA: discover, offer, request, ack", "DNS turns names to IPs", "Records: A, AAAA, MX, CNAME", "Both are attack targets"],
      blurb: 'Two quiet services that make everything else work. DHCP says who you are, DNS says where everything is.',
      detail: `<strong>DHCP</strong> (UDP 67/68) hands out IP settings automatically: address, mask, gateway, DNS servers, lease time.
<strong>DORA</strong>: <strong>D</strong>iscover (broadcast "anyone?"), <strong>O</strong>ffer, <strong>R</strong>equest, <strong>A</strong>cknowledge.
• <strong>Lease</strong>: renews at 50% of the time. <strong>Reservation</strong>: fixed address by MAC. <strong>Scope</strong>: the pool. <strong>Relay</strong> (helper): forwards across routers.
• Fails? You get 169.254.x.x (APIPA).

<strong>DNS</strong> (UDP/TCP 53) is the phone book.
Common <strong>records</strong>:
• <strong>A</strong>: name to IPv4. <strong>AAAA</strong>: name to IPv6.
• <strong>CNAME</strong>: alias to another name.
• <strong>MX</strong>: mail servers. <strong>TXT</strong>: text (SPF, DKIM, DMARC for email authentication).
• <strong>NS</strong>: name servers. <strong>SOA</strong>: zone authority info. <strong>PTR</strong>: IP to name (reverse lookup). <strong>SRV</strong>: service location.

<strong>Resolution path</strong>: your device's cache, the recursive resolver (ISP or 8.8.8.8, 1.1.1.1), root servers, TLD servers (.com), the domain's authoritative server. Answers are cached for the <strong>TTL</strong>.

<strong>Tools</strong>: <code>nslookup</code>, <code>dig</code>, <code>host</code>.

<strong>Security</strong>
• <strong>DNS spoofing/cache poisoning</strong>: fake answers send users to fake sites. <strong>DNSSEC</strong> signs records.
• <strong>DNS over HTTPS/TLS</strong> encrypts queries.
• <strong>Rogue DHCP server</strong>: hands out a malicious gateway or DNS. <strong>DHCP snooping</strong> on switches trusts only legit ports.
• <strong>DHCP starvation</strong>: exhausting the pool.
• <strong>DNS tunneling</strong>: hiding data in DNS queries to sneak out. Detect with unusual query lengths or volumes.
• <strong>Zone transfer</strong> (AXFR) should be restricted.

When "the internet is down" but pinging 8.8.8.8 works, it is DNS.`,
      memory: 'DORA the Explorer finds your address. DNS: A = Address, MX = Mail eXchange, CNAME = Canonical alias NAME.',
      examTip: 'If you can ping an IP but not the name, think DNS. If you have a 169.254 address, think DHCP failure.',
      facts: ["DORA: Discover, Offer, Request, Ack", "A, AAAA, MX, CNAME, TXT, PTR", "APIPA 169.254", "DNSSEC signs records", "DHCP snooping stops rogue servers", "TTL controls caching"]
    },
    {
      id: 'switching-vlans', title: 'Switching, VLANs and STP', tags: ['net'],
      chain: ["Switch learns MAC addresses", "Forwards by MAC table", "VLANs split the network", "Trunks carry many VLANs", "STP prevents loops"],
      blurb: 'The switch is the post office clerk of the local network. VLANs let one physical switch pretend to be many.',
      detail: `<strong>Switch</strong> (layer 2): forwards <strong>frames</strong> using a <strong>MAC address table</strong>. It learns which MAC is on which port by looking at source addresses. Unknown destination? It floods to all ports. Each port is its own <strong>collision domain</strong>, the switch itself is one <strong>broadcast domain</strong> (unless VLANs).

<strong>MAC address</strong>: 48 bits, written <code>AA:BB:CC:11:22:33</code>. First half is the vendor (OUI).
<strong>ARP</strong>: finds the MAC for a known IP on the local network ("who has 192.168.1.1?").

<strong>VLANs</strong> (802.1Q): logical networks on shared switches. Separate broadcast domains: finance, guests, IoT, servers. 12-bit ID: 1 to 4094.
• <strong>Access port</strong>: one VLAN, for end devices.
• <strong>Trunk port</strong>: carries many VLANs with 802.1Q tags between switches and routers. <strong>Native VLAN</strong> = untagged traffic.
• Traffic between VLANs needs a <strong>router</strong> (or layer 3 switch): "router on a stick" or SVIs.

<strong>STP (Spanning Tree Protocol, 802.1D)</strong>: blocks redundant links to prevent <strong>loops</strong> (which cause broadcast storms). Faster versions: RSTP (802.1w).

<strong>Other switch features</strong>: link aggregation (LACP, combine ports), PoE (power for phones, APs), port mirroring (SPAN, for monitoring), QoS, duplex and speed settings (mismatch causes errors).

<strong>Security</strong>
• <strong>Port security</strong>: limit MAC addresses per port.
• <strong>DHCP snooping, Dynamic ARP Inspection</strong>: stop spoofing.
• <strong>802.1X</strong>: authenticate devices before they join.
• <strong>VLAN hopping</strong> and <strong>MAC flooding</strong> attacks: avoid default VLAN 1, disable unused ports, set trunk modes explicitly.
• <strong>ARP spoofing</strong>: an attacker claims the gateway's IP to intercept traffic.

Best practice: separate user, server, management, guest and IoT networks with VLANs and firewall rules between them.`,
      memory: 'Switch = learns "who lives on which port". VLAN = invisible walls inside one building. Trunk = the corridor that carries all of them.',
      examTip: 'A VLAN is a broadcast domain. Hosts in different VLANs cannot talk without a router, even if they are plugged into the same switch.',
      facts: ["Switch uses a MAC table", "VLAN IDs 1 to 4094", "802.1Q tags trunks", "STP stops loops", "ARP: IP to MAC", "802.1X port authentication"]
    },
    {
      id: 'routing-nat', title: 'Routing and NAT', tags: ['net'],
      chain: ["Router reads the destination IP", "Looks up the routing table", "Longest prefix wins", "Static or dynamic routes", "NAT lets private hosts share a public IP"],
      blurb: 'Routers are the road signs of the internet. NAT is the trick that kept IPv4 alive for 20 extra years.',
      detail: `A <strong>router</strong> forwards packets between networks using a <strong>routing table</strong>: destination network, next hop, interface, metric.
• <strong>Longest prefix match</strong>: the most specific route wins (/24 beats /16).
• <strong>Default route</strong> 0.0.0.0/0: "everything else goes this way" (to the ISP).
• <strong>Default gateway</strong>: the router address hosts use to leave their subnet.

<strong>Static vs dynamic</strong>
• <strong>Static</strong>: manually set. Simple, predictable, no overhead, does not adapt.
• <strong>Dynamic protocols</strong> exchange routes:
  • <strong>RIP</strong> (distance-vector, hop count, max 15, old).
  • <strong>OSPF</strong> (link-state, cost, fast convergence, inside a company).
  • <strong>EIGRP</strong> (Cisco, hybrid).
  • <strong>BGP</strong> (path-vector, between organizations, the internet's routing glue).
• <strong>Administrative distance</strong>: trust level between sources. Lower wins: connected 0, static 1, OSPF 110, RIP 120, eBGP 20.

<strong>NAT (Network Address Translation)</strong>
• <strong>Static NAT</strong>: one private to one public.
• <strong>Dynamic NAT</strong>: pool of public addresses.
• <strong>PAT</strong> (port address translation, "NAT overload"): many private hosts share one public IP, distinguished by source ports. What your home router does.
• Side effect: hides internal addressing, but is NOT a firewall.
• Problems: breaks some protocols, hinders inbound connections (port forwarding needed).

<strong>Other concepts</strong>: <strong>TTL</strong> (hop limit, prevents loops, traceroute uses it), <strong>first-hop redundancy</strong> (HSRP/VRRP), <strong>route summarization</strong>, <strong>subinterfaces</strong>, <strong>ACLs</strong> (filter by IP/port).

<strong>Security</strong>: route hijacking (BGP hijacks have rerouted traffic of big companies), routing protocol authentication, anti-spoofing filters (block private source addresses from the internet).`,
      memory: 'Most specific road sign wins (longest prefix). If none matches, take the default road. OSPF is inside the company, BGP is between companies.',
      examTip: 'NAT is not a security feature. It hides addresses, but a stateful firewall is what actually blocks unwanted traffic.',
      facts: ["Longest prefix wins", "Default route 0.0.0.0/0", "OSPF: link-state, inside", "BGP: between organizations", "PAT shares one public IP", "TTL stops loops"]
    },
    {
      id: 'wireless-networks', title: 'Wireless Networking', tags: ['net', 'sec'],
      chain: ["Radio instead of cables", "2.4, 5 and 6 GHz bands", "Wi-Fi standards 802.11", "WPA3 secures it", "Site survey finds dead zones"],
      blurb: 'Wi-Fi is just radio with a protocol on top. The band you choose decides range versus speed, and the security setting decides who can eavesdrop.',
      detail: `<strong>802.11 standards</strong> (Wi-Fi names):
• 802.11b: 2.4 GHz, 11 Mbit/s. 802.11a: 5 GHz, 54 Mbit/s. 802.11g: 2.4 GHz, 54 Mbit/s.
• <strong>802.11n (Wi-Fi 4)</strong>: 2.4 and 5 GHz, up to 600 Mbit/s, MIMO.
• <strong>802.11ac (Wi-Fi 5)</strong>: 5 GHz, gigabit speeds, MU-MIMO.
• <strong>802.11ax (Wi-Fi 6/6E)</strong>: 2.4, 5 (and 6 GHz with 6E), OFDMA, efficiency in crowded places.
• <strong>802.11be (Wi-Fi 7)</strong>: newer.

<strong>Bands</strong>
• <strong>2.4 GHz</strong>: longer range, better through walls, slower, crowded (microwaves, Bluetooth). Non-overlapping channels: <strong>1, 6, 11</strong> (US).
• <strong>5 GHz</strong>: faster, shorter range, more channels.
• <strong>6 GHz</strong>: lots of clean spectrum, shortest range.

<strong>Terms</strong>: SSID (network name), BSSID (AP MAC), AP, controller, mesh, roaming, channel width (20/40/80/160 MHz), RSSI (signal strength, in dBm; around -50 great, -70 okay, -80 poor).

<strong>Security</strong>
• <strong>Open</strong>: no encryption. Avoid, or use a captive portal + VPN.
• <strong>WEP</strong>: broken. <strong>WPA</strong>: obsolete. <strong>WPA2</strong>: AES-CCMP, still common. <strong>WPA3</strong>: SAE (stronger password handshake, resists offline guessing), forward secrecy.
• <strong>Personal</strong> (pre-shared key) vs <strong>Enterprise</strong> (802.1X with RADIUS, per-user credentials).
• <strong>WPS</strong> (PIN setup) is weak. Disable it.
• Hiding the SSID is not security.
• Threats: <strong>evil twin</strong> (fake AP with the same name), <strong>rogue AP</strong>, <strong>deauthentication</strong> attacks, <strong>war driving</strong>, weak passphrases.

<strong>Design</strong>: <strong>site survey</strong> (heat map of coverage), place APs away from metal and microwaves, avoid channel overlap, guest network isolated from the main one, WPA3/WPA2 with a long passphrase (15+ characters).

Other wireless: Bluetooth (2.4 GHz, short range), NFC (a few cm), Zigbee, cellular (4G/5G).

Link to the Circuit course: the BLE and Wi-Fi trade-offs for wearables.`,
      memory: 'Non-overlapping 2.4 GHz channels: 1, 6, 11. Higher GHz means faster but shorter. WPA3 is the one to use.',
      examTip: 'WPA2-Enterprise uses 802.1X and RADIUS for per-user logins. WPA2-Personal uses one shared passphrase for everyone.',
      facts: ["2.4: range, 5: speed, 6: clean", "Channels 1, 6, 11", "Wi-Fi 6 = 802.11ax", "WPA3 uses SAE", "Enterprise = 802.1X + RADIUS", "Evil twin = fake AP"]
    },
    {
      id: 'cabling-physical', title: 'Cabling and the Physical Layer', tags: ['net'],
      chain: ["Copper twisted pair", "Fiber for distance and speed", "Categories set the speed", "Connectors and standards", "PoE carries power"],
      blurb: 'Sometimes the problem really is a bad cable. Know your copper, your fiber and your limits.',
      detail: `<strong>Copper twisted pair (Ethernet)</strong>: 8 wires in 4 twisted pairs. Twisting cancels interference. Max segment length: <strong>100 m</strong>. Connector: <strong>RJ-45</strong>. Standards: T568A and T568B wiring.
• <strong>Cat5e</strong>: 1 Gbit/s to 100 m.
• <strong>Cat6</strong>: 1 Gbit/s to 100 m, 10 Gbit/s to about 55 m.
• <strong>Cat6a</strong>: 10 Gbit/s to 100 m.
• <strong>Cat7/8</strong>: shielded, data-center speeds (25/40 Gbit/s on Cat8 at short range).
• <strong>UTP</strong> (unshielded), <strong>STP/FTP</strong> (shielded). <strong>Plenum</strong> rated cable (fire-safe) in air spaces.
• <strong>Straight-through</strong> (different devices), <strong>crossover</strong> (like devices; mostly auto-sensed now).

<strong>Fiber optic</strong>: light in glass.
• <strong>Single-mode (SMF)</strong>: thin core (9 micrometer), laser, long distance (kilometers, tens of km).
• <strong>Multimode (MMF)</strong>: thicker core (50/62.5 micrometer), LED/VCSEL, up to a few hundred meters.
• Connectors: <strong>LC</strong> (small), <strong>SC</strong>, <strong>ST</strong>, MPO (many fibers).
• Immune to electrical interference, harder to tap, higher speeds.

<strong>Ethernet standards</strong>: 10BASE-T, 100BASE-TX (Fast), <strong>1000BASE-T</strong> (Gigabit), <strong>10GBASE-T</strong>, SX/LX (fiber).

<strong>Transceivers</strong>: SFP (1G), SFP+ (10G), QSFP (40/100G). <strong>Media converters</strong> link fiber and copper.

<strong>PoE</strong> (Power over Ethernet): <strong>802.3af</strong> up to 15.4 W per port, <strong>802.3at</strong> (PoE+) 30 W, <strong>802.3bt</strong> (PoE++) 60 to 90 W. Powers IP phones, cameras, APs.

<strong>Tools</strong>: crimper, punch-down tool, <strong>cable tester</strong>, <strong>toner probe</strong>, <strong>TDR / OTDR</strong> (find breaks), <strong>loopback plug</strong>, light meter.

<strong>Common cable problems</strong>: attenuation (signal loss over distance), crosstalk (NEXT), EMI, wrong pinout, split pairs, bent fiber, dirty connectors, exceeding 100 m, duplex mismatch.

<strong>Other terms</strong>: patch panel, demarc (where the provider ends), MDF/IDF (main and intermediate distribution frames), structured cabling.`,
      memory: 'Copper stops at 100 m. Cat5e, Cat6, Cat6a: 1G, 1G (10G short), 10G. Single-mode = single skinny laser for long hauls.',
      examTip: 'The 100 meter limit applies to the whole copper run, including patch cords. Beyond that, use fiber or a switch/repeater.',
      facts: ["Copper max 100 m", "Cat6a: 10G to 100 m", "SMF for long distance", "LC and SC connectors", "PoE 802.3af: 15.4 W", "TDR finds breaks"]
    },
    {
      id: 'network-devices-topologies', title: 'Network Devices and Topologies', tags: ['net'],
      chain: ["Hub, switch, router", "Firewall and IDS/IPS", "Load balancers and proxies", "Topologies: star, mesh", "Three-tier and spine-leaf"],
      blurb: 'Who does what in a network, and how they are wired together.',
      detail: `<strong>Devices</strong>
• <strong>Hub</strong> (L1): repeats to all ports. Obsolete.
• <strong>Bridge / Switch</strong> (L2). <strong>Layer 3 switch</strong> does routing between VLANs at wire speed.
• <strong>Router</strong> (L3): between networks.
• <strong>Firewall</strong>: filters by rules. Types: packet filter, <strong>stateful</strong>, <strong>NGFW</strong> (application-aware, IPS, TLS inspection), <strong>WAF</strong> (web apps).
• <strong>IDS</strong> (detects, alerts) vs <strong>IPS</strong> (detects and blocks, sits in line).
• <strong>Load balancer</strong>: spreads traffic across servers (round-robin, least connections), health checks.
• <strong>Proxy</strong>: forward proxy (clients to internet, filtering/caching), <strong>reverse proxy</strong> (in front of servers).
• <strong>Access point</strong>, <strong>wireless controller</strong>, <strong>modem</strong>, <strong>VPN concentrator</strong>, <strong>media converter</strong>.
• <strong>NAS/SAN</strong> storage. <strong>VoIP gear</strong>.

<strong>Topologies</strong>
• <strong>Star</strong>: all devices connect to a central switch. The common LAN design. One cable fails, one device loses connection. Center is a single point of failure.
• <strong>Mesh</strong>: many connections between nodes (full or partial). Very redundant, costly. Wi-Fi mesh, WAN backbones.
• <strong>Bus</strong> and <strong>ring</strong>: historical.
• <strong>Hybrid</strong>: mix.
• <strong>Point-to-point</strong> and <strong>hub-and-spoke</strong> (branch offices to HQ).

<strong>Data center designs</strong>
• <strong>Three-tier</strong>: core, distribution, access.
• <strong>Collapsed core</strong>: two tiers for smaller networks.
• <strong>Spine-leaf</strong>: every leaf connects to every spine. Predictable low latency for east-west traffic.

<strong>Traffic flow</strong>: <strong>north-south</strong> (in/out of the data center) vs <strong>east-west</strong> (server to server).

<strong>Network types</strong>: LAN, WAN, MAN, <strong>WLAN</strong>, <strong>PAN</strong> (personal), <strong>SAN</strong>, <strong>SD-WAN</strong>, <strong>CAN</strong> (campus).

<strong>Reading a network diagram</strong>: internet, edge router, firewall, DMZ, core switch, VLANs. Practice drawing one for your home.`,
      memory: 'IDS = a burglar alarm (it tells you). IPS = a guard who tackles the burglar (it blocks). Star is the one in your house.',
      examTip: 'An IPS sits IN LINE and can block. An IDS sits out of band (often on a mirrored port) and only alerts.',
      facts: ["Switch L2, router L3", "Stateful firewall tracks connections", "IDS detects, IPS blocks", "Star: the common LAN", "Spine-leaf for data centers", "East-west = server to server"]
    },
    {
      id: 'network-services', title: 'Network Services and Protocols', tags: ['net', 'sec'],
      chain: ["Time: NTP", "Management: SNMP, syslog", "Remote access: SSH, RDP", "File sharing: SMB, FTP", "Directory: LDAP"],
      blurb: 'The supporting cast. They do not make headlines, but when one breaks everything else behaves strangely.',
      detail: `<strong>NTP</strong> (UDP 123): keeps clocks in sync. Critical for logs, certificates, Kerberos (a 5 minute clock skew breaks it).

<strong>SNMP</strong> (UDP 161/162): monitor and manage devices. Versions 1/2c use plaintext "community strings" (public/private are default and weak). <strong>SNMPv3</strong> adds authentication and encryption. Traps are alerts from devices. <strong>MIB/OID</strong> describe values.

<strong>Syslog</strong> (UDP 514): centralized logging. Severity levels 0 (emergency) to 7 (debug). Feed a SIEM.

<strong>Remote access</strong>
• <strong>SSH</strong> (22): encrypted shell, SFTP, tunneling. Use keys, disable root login and passwords.
• <strong>Telnet</strong> (23): plaintext. Do not use.
• <strong>RDP</strong> (3389): Windows desktop. Never expose directly to the internet. Use VPN and MFA.
• <strong>VNC</strong> (5900).
• <strong>VPN</strong>: site-to-site and client-to-site. IPsec (UDP 500/4500), OpenVPN, WireGuard, SSL/TLS VPN. <strong>Split tunnel</strong> vs <strong>full tunnel</strong>.
• <strong>Jump host / bastion</strong>.

<strong>File transfer and sharing</strong>: FTP (21, plaintext), <strong>SFTP</strong> (over SSH, 22), <strong>FTPS</strong>, TFTP (69, no auth), <strong>SMB</strong> (445, Windows shares; old SMBv1 is dangerous), NFS (Linux).

<strong>Email</strong>: SMTP (send), POP3 (download), IMAP (sync). <strong>SPF, DKIM, DMARC</strong> (DNS-based) fight spoofing.

<strong>Directory and identity</strong>: <strong>LDAP</strong> (389), <strong>LDAPS</strong> (636), <strong>Active Directory</strong>, <strong>Kerberos</strong> (88), RADIUS (1812/1813), TACACS+ (49).

<strong>Voice and video</strong>: <strong>SIP</strong> (5060/5061), RTP, QoS.

<strong>Web</strong>: HTTP/HTTPS, proxies, <strong>REST</strong> APIs.

<strong>Time and certificates</strong>: wrong time breaks TLS validation.

<strong>Others</strong>: <strong>DHCP</strong>, <strong>DNS</strong> (earlier), <strong>IPAM</strong> (tracks addresses), <strong>NetFlow/IPFIX</strong> (traffic summaries).

Security basics: replace plaintext protocols with encrypted ones, restrict management protocols to a management VLAN, change defaults, and log everything.`,
      memory: 'Encrypted siblings: Telnet to SSH, FTP to SFTP, HTTP to HTTPS, SNMP v1/2 to v3, LDAP to LDAPS.',
      examTip: 'Time sync matters for security: logs from different devices must line up, and Kerberos and TLS depend on accurate clocks.',
      facts: ["NTP: UDP 123", "SNMPv3 is secure", "Syslog: 514", "SSH keys beat passwords", "Never expose RDP", "SPF, DKIM, DMARC for email"]
    },
    {
      id: 'cloud-virtualization', title: 'Cloud and Virtualization Networking', tags: ['net', 'sec'],
      chain: ["Virtual machines share hardware", "Cloud rents infrastructure", "IaaS, PaaS, SaaS", "Virtual networks and VPCs", "Connect on-prem with VPN or direct link"],
      blurb: 'The network now includes things that do not physically exist. Virtual switches, virtual networks, and someone else\'s computers.',
      detail: `<strong>Virtualization</strong>: a <strong>hypervisor</strong> runs multiple virtual machines (VMs) on one physical host. Type 1 (bare metal: ESXi, Hyper-V, KVM), Type 2 (on an OS: VirtualBox). <strong>Virtual switches</strong> connect VMs. <strong>Containers</strong> (Docker, Kubernetes) are lighter.

<strong>Cloud service models</strong>
• <strong>IaaS</strong>: rent virtual machines, storage, networks (AWS EC2, Azure VMs). You manage the OS and up.
• <strong>PaaS</strong>: rent a platform to run code (App Service, Heroku). Provider manages the OS.
• <strong>SaaS</strong>: use software (Microsoft 365, Gmail). Provider manages almost everything.
Plus <strong>FaaS/serverless</strong> (Lambda functions).

<strong>Deployment</strong>: public, private, hybrid, multi-cloud, community.

<strong>Cloud networking</strong>
• <strong>VPC/VNet</strong>: your own private virtual network in the cloud (subnets, route tables, gateways).
• <strong>Security groups / NSGs</strong> (stateful, per instance), <strong>network ACLs</strong> (stateless, per subnet).
• <strong>Internet gateway, NAT gateway</strong>, <strong>load balancers</strong>.
• <strong>Connecting to on-premises</strong>: <strong>site-to-site VPN</strong> (IPsec over the internet), <strong>dedicated connection</strong> (AWS Direct Connect, Azure ExpressRoute), <strong>VPC peering</strong>, transit gateways.
• <strong>Software-defined networking (SDN)</strong>: separate the control plane (decisions) from the data plane (forwarding) with central control. <strong>SD-WAN</strong> for branch connectivity.
• <strong>NFV</strong>: network functions as software (virtual firewalls).

<strong>Terms</strong>: elasticity, scalability, multitenancy, availability zones, regions, <strong>storage area networks</strong> (iSCSI, Fibre Channel), <strong>Infrastructure as Code</strong> (Terraform), <strong>CDN</strong>.

<strong>Security</strong>
• <strong>Shared responsibility</strong>: the provider secures the cloud itself, you secure what you put in it.
• Common failures: public storage buckets, over-broad IAM, open security groups (0.0.0.0/0 to SSH).
• VM sprawl, hypervisor escape (rare), snapshot exposure.
• Use private subnets, least-privilege IAM, logging, encryption, MFA.

Exam tip: be ready to name the service model from a short scenario.`,
      memory: 'Pizza analogy: IaaS = you cook with their kitchen, PaaS = they cook, you add toppings, SaaS = you order delivery.',
      examTip: 'In the shared responsibility model, data and access configuration are ALWAYS the customer\'s job, in every model.',
      facts: ["IaaS, PaaS, SaaS", "VPC = private cloud network", "Security groups are stateful", "Site-to-site VPN uses IPsec", "SDN separates control and data planes", "Hypervisor Type 1 = bare metal"]
    },
    {
      id: 'troubleshooting-method', title: 'The Troubleshooting Method and Tools', tags: ['net'],
      chain: ["Identify the problem", "Establish a theory", "Test it", "Plan and implement a fix", "Verify and document"],
      blurb: 'The exam has a favorite checklist, and so do the best engineers. Calm, ordered troubleshooting beats clever guessing.',
      detail: `<strong>CompTIA troubleshooting methodology</strong>:
1. <strong>Identify the problem</strong>: gather information, question users, identify symptoms, determine what changed, duplicate the problem, approach multiple problems individually.
2. <strong>Establish a theory of probable cause</strong> (question the obvious, consider multiple approaches, top-to-bottom or bottom-to-top OSI).
3. <strong>Test the theory</strong>. If confirmed, determine next steps. If not, establish a new theory or escalate.
4. <strong>Establish a plan of action</strong> and identify potential effects.
5. <strong>Implement the solution</strong> or escalate.
6. <strong>Verify full system functionality</strong> and implement preventive measures.
7. <strong>Document</strong> findings, actions and outcomes.

<strong>Tools</strong>
• <code>ping</code>: reachability and latency (ICMP).
• <code>traceroute / tracert</code>: path and where it stops.
• <code>ipconfig /all</code>, <code>ip addr</code>: address, mask, gateway, DNS.
• <code>nslookup / dig</code>: DNS.
• <code>arp -a</code>: IP to MAC table.
• <code>netstat / ss</code>: connections and listening ports.
• <code>route print / ip route</code>: routing table.
• <code>nmap</code> (on your own network): open ports.
• <code>tcpdump / Wireshark</code>: packet capture and analysis.
• Hardware: cable tester, toner, multimeter, Wi-Fi analyzer, loopback plug.

<strong>Typical symptom to cause map</strong>
• Cannot reach anything: cable, switch port, NIC, DHCP (169.254).
• Reach IPs but not names: DNS.
• Reach local but not outside: gateway, routing, NAT, firewall.
• Slow: congestion, duplex mismatch, bad cable, Wi-Fi interference, DNS delays.
• Intermittent: bad cable, flapping port, IP conflict, power/PoE issues.
• One site down: server, port, firewall rule, certificate expiry.
• Wi-Fi drops: channel overlap, signal strength, roaming settings, AP overload.

<strong>Habits</strong>: change one thing at a time, back up configs, keep a change log, use a known-good device to compare.

<strong>Bottom-up</strong> (start at cabling) fits suspected hardware. <strong>Top-down</strong> fits application complaints. <strong>Divide and conquer</strong> picks a middle layer (like ping an IP) and moves up or down.`,
      memory: 'Identify, Theory, Test, Plan, Implement, Verify, Document: "I Take Tea, Please, I Value Delicious" (silly but works).',
      examTip: 'The order matters on the exam. You must establish and test a theory BEFORE making changes, and document at the end.',
      facts: ["7 CompTIA steps", "ping, traceroute, nslookup", "169.254 = DHCP failure", "Wireshark captures packets", "Change one thing at a time", "Document at the end"]
    },
    {
      id: 'monitoring-performance', title: 'Network Monitoring and Performance', tags: ['net'],
      chain: ["Measure normal first", "Latency, jitter, loss", "Bandwidth vs throughput", "SNMP, NetFlow, logs", "QoS shapes priority"],
      blurb: 'You cannot call something slow until you know what normal looks like. Baselines, metrics and a few acronyms.',
      detail: `<strong>Key metrics</strong>
• <strong>Bandwidth</strong>: maximum capacity (a 1 Gbit/s link).
• <strong>Throughput</strong>: actual data moved (always lower, overhead and congestion).
• <strong>Latency</strong>: delay for a packet (ms). <strong>Round-trip time (RTT)</strong>.
• <strong>Jitter</strong>: variation in latency (hurts voice and video).
• <strong>Packet loss</strong>: percent of packets that never arrive. Over 1% hurts voice.
• <strong>Utilization</strong>: percent of bandwidth used (over 70 to 80% sustained is trouble).
• <strong>Error counters</strong>: CRC errors, runts, giants, collisions, drops.
• <strong>Availability</strong>: uptime percentage. 99.9% = 8.76 hours of downtime per year. 99.99% = 52.6 minutes. 99.999% = 5.26 minutes.

<strong>Tools and methods</strong>
• <strong>SNMP</strong> polling and traps, with dashboards (Zabbix, PRTG, Nagios, LibreNMS).
• <strong>NetFlow / sFlow / IPFIX</strong>: summaries of who talked to whom, how much. Excellent for finding top talkers and odd traffic.
• <strong>Syslog</strong> and <strong>SIEM</strong>.
• <strong>Packet capture</strong> (SPAN port or tap).
• <strong>Synthetic tests</strong>: scheduled pings or web checks.
• <strong>Speed tests</strong> and iPerf (measure throughput between two hosts).

<strong>Baselines</strong>: record normal levels over days and weeks (peak hours too) so anomalies stand out. Set <strong>thresholds</strong> and alerts, avoiding alarm fatigue.

<strong>QoS (Quality of Service)</strong>: prioritize important traffic (voice) over bulk traffic. Tools: classification and marking (DSCP), queuing, policing and shaping.

<strong>Performance fixes</strong>: upgrade links, load balance, caching/CDN, remove duplex mismatches, tune Wi-Fi channels, reduce broadcast domains, fix chatty applications.

<strong>Security angle</strong>: unusual traffic spikes, strange destinations or ports at night, and DNS volume jumps can signal a compromise or exfiltration.

<strong>Capacity planning</strong>: track growth and plan upgrades before the link maxes out.

For a wearable BCI: low latency and low jitter matter more than raw bandwidth.`,
      memory: 'Bandwidth = the size of the pipe. Throughput = how much water actually flows. Latency = how long one drop takes. Jitter = how uneven the drops arrive.',
      examTip: 'Availability numbers: each extra "9" cuts downtime 10x. 99.9% = 8.76 hours per year. Memorize these three.',
      facts: ["Bandwidth vs throughput", "Jitter hurts VoIP", "99.9% = 8.76 h downtime/year", "NetFlow shows top talkers", "Baseline first", "QoS prioritizes traffic"]
    }
  ]
},
{
  id: 'security-plus', icon: '🔐', title: 'Security+ (SY0-701)',
  subtitle: 'The five domains: general concepts, threats, architecture, operations, and program management.',
  concepts: [
    {
      id: 'security-controls', title: 'Security Controls: Categories and Types', tags: ['sec'],
      chain: ["Categories: technical, managerial, operational, physical", "Types: preventive, detective, corrective", "Deterrent, compensating, directive", "Pick the control that fits", "Layer them"],
      blurb: 'Security+ loves this classification. Know it and half the scenario questions answer themselves.',
      detail: `Controls are classified two ways at once.

<strong>Categories</strong> (what kind of thing it is):
• <strong>Technical</strong>: implemented with technology (firewall, encryption, antivirus, MFA).
• <strong>Managerial</strong> (administrative): policies, risk assessments, training plans.
• <strong>Operational</strong>: done by people day to day (guards, security awareness, incident handling).
• <strong>Physical</strong>: locks, fences, cameras, bollards.

<strong>Types</strong> (what job it does):
• <strong>Preventive</strong>: stops it before it happens (firewall, lock, least privilege).
• <strong>Deterrent</strong>: discourages (warning signs, visible cameras, banners).
• <strong>Detective</strong>: finds it while or after (IDS, logs, CCTV, audits).
• <strong>Corrective</strong>: fixes damage (restore from backup, patching, incident response).
• <strong>Compensating</strong>: a stand-in when the main control is not possible (extra monitoring when you cannot patch an old machine).
• <strong>Directive</strong>: tells people what to do (policies, procedures).

Examples to map:
• Security guard: physical + preventive/deterrent.
• SIEM alert rules: technical + detective.
• Acceptable use policy: managerial + directive.
• Backup restore: technical + corrective.
• Fence with a sign: physical + preventive + deterrent.

<strong>Gap analysis</strong> compares current controls with a target and finds what is missing.

How to answer a scenario: ask "what is it made of?" (category) and "what does it do?" (type). A control can wear more than one hat.`,
      memory: 'Categories: TMOP (Technical, Managerial, Operational, Physical). Types: "Don\'t Prevent Detect Correct Compensate Direct" in the order you would think about them.',
      examTip: 'A camera can be BOTH deterrent (visible) and detective (records). Read the question for what the control is used for in that scenario.',
      facts: ["Technical, managerial, operational, physical", "Preventive stops it", "Detective finds it", "Corrective fixes it", "Compensating is a stand-in", "Directive = policy"]
    },
    {
      id: 'malware-types', title: 'Malware Types', tags: ['sec'],
      chain: ["Virus needs a host", "Worm spreads on its own", "Trojan pretends to be useful", "Ransomware locks data", "Rootkit hides"],
      blurb: 'The bad-software zoo. Each type has a trick, and each trick suggests how to spot and stop it.',
      detail: `<strong>Spreading</strong>
• <strong>Virus</strong>: attaches to a file or program, needs a human to run it.
• <strong>Worm</strong>: self-spreads across networks without help (WannaCry, 2017, used an SMB flaw).
• <strong>Trojan</strong>: looks legitimate, hides malicious functions. <strong>RAT</strong> (remote access trojan) gives control.

<strong>Goals</strong>
• <strong>Ransomware</strong>: encrypts data, demands payment. Often with data theft too ("double extortion"). Defense: offline backups, patching, segmentation, MFA, EDR.
• <strong>Spyware / keyloggers</strong>: record activity and keystrokes.
• <strong>Adware</strong>: unwanted ads. <strong>PUP</strong>: potentially unwanted programs.
• <strong>Cryptominers</strong>: steal CPU for crypto.
• <strong>Botnet</strong>: army of infected machines, used for DDoS and spam. <strong>C2</strong> (command and control) servers give orders.
• <strong>Logic bomb</strong>: triggers on a condition (date, event), often insider-planted.
• <strong>Backdoor</strong>: hidden access.
• <strong>Rootkit</strong>: hides deep in the OS (or firmware/bootloader). Hard to detect and remove.
• <strong>Fileless malware</strong>: lives in memory and uses legitimate tools (PowerShell, WMI), leaving few files.
• <strong>Wiper</strong>: destroys data.

<strong>Delivery</strong>: phishing attachments, malicious links, drive-by downloads, USB sticks, infected software updates (supply chain), exposed services, malvertising.

<strong>Indicators of compromise (IoCs)</strong>: odd outbound connections, new startup entries, disabled security tools, high CPU, unknown accounts, modified files, DNS to strange domains.

<strong>Defense</strong>
• Patch OS and apps. Least privilege (no daily admin use).
• EDR/antivirus, application allow-listing.
• Email filtering and user training.
• Network segmentation, egress filtering.
• Tested backups (3-2-1), kept offline or immutable.
• Disable macros from the internet.

<strong>Analysis</strong>: sandboxes (run it in a safe box), static vs dynamic analysis, hashes checked against threat feeds.

Never run suspected malware on a real machine. Use isolated VMs with snapshots and no network, if at all.`,
      memory: 'Virus needs a Victim to click. Worm Walks by itself. Trojan arrives as a Present. Ransomware Rents your files back to you.',
      examTip: 'The difference between virus and worm: self-propagation. If the question says "spreads without user interaction", it is a worm.',
      facts: ["Worms self-spread", "Trojans disguise themselves", "Ransomware encrypts and extorts", "Botnets use C2", "Rootkits hide in the OS", "Fileless uses legit tools"]
    },
    {
      id: 'social-engineering', title: 'Social Engineering and Phishing', tags: ['sec'],
      chain: ["Attack the human", "Create urgency or trust", "Phishing, vishing, smishing", "Pretexting and impersonation", "Defend with training and process"],
      blurb: 'Why break a lock when a polite stranger can talk the guard into opening the door? Humans are the easiest vulnerability to find and the hardest to patch.',
      detail: `<strong>Social engineering</strong> manipulates people into giving access or information. It works because it exploits trust, authority, urgency, fear, curiosity and helpfulness.

<strong>Common forms</strong>
• <strong>Phishing</strong>: mass emails pretending to be a bank, delivery firm, or boss, with a link or attachment.
• <strong>Spear phishing</strong>: targeted at a person with personal details.
• <strong>Whaling</strong>: targeting executives.
• <strong>Business email compromise (BEC)</strong>: fake or hijacked executive/vendor email to trigger payments. Among the costliest crimes.
• <strong>Smishing</strong> (SMS) and <strong>vishing</strong> (voice calls).
• <strong>Pretexting</strong>: invented scenario ("I am from IT, I need your password to fix your account").
• <strong>Impersonation</strong>, <strong>tailgating / piggybacking</strong> (following someone through a door), <strong>shoulder surfing</strong>, <strong>dumpster diving</strong>.
• <strong>Baiting</strong>: infected USB sticks left around.
• <strong>Watering hole</strong>: compromise a site the target visits. <strong>Typosquatting</strong>: lookalike domains (examp1e.com).
• <strong>Quishing</strong>: malicious QR codes. <strong>Deepfake voice/video</strong>: AI-cloned voices used for fraud.

<strong>Spotting phishing</strong>
• Urgent or threatening tone. Unexpected requests.
• Mismatched sender domain, odd reply-to.
• Hover over links: does the real URL match?
• Poor grammar (less reliable now with AI-written text).
• Requests for credentials, payments, gift cards.

<strong>Defenses</strong>
• <strong>Training and phishing simulations</strong> (blameless, regular).
• <strong>Email security</strong>: SPF, DKIM, DMARC; filtering; link and attachment sandboxing.
• <strong>MFA</strong> (preferably phishing-resistant: FIDO2 passkeys).
• <strong>Verification procedures</strong> (call back using a known number before any payment or credential change).
• <strong>Clear reporting channel</strong> (a "report phish" button).
• Physical: badges, escorting visitors, mantraps.

If you clicked: report immediately. Fast reporting beats shame.`,
      memory: 'Urgency, Authority, Fear, Greed: the four buttons every scammer pushes. Slow down at any of them.',
      examTip: 'Whaling = executives. Spear = specific individuals. Vishing = voice. Smishing = SMS. Learn the prefixes.',
      facts: ["Phishing, spear, whaling", "Smishing = SMS, vishing = voice", "BEC = fake payment requests", "Tailgating = following in", "Typosquatting = lookalike domains", "MFA and training reduce risk"]
    },
    {
      id: 'attacks-network-app', title: 'Common Network and Application Attacks', tags: ['sec', 'off'],
      chain: ["Denial of service floods", "On-path intercepts", "Injection tricks the app", "Replay reuses captures", "Each has a standard defense"],
      blurb: 'The greatest hits of attacks, with the countermeasure next to each. Learn them as pairs.',
      detail: `<strong>Denial of service</strong>
• <strong>DoS/DDoS</strong>: overwhelm a service. Types: volumetric (bandwidth), protocol (SYN floods), application (HTTP floods). Amplification (DNS, NTP, memcached) multiplies attacker traffic.
• Defense: DDoS protection/CDN, rate limiting, anycast, scalable infrastructure, SYN cookies.

<strong>Interception</strong>
• <strong>On-path (man-in-the-middle)</strong>: attacker sits between two parties. ARP spoofing, rogue APs, DNS spoofing, SSL stripping.
• Defense: TLS with valid certificates, HSTS, DNSSEC, 802.1X, Dynamic ARP Inspection, VPN on untrusted networks.
• <strong>Replay</strong>: capture valid data and send it again. Defense: nonces, timestamps, sequence numbers.
• <strong>Session hijacking</strong>: steal a session token. Defense: secure/HttpOnly cookies, short sessions, TLS.

<strong>Application attacks (concepts)</strong>
• <strong>Injection</strong> (SQL, command, LDAP): untrusted input becomes part of a command. Defense: parameterized queries, input validation, least-privilege accounts.
• <strong>Cross-site scripting (XSS)</strong>: attacker's script runs in a victim's browser. Defense: output encoding, CSP.
• <strong>CSRF</strong>: tricks a logged-in browser into sending a request. Defense: anti-CSRF tokens, SameSite cookies.
• <strong>Buffer overflow</strong>: writing beyond memory limits. Defense: memory-safe languages, bounds checks, ASLR, DEP.
• <strong>Directory traversal</strong>: <code>../</code> to reach files. Defense: sanitize paths.
• <strong>Race conditions</strong> (TOCTOU), <strong>privilege escalation</strong>, <strong>SSRF</strong> (server fetches attacker-chosen URLs).

<strong>Credential attacks</strong>: brute force, dictionary, password spraying (one password across many accounts), credential stuffing (reused leaked passwords), rainbow tables (defeated by salts), pass-the-hash.

<strong>Wireless</strong>: evil twin, deauth, WPS attacks.

<strong>Cryptographic</strong>: downgrade attacks, collisions (MD5), birthday attacks.

<strong>Indicators</strong>: odd traffic spikes, malformed requests in logs, many failed logins, unexpected certificates, ARP table changes.

Study trick: write each attack on one side of a card and its best defense on the other side.`,
      memory: 'Attack-defense pairs: DDoS and CDN, MITM and TLS, SQLi and parameterized queries, XSS and output encoding, CSRF and tokens, stuffing and MFA.',
      examTip: 'Password spraying tries ONE common password across MANY accounts (avoids lockouts). Brute force tries MANY passwords against ONE account.',
      facts: ["DDoS: CDN and rate limits", "On-path: TLS and HSTS", "SQLi: parameterized queries", "XSS: output encoding", "CSRF: tokens and SameSite", "Spraying vs brute force"]
    },
    {
      id: 'vulnerabilities-patching', title: 'Vulnerabilities, CVE, CVSS and Patching', tags: ['sec'],
      chain: ["A flaw exists", "CVE gives it an ID", "CVSS scores severity", "Scan to find it", "Patch by priority"],
      blurb: 'Software has bugs, some bugs are security holes, and the race is between defenders patching and attackers exploiting.',
      detail: `A <strong>vulnerability</strong> is a weakness that can be exploited. Sources: software bugs, misconfigurations, weak defaults, outdated components, design flaws, human error, legacy end-of-life systems.

<strong>CVE</strong> (Common Vulnerabilities and Exposures): unique IDs like CVE-2021-44228 (Log4Shell). <strong>NVD</strong> (National Vulnerability Database) holds details.

<strong>CVSS</strong> (Common Vulnerability Scoring System): 0.0 to 10.0.
• <strong>Low</strong> 0.1 to 3.9. <strong>Medium</strong> 4.0 to 6.9. <strong>High</strong> 7.0 to 8.9. <strong>Critical</strong> 9.0 to 10.0.
• Factors: attack vector (network vs local), complexity, privileges needed, user interaction, impact on C/I/A.
• Score is not the whole story. Also consider: is it <strong>exploited in the wild</strong> (CISA KEV list), is the asset exposed, what data it holds. EPSS estimates exploit likelihood.

<strong>Special terms</strong>
• <strong>Zero-day</strong>: unknown to the vendor, no patch yet.
• <strong>Exploit</strong>: code that uses a vulnerability. <strong>PoC</strong>: proof of concept.
• <strong>False positive</strong>: scanner says vulnerable, it is not. <strong>False negative</strong>: scanner missed a real one (worse).
• <strong>Credentialed scan</strong> (logs in, more accurate) vs non-credentialed.

<strong>Vulnerability management cycle</strong>: discover assets, scan, prioritize, remediate, verify (rescan), report. Repeat continuously.

<strong>Patch management</strong>
• Test in a staging environment, schedule maintenance windows, deploy in rings, keep a rollback plan.
• Emergency patching for actively exploited flaws.
• Cannot patch (legacy, medical, OT)? Use <strong>compensating controls</strong>: segmentation, virtual patching (WAF/IPS), extra monitoring.
• Track <strong>end-of-life</strong> software: unsupported means unpatched forever.

<strong>Tools</strong>: Nessus, OpenVAS, Qualys, Nmap scripts (own networks only), dependency scanners (Dependabot, Trivy).

<strong>Other discovery</strong>: penetration tests, bug bounties, threat intelligence, code review, SAST/DAST.

<strong>Software supply chain</strong>: vulnerable third-party components (Log4j) and SBOMs (software bill of materials) tell you where you are exposed.

Rule: asset inventory comes first. You cannot patch what you do not know you have.`,
      memory: 'CVSS bands: 0 to 3.9 low, 4 to 6.9 medium, 7 to 8.9 high, 9 to 10 critical. Ten points total, four buckets.',
      examTip: 'A false NEGATIVE is the dangerous one: the scanner said you are fine, and you are not. Confirm scan coverage and use credentialed scans.',
      facts: ["CVE = ID, CVSS = score", "Critical: 9.0 to 10.0", "Zero-day: no patch yet", "Credentialed scans are more accurate", "Compensating controls when you cannot patch", "Asset inventory first"]
    },
    {
      id: 'iam-sso-federation', title: 'Identity and Access Management: SSO and Federation', tags: ['sec'],
      chain: ["One identity, many apps", "SSO logs in once", "SAML, OAuth, OIDC", "Kerberos in the domain", "Provision and de-provision"],
      blurb: 'People juggle dozens of accounts. IAM tries to give each person one identity, one login, and the right access, then take it away when they leave.',
      detail: `<strong>IAM</strong> covers creating, managing and removing identities and what they can access.

<strong>Lifecycle</strong>: onboarding (<strong>provisioning</strong>), role changes, <strong>de-provisioning</strong> when someone leaves. Forgotten accounts (orphaned) are attacker gifts. Do regular <strong>access reviews</strong> (recertification).

<strong>Single sign-on (SSO)</strong>: log in once, access many apps. Benefits: fewer passwords, central control, easy MFA. Risk: if the SSO account is compromised, everything is.

<strong>Federation protocols</strong>
• <strong>SAML 2.0</strong>: XML-based, enterprise web SSO. The identity provider (IdP) vouches to the service provider (SP).
• <strong>OAuth 2.0</strong>: <em>authorization</em> framework: lets an app access your data on another service with a limited token, without sharing your password ("Sign in with Google to share contacts").
• <strong>OpenID Connect (OIDC)</strong>: identity layer on top of OAuth 2.0 (adds who you are, via ID tokens).
• <strong>Kerberos</strong>: ticket-based authentication in Windows domains. Needs synced clocks. Key terms: KDC, TGT, service ticket. Attacks: pass-the-ticket, Kerberoasting (offline cracking of service account tickets).
• <strong>LDAP</strong>: directory queries. <strong>Active Directory</strong>: Microsoft directory service.
• <strong>RADIUS / TACACS+</strong>: network device access.

<strong>Privileged access</strong>
• <strong>PAM</strong>: vault admin credentials, check them out for a time, record sessions.
• <strong>Just-in-time (JIT)</strong> access. <strong>Break-glass</strong> emergency accounts, sealed and monitored.
• Separate admin accounts from daily accounts.

<strong>Access models</strong>: RBAC, ABAC, MAC, DAC, <strong>rule-based</strong>, and <strong>least privilege</strong> everywhere.

<strong>Tokens</strong>: JWTs (JSON Web Tokens) carry claims. Protect them, keep them short-lived, validate signatures.

<strong>Service accounts and API keys</strong>: need rotation, scoping, and secret storage (not in code).

<strong>Account types</strong>: user, admin, guest, service, shared (avoid), default (change/disable).

<strong>Attacks</strong>: credential theft, token theft, consent phishing (OAuth), over-permissioned roles.

<strong>Good practice</strong>: MFA everywhere, remove standing privileges, monitor sign-in anomalies (impossible travel), and enforce conditional access (device health, location).`,
      memory: 'OAuth = a valet key (limited access for an app). OIDC = adds "who is this?" to the key. SAML = the old reliable enterprise passport.',
      examTip: 'OAuth is about AUTHORIZATION (what an app may do). OIDC adds AUTHENTICATION (who you are). Questions often hinge on this difference.',
      facts: ["SSO: one login many apps", "SAML: enterprise SSO", "OAuth 2.0: delegated authorization", "OIDC: identity on OAuth", "Kerberos: tickets, needs clock sync", "Review and remove stale accounts"]
    },
    {
      id: 'passwords-mfa', title: 'Passwords, MFA and Passkeys', tags: ['sec', 'crypto'],
      chain: ["Passwords are weak by habit", "Store only salted slow hashes", "MFA adds a second factor", "Phishing-resistant: FIDO2", "Passkeys replace passwords"],
      blurb: 'The most attacked part of every system. Do it right and most break-ins fail before they start.',
      detail: `<strong>Why passwords fail</strong>: reused, short, guessable, phished, leaked. Billions of leaked credentials circulate, powering credential stuffing.

<strong>Modern guidance (NIST SP 800-63B)</strong>
• Favor <strong>length</strong> over complexity. Minimum 8 (many recommend 12 to 15+), allow long passphrases (64+).
• <strong>No forced periodic rotation</strong> without evidence of compromise.
• Check against <strong>breached/common password lists</strong>.
• Allow paste and password managers.
• Rate-limit attempts. Offer MFA.

<strong>Storage</strong>: never store plaintext. Store a <strong>salted, slow hash</strong> (Argon2, bcrypt, scrypt, PBKDF2). Salt = unique random value per user, defeats rainbow tables and shows duplicate passwords.

<strong>MFA types (weakest to strongest)</strong>
• <strong>SMS codes</strong>: better than nothing, vulnerable to SIM swapping and interception.
• <strong>TOTP apps</strong> (Google Authenticator style): 6-digit codes that change every 30 s, computed from a shared secret and the time (HMAC). Phishable in real time.
• <strong>Push approvals</strong>: vulnerable to "MFA fatigue" (spamming prompts). Number matching helps.
• <strong>Hardware keys / FIDO2 / WebAuthn</strong> (YubiKey, platform authenticators): cryptographic challenge tied to the real website domain. <strong>Phishing-resistant.</strong>
• <strong>Biometrics</strong>: convenient, but cannot be changed. Used to unlock a local key.

<strong>Passkeys</strong>: FIDO2 credentials synced across devices. Public/private key pair: the site stores the public key, your device holds the private key and signs a challenge. No shared secret to steal. Growing across Apple, Google and Microsoft.

<strong>Password managers</strong>: generate unique random passwords for every site, one strong master password plus MFA.

<strong>Attacks and defenses</strong>
• Brute force and dictionary: slow hashes, lockouts, rate limits.
• Credential stuffing: unique passwords, breach checks, MFA.
• Phishing: FIDO2, training.
• Shoulder surfing, keyloggers: MFA, endpoint protection.
• Password spraying: monitor many accounts failing once.

<strong>Password entropy</strong>: see the Math course. 4 random words is about 44 bits. A random 12-character password from 94 symbols is about 79 bits.

<strong>Recovery flows</strong> are often weaker than login. Secure them (avoid easy security questions).`,
      memory: 'Long beats clever. Unique beats long. MFA beats unique. Phishing-resistant MFA (passkeys) beats MFA.',
      examTip: 'SMS MFA is the weakest MFA, not useless. For the exam, FIDO2/hardware keys and passkeys are the "phishing-resistant" answers.',
      facts: ["Length over complexity", "Salt + slow hash (Argon2, bcrypt)", "TOTP: 30 s codes", "FIDO2 is phishing-resistant", "Passkeys use public-key crypto", "SMS MFA: SIM-swap risk"]
    },
    {
      id: 'secure-network-architecture', title: 'Secure Network Architecture', tags: ['sec', 'arch'],
      chain: ["Segment the network", "DMZ for public servers", "Firewalls filter", "IDS/IPS watch", "VPN protects remote access"],
      blurb: 'How to arrange the pieces so that one broken-into machine does not mean everything falls.',
      detail: `<strong>Segmentation</strong>: split networks into zones (VLANs/subnets) with firewall rules between them. Limits lateral movement.
• Typical zones: user, server, management, guest, IoT, DMZ, OT/industrial.
• <strong>Microsegmentation</strong> down to the workload (zero trust).

<strong>DMZ (screened subnet)</strong>: a buffer zone for public-facing servers (web, mail). Internet reaches the DMZ, the DMZ cannot freely reach the internal network.

<strong>Firewalls</strong>
• <strong>Stateless</strong> packet filters (fast, simple). <strong>Stateful</strong> (track sessions). <strong>NGFW</strong> (app awareness, IPS, URL filtering, TLS inspection). <strong>WAF</strong> (web app attacks like injection and XSS).
• Rules: top-down, first match wins, <strong>implicit deny</strong> at the end ("deny all else"). Allow only what is needed.

<strong>IDS / IPS</strong>: signature-based (known patterns), anomaly-based (deviation from baseline). Tuning reduces false positives.

<strong>Secure access</strong>
• <strong>VPN</strong>: IPsec, TLS/SSL, WireGuard. Full vs split tunnel. <strong>Always-on VPN</strong>.
• <strong>ZTNA</strong>: per-app zero-trust access, no network-wide VPN.
• <strong>Bastion/jump hosts</strong>, <strong>NAC</strong> (network access control, 802.1X, posture checks).
• <strong>Proxy</strong>, <strong>reverse proxy</strong>, <strong>SASE</strong> (cloud-delivered networking and security).

<strong>Other protections</strong>: DNS filtering, email gateways, <strong>honeypots</strong> (decoys to detect attackers), <strong>port security</strong>, <strong>802.1X</strong>, <strong>MAC filtering</strong> (weak), unused port shutdown.

<strong>Fail modes</strong>: fail-open (stays available if the device fails) vs fail-closed (blocks if it fails). Choose by risk: safety systems often fail open (doors unlock in a fire), security gates fail closed.

<strong>Secure protocols</strong>: HTTPS, SSH, SFTP, IPsec, DNSSEC, SNMPv3, LDAPS, SRTP.

<strong>Air gap</strong>: physical isolation. Not bulletproof (USB, Stuxnet).

<strong>Design checklist</strong>: deny by default, separate management plane, log all firewall decisions, avoid any-any rules, review rules regularly (rule bloat), segment before you need to.`,
      memory: 'Castle plan: outer wall (firewall), courtyard (DMZ), inner walls (segments), guards watching (IDS/IPS), and a secret tunnel only for trusted people (VPN).',
      examTip: 'Firewall rule order matters: first match wins, and the last rule should be an implicit "deny all". A permissive rule placed too high can override later denies.',
      facts: ["DMZ for public servers", "Implicit deny", "Stateful vs stateless", "WAF protects web apps", "IPS blocks, IDS alerts", "Fail-open vs fail-closed"]
    },
    {
      id: 'endpoint-hardening', title: 'Endpoint Security and Hardening', tags: ['sec'],
      chain: ["Start from a secure baseline", "Remove what you do not need", "Patch and encrypt", "EDR watches behavior", "Manage devices centrally"],
      blurb: 'Laptops, phones and servers are where attacks land. A hardened, monitored endpoint makes the attacker\'s day much worse.',
      detail: `<strong>Hardening</strong> = reduce the attack surface:
• Use a <strong>secure baseline/gold image</strong> (CIS Benchmarks, DISA STIGs).
• <strong>Remove or disable</strong> unneeded software, services, accounts, ports.
• <strong>Change default passwords</strong> and settings.
• <strong>Patch</strong> OS and applications on a schedule.
• <strong>Least privilege</strong>: standard user for daily work, no local admin.
• <strong>Host firewall</strong>, antimalware/EDR.
• <strong>Application allow-listing</strong> (only approved programs run).
• <strong>Disable macros and removable media</strong> where possible.

<strong>Encryption</strong>: full-disk encryption (BitLocker, FileVault, LUKS) protects lost or stolen devices. <strong>TPM</strong> (trusted platform module) stores keys. <strong>Secure Boot</strong> (UEFI) checks the bootloader is signed. <strong>Measured boot</strong>, <strong>HSM</strong> for server keys.

<strong>EDR / XDR</strong>: endpoint detection and response watches behavior (process trees, odd PowerShell), records telemetry, allows remote isolation and rollback. Goes beyond signature antivirus. <strong>Host-based IPS</strong>, <strong>file integrity monitoring (FIM)</strong>.

<strong>Mobile</strong>: <strong>MDM/UEM</strong> (enforce PIN, encryption, remote wipe, app control), <strong>BYOD vs COPE vs CYOD</strong>, containerization (work/personal split), geofencing. Risks: jailbreaking/rooting, sideloading, malicious apps, public Wi-Fi.

<strong>IoT/embedded/OT</strong>: often cannot be patched, weak defaults, long lifetimes. Isolate on their own VLAN, change credentials, restrict outbound traffic, monitor. (Link: the Circuit and Neuro course devices need update paths and secure defaults.)

<strong>Servers</strong>: minimal installs, SSH keys, no direct root login, logging to a central server.

<strong>Configuration management</strong>: configuration as code, drift detection, change control.

<strong>Decommissioning</strong>: wipe or destroy drives (NIST 800-88: clear, purge, destroy). <strong>Cryptographic erase</strong> for encrypted drives.

<strong>Baselines and metrics</strong>: percent of devices patched, encrypted, with EDR active. If you cannot measure it, you cannot trust it.`,
      memory: 'Harden = shrink and lock. Fewer doors (services), stronger locks (patches, encryption), a guard dog (EDR), and a map of everything (inventory).',
      examTip: 'A stolen laptop is not a breach if its disk is encrypted. That is why full-disk encryption shows up as the answer to "lost device" scenarios.',
      facts: ["CIS Benchmarks for baselines", "Full-disk encryption", "TPM and Secure Boot", "EDR watches behavior", "MDM for mobile", "NIST 800-88 for media sanitization"]
    },
    {
      id: 'cloud-security-shared', title: 'Cloud Security and Shared Responsibility', tags: ['sec', 'arch'],
      chain: ["Provider secures the cloud", "You secure what is in it", "Misconfigurations cause most breaches", "IAM is the new perimeter", "Log and encrypt everything"],
      blurb: 'Moving to the cloud does not move the blame. The provider locks the building. You still have to lock your office.',
      detail: `<strong>Shared responsibility</strong>:
• Provider: physical data centers, hardware, hypervisor, core services.
• Customer: <strong>data, identities, access configuration, network rules, guest OS and apps</strong> (depending on IaaS/PaaS/SaaS).
• More managed service means more provider responsibility, but data and access are always yours.

<strong>Top real-world causes of cloud incidents</strong>
• <strong>Misconfiguration</strong>: public storage buckets, open security groups, exposed databases, default credentials.
• <strong>Excessive IAM permissions</strong> and leaked access keys (in code repos!).
• Unpatched workloads, weak secrets management, missing logging.

<strong>Controls</strong>
• <strong>IAM</strong>: least privilege roles, MFA on every human, short-lived credentials, no root account use, service accounts scoped.
• <strong>Network</strong>: private subnets, security groups with minimal rules, no 0.0.0.0/0 for admin ports, private endpoints.
• <strong>Data</strong>: encryption at rest (KMS, customer-managed keys) and in transit, backups, versioning.
• <strong>Logging</strong>: CloudTrail/Activity logs, flow logs, centralized SIEM.
• <strong>CSPM</strong> (cloud security posture management) scans for misconfigurations. <strong>CWPP</strong> protects workloads. <strong>CASB</strong> controls SaaS usage and data movement.
• <strong>Secrets management</strong> (Vault, Key Vault, Secrets Manager). Never commit secrets.
• <strong>IaC scanning</strong> (Terraform, CloudFormation) catches issues before deployment.
• <strong>Container security</strong>: scan images, minimal base images, non-root, network policies, runtime protection.

<strong>Data residency and sovereignty</strong>: where data lives legally matters (GDPR).

<strong>Multi-tenancy</strong>: isolation between customers. <strong>Shadow IT</strong>: departments buying cloud services unnoticed.

<strong>Vendor risk</strong>: outages and lock-in. Design for <strong>availability zones</strong>, backups, exit plans.

<strong>Serverless</strong>: no servers to patch, but code, permissions and event inputs are still yours.

<strong>Questions to ask</strong>: Who can reach it? Who can change it? What is logged? Where are the keys? What happens if it is deleted?`,
      memory: 'Provider locks the building, you lock your office, your desk and your safe. Data, identity and config are always on your side.',
      examTip: 'Most cloud breaches are customer misconfigurations, not provider failures. Choose answers about config, IAM and monitoring.',
      facts: ["Data and identity are always yours", "Misconfig is the top cause", "CSPM finds misconfigurations", "CASB governs SaaS", "Keys in code are a disaster", "Use KMS and secrets managers"]
    },
    {
      id: 'data-protection', title: 'Data Protection and Classification', tags: ['sec', 'crypto'],
      chain: ["Know what data you have", "Classify it", "Protect at rest, in transit, in use", "Limit and monitor access", "Retain and dispose properly"],
      blurb: 'Not all data is equal. Protect the crown jewels harder than the lunch menu.',
      detail: `<strong>Data states</strong>
• <strong>At rest</strong> (disks, databases): encrypt (AES-256), access control.
• <strong>In transit</strong> (networks): TLS, VPN, SSH.
• <strong>In use</strong> (memory, being processed): harder. Secure enclaves/confidential computing, memory protections.

<strong>Classification examples</strong>: public, internal/private, confidential, restricted/secret (government: unclassified, confidential, secret, top secret). Data owner, custodian, controller vs processor (GDPR).

<strong>Data types</strong>: <strong>PII</strong> (personal), <strong>PHI</strong> (health), financial/PCI, intellectual property, credentials. Neural/biometric data is highly sensitive (see the Neuro course).

<strong>Techniques</strong>
• <strong>Encryption</strong>, <strong>hashing</strong>.
• <strong>Masking</strong> (hide part: ****1234), <strong>tokenization</strong> (replace with a token, real value in a vault), <strong>anonymization</strong>/<strong>pseudonymization</strong>.
• <strong>DLP</strong> (data loss prevention): detect and block sensitive data leaving (email, USB, cloud uploads).
• <strong>Access controls</strong>, <strong>rights management</strong> (documents carry their own permissions).
• <strong>Geofencing</strong>, <strong>segmentation</strong>.
• <strong>Data minimization</strong>: collect only what you need. The safest data is data you never stored.

<strong>Lifecycle</strong>: create, store, use, share, archive, destroy. <strong>Retention policies</strong> and <strong>legal hold</strong>. <strong>Secure disposal</strong>: shredding, degaussing, cryptographic erase (NIST 800-88).

<strong>Regulation</strong>: <strong>GDPR</strong> (EU: consent, rights to access/erasure, breach notification within 72 hours, fines up to 4% of global turnover or 20 million euros), <strong>HIPAA</strong> (US health), <strong>PCI DSS</strong> (card data), <strong>CCPA/CPRA</strong> (California), SOX (financial reporting), FERPA.

<strong>Data sovereignty</strong>: legal rules based on where data is stored.

<strong>Breach basics</strong>: know what you hold, who can reach it, and how fast you can tell regulators and users.

<strong>Backups hold data too</strong>: encrypt and control them.`,
      memory: 'Three states: at rest (parked), in transit (moving), in use (working). Each needs a different lock.',
      examTip: 'Tokenization replaces data with a meaningless token (original stored elsewhere). Masking just hides part of the value. Encryption is reversible with a key.',
      facts: ["At rest, in transit, in use", "Mask, tokenize, encrypt", "DLP blocks data leaks", "GDPR breach notice: 72 hours", "Classify, then protect", "Minimize what you collect"]
    },
    {
      id: 'resilience-backup', title: 'Resilience, Backups and Disaster Recovery', tags: ['sec'],
      chain: ["Things fail", "Redundancy keeps it running", "Backups bring it back", "RTO and RPO set the targets", "Test the recovery"],
      blurb: 'A backup you never tested is a hope, not a plan.',
      detail: `<strong>Availability tools</strong>
• <strong>Redundancy</strong>: duplicate components (dual power supplies, multiple ISPs).
• <strong>RAID</strong>: RAID 0 (speed, no protection), 1 (mirror), 5 (striping + parity, survives 1 disk), 6 (survives 2), 10 (mirror + stripe). RAID is NOT a backup.
• <strong>Clustering and load balancing</strong>, <strong>failover</strong>, <strong>geographic dispersal</strong>, <strong>UPS and generators</strong>, <strong>high availability</strong>.

<strong>Backups</strong>
• <strong>Full</strong>, <strong>incremental</strong> (changes since last backup of any type, small, slower restore), <strong>differential</strong> (changes since last full, faster restore).
• <strong>3-2-1 rule</strong>: <strong>3</strong> copies, on <strong>2</strong> different media, <strong>1</strong> offsite. Modern add-on: <strong>immutable/offline</strong> copy against ransomware (3-2-1-1-0: plus 1 offline, 0 errors after verification).
• <strong>Snapshots</strong>, replication (sync/async), cloud backups. Encrypt backups.

<strong>Targets</strong>
• <strong>RTO</strong> (recovery time objective): how fast must it be back? (e.g. 4 hours).
• <strong>RPO</strong> (recovery point objective): how much data can we lose? (e.g. 15 minutes of data).
• <strong>MTTR</strong> (mean time to repair), <strong>MTBF</strong> (mean time between failures), <strong>MTD</strong> (max tolerable downtime).
• <strong>BIA</strong> (business impact analysis): which systems matter most and what an outage costs.

<strong>Recovery sites</strong>
• <strong>Hot</strong>: fully equipped, ready in minutes to hours, expensive.
• <strong>Warm</strong>: some equipment, hours to days.
• <strong>Cold</strong>: empty space, days to weeks, cheap.

<strong>Plans</strong>: <strong>BCP</strong> (business continuity), <strong>DRP</strong> (disaster recovery), <strong>IRP</strong> (incident response). Keep paper copies, contact lists, runbooks.

<strong>Testing</strong>: tabletop exercises, walkthroughs, simulations, parallel and full failover tests, restore tests. Verify backups actually restore.

<strong>Ransomware resilience</strong>: offline/immutable backups, segmentation, tested restores, practiced response.

<strong>Single point of failure (SPOF)</strong>: find and remove them.

Numbers: if RPO is 1 hour, back up (or replicate) at least hourly.`,
      memory: 'RTO = how long to get back up (Time). RPO = how much data can you lose (Point in time). 3-2-1: three copies, two media, one offsite.',
      examTip: 'Differential restores need the last full + the latest differential. Incremental restores need the last full + ALL incrementals since. Know the trade-off.',
      facts: ["3-2-1 backups", "RTO: time to restore", "RPO: data loss window", "Hot, warm, cold sites", "RAID is not a backup", "Test your restores"]
    },
    {
      id: 'monitoring-siem', title: 'Security Monitoring, Logs and SIEM', tags: ['sec'],
      chain: ["Collect logs", "Normalize and correlate", "Alert on suspicious patterns", "Triage and investigate", "Automate the boring bits"],
      blurb: 'Logs are the security camera footage of IT. A SIEM is the person who watches thousands of cameras at once.',
      detail: `<strong>Sources</strong>: firewalls, IDS/IPS, servers, endpoints (EDR), authentication (AD, SSO), VPN, DNS, proxies, email gateways, cloud audit logs, applications, databases.

<strong>SIEM</strong> (security information and event management):
• <strong>Collects</strong> logs centrally, <strong>normalizes</strong> formats, <strong>correlates</strong> events (failed logins from one IP then success then data download), <strong>alerts</strong>, <strong>stores</strong> for retention and forensics, <strong>dashboards</strong> and reports.
• Examples: Splunk, Microsoft Sentinel, Elastic, QRadar, Wazuh (open source).

<strong>SOAR</strong>: automates response playbooks (disable account, block IP, open ticket). <strong>UEBA</strong>: user and entity behavior analytics (baseline normal, flag odd). <strong>XDR</strong>: extended detection across endpoint, network, cloud, email.

<strong>Useful logs</strong>: Windows Security events (4624 successful logon, 4625 failed logon, 4672 special privileges), Linux auth.log, firewall deny logs, DNS queries, web server access logs.

<strong>Detection ideas</strong>
• Many failed logins then one success.
• Logins from impossible locations (travel in 5 minutes).
• New admin accounts, privilege changes.
• Large outbound transfers at night.
• Process oddities (Word starting PowerShell).
• Disabled security tools, cleared logs.
• Unusual DNS or beaconing (regular small connections to one host).

<strong>Good logging practice</strong>
• <strong>Synchronize time</strong> (NTP). Protect logs from tampering (write-once, remote storage).
• Log enough (authentication, admin actions, data access), not everything (cost and noise).
• Define retention (e.g. 90 days hot, 1 year archive, or by regulation).
• Tune rules: too many false positives cause <strong>alert fatigue</strong>.

<strong>Analyst workflow</strong>: alert, triage (true or false positive, severity), investigate (context, related events), contain, document, improve the rule.

<strong>Other tools</strong>: <strong>NetFlow</strong>, packet capture, <strong>threat intel feeds</strong> (IoCs), <strong>vulnerability scanners</strong>, <strong>honeypots</strong>, <strong>file integrity monitoring</strong>.

<strong>Metrics</strong>: MTTD (mean time to detect), MTTR (to respond). Fewer minutes between breach and detection means less damage.

Tie to the Math course: base rates matter. If attacks are rare, even a 1% false positive rate buries the real ones, so tune carefully.`,
      memory: 'Collect, correlate, alert, act. A SIEM is a smart inbox for logs, and SOAR is the assistant that answers the routine ones.',
      examTip: 'Time synchronization is essential for correlating logs. If clocks disagree, an attack timeline turns into nonsense.',
      facts: ["SIEM collects and correlates", "SOAR automates playbooks", "UEBA baselines behavior", "4624 success, 4625 failed (Windows)", "Sync time with NTP", "Alert fatigue is real"]
    },
    {
      id: 'incident-response', title: 'Incident Response and Digital Forensics', tags: ['sec'],
      chain: ["Prepare", "Identify", "Contain", "Eradicate and recover", "Lessons learned"],
      blurb: 'When something bad happens, the team with a practiced plan stays calm. The team without one improvises.',
      detail: `<strong>NIST incident response phases</strong> (commonly taught as PICERL):
1. <strong>Preparation</strong>: plan, team, tools, contacts, training, backups, playbooks.
2. <strong>Identification (detection and analysis)</strong>: is it a real incident? Scope, severity, affected systems.
3. <strong>Containment</strong>: short-term (isolate the host, disable account, block IP) and long-term (patch, segment). Preserve evidence.
4. <strong>Eradication</strong>: remove malware, close the hole, reset credentials.
5. <strong>Recovery</strong>: restore from clean backups, monitor closely.
6. <strong>Lessons learned</strong>: blameless review, update plan and controls.

<strong>Team roles</strong>: incident commander, analysts, communications, legal, HR, management, public relations. Define who can make decisions (like pulling a plug).

<strong>Communication</strong>: need-to-know, out-of-band channels (the attacker may read your email), legal and regulatory notifications (GDPR 72 hours), customers.

<strong>Evidence handling (forensics)</strong>
• <strong>Chain of custody</strong>: documented trail of who handled evidence and when.
• <strong>Order of volatility</strong> (collect most fleeting first): CPU registers/cache, RAM, network state, running processes, disk, remote logs, backups, archives.
• <strong>Disk images</strong>: bit-for-bit copy, work on the copy. <strong>Hash</strong> (SHA-256) to prove it was not altered.
• <strong>Write blockers</strong> prevent modification.
• <strong>Legal hold</strong> and <strong>e-discovery</strong>.
• <strong>Timelines</strong> from logs and file metadata.

<strong>Common mistakes</strong>: rebooting (loses memory evidence), wiping too soon, no logs, no backups, unclear authority, telling the attacker you know, forgetting persistence.

<strong>Playbooks</strong> for common incidents: phishing, ransomware, lost device, DDoS, insider, data leak. <strong>Tabletop exercises</strong> practice these without touching production.

<strong>Metrics</strong>: time to detect, contain, recover; number of incidents by type.

<strong>Threat hunting</strong>: proactively search for hidden attackers, using hypotheses and ATT&CK.

If you ever suspect a breach at home or work: disconnect from the network (do not power off if you want memory evidence), tell the right people, and do not try to be a hero.`,
      memory: 'PICERL: Prepare, Identify, Contain, Eradicate, Recover, Lessons learned. Evidence order: most volatile first, memory before disk.',
      examTip: 'Containment before eradication. Stop the bleeding first, then remove the cause. And preserve evidence before wiping anything.',
      facts: ["PICERL phases", "Chain of custody", "Order of volatility: RAM before disk", "Hash images", "Tabletop exercises", "GDPR: notify in 72 hours"]
    },
    {
      id: 'grc-compliance', title: 'Governance, Risk and Compliance', tags: ['sec', 'arch'],
      chain: ["Policies set direction", "Standards and procedures detail it", "Risk assessments prioritize", "Compliance proves it", "Audits check it"],
      blurb: 'The paperwork that decides how a security program is run. Boring until the day an auditor, regulator or lawyer arrives.',
      detail: `<strong>Governance documents</strong> (broad to specific):
• <strong>Policy</strong>: management's rule ("all laptops must be encrypted").
• <strong>Standard</strong>: specific required settings (AES-256, 14+ character passwords).
• <strong>Guideline</strong>: recommendation.
• <strong>Procedure</strong>: step by step how-to.
Common policies: acceptable use (AUP), password, data classification, incident response, BYOD, remote access, change management, vendor management.

<strong>Roles</strong>: board/executives, <strong>CISO</strong>, data owner, data custodian, data controller/processor (GDPR), DPO (data protection officer).

<strong>Risk management</strong>: identify, assess (qualitative/quantitative), treat (mitigate, transfer, avoid, accept), monitor. <strong>Risk register</strong> tracks risks, owners and status. <strong>Risk appetite/tolerance</strong>. <strong>Third-party risk</strong>: vendors, supply chain (questionnaires, SOC 2 reports, contract clauses, right to audit).

<strong>Compliance and frameworks</strong>
• <strong>Legal/regulatory</strong>: GDPR, HIPAA, SOX, GLBA, PCI DSS (industry), CCPA/CPRA, NIS2 (EU), national laws.
• <strong>Frameworks</strong>: <strong>NIST CSF 2.0</strong> (Govern, Identify, Protect, Detect, Respond, Recover), <strong>NIST SP 800-53</strong>, <strong>ISO/IEC 27001</strong>, <strong>CIS Controls</strong>, <strong>SOC 2</strong>, COBIT.
• <strong>Penalties</strong>: fines, loss of license, reputation.

<strong>Audits and assessments</strong>: internal vs external, <strong>attestation</strong>, <strong>penetration tests</strong>, <strong>vulnerability assessments</strong>, <strong>gap analysis</strong>, continuous monitoring. Evidence matters: screenshots, logs, tickets.

<strong>Change management</strong>: request, approval, testing, rollback plan, documentation. Many outages and breaches follow unmanaged change.

<strong>Business continuity</strong> and <strong>security awareness training</strong> are part of the program.

<strong>Key idea</strong>: compliance is not the same as security. You can pass an audit and still be breached. Use compliance as a floor, not a ceiling.

<strong>Privacy</strong>: privacy impact assessments (DPIA), data subject rights (access, rectify, erase), consent, lawful basis.

<strong>Ethics and acceptable behavior</strong>: conflicts of interest, whistleblowing, due care and due diligence.`,
      memory: 'Policy says WHAT and WHY. Standard says exactly HOW MUCH. Procedure says the step-by-step. Guideline is the "nice to follow" advice.',
      examTip: 'Compliance does not equal security. If asked what a framework is for, think "common language and checklist", not "guarantee".',
      facts: ["Policy, standard, procedure, guideline", "NIST CSF 2.0 has 6 functions", "ISO 27001: ISMS", "SOC 2 for service providers", "Third-party risk matters", "Compliance is a floor"]
    },
    {
      id: 'physical-awareness', title: 'Physical Security and Security Awareness', tags: ['sec'],
      chain: ["Control who enters", "Layered physical barriers", "Detect and record", "Train every person", "Culture beats tools"],
      blurb: 'If someone can walk in and plug into your network, your firewall is decorative. And the weakest part of any wall is a friendly employee holding the door.',
      detail: `<strong>Physical controls</strong>
• <strong>Barriers</strong>: fences, gates, <strong>bollards</strong> (stop vehicles), walls.
• <strong>Access</strong>: badges/RFID, PIN pads, biometrics, <strong>mantraps/access vestibules</strong> (two doors, one at a time, stops tailgating), turnstiles, locks (deadbolts, smart locks, cable locks for laptops), key control.
• <strong>Detection</strong>: <strong>CCTV</strong> (record and deter), motion and door sensors, alarms, security guards, visitor logs.
• <strong>Environment</strong>: <strong>fire suppression</strong> (clean agent systems in server rooms, not water), HVAC, temperature and humidity, <strong>UPS</strong> and generators, flood protection, <strong>raised floors</strong>.
• <strong>Lighting</strong> and landscaping.
• <strong>Faraday cages</strong> block radio signals.
• <strong>Secure areas</strong>: data centers, wiring closets locked with access logs. <strong>Clean desk policy</strong>, <strong>screen locks</strong>, <strong>privacy screens</strong>, shredders.
• <strong>Equipment disposal</strong>: wipe, degauss or shred.

<strong>Physical threats</strong>: theft, tailgating, shoulder surfing, rogue devices (a hidden Wi-Fi pineapple, USB drops, keyloggers, a malicious device plugged into a spare network port), dumpster diving, lock picking, cloning badges, insider access.

<strong>Security awareness</strong>
• <strong>Onboarding and regular training</strong>: phishing, passwords, reporting, safe browsing, data handling, remote work.
• <strong>Phishing simulations</strong> with supportive follow-up (not punishment).
• <strong>Role-based training</strong> (developers: secure coding, executives: BEC, admins: privileged access).
• <strong>Insider threat programs</strong>: separation of duties, monitoring, offboarding, anonymous reporting.
• <strong>Culture</strong>: make reporting easy and safe. Celebrate catches.

<strong>Measuring</strong>: simulation click rate and report rate, incidents, time to report.

<strong>Exam strategy for Security+ (SY0-701)</strong>
• About 90 questions, 90 minutes, includes performance-based questions (PBQs): do them last if short on time.
• Passing score 750 on a 100 to 900 scale (check CompTIA for current details).
• Domains: General Security Concepts (12%), Threats, Vulnerabilities and Mitigations (22%), Security Architecture (18%), Security Operations (28%), Program Management and Oversight (20%).
• Read the whole question: look for words like FIRST, BEST, MOST, LEAST. Eliminate two options, then choose.
• Learn the acronyms.`,
      memory: 'Layers for buildings too: fence, gate, guard, door, lock, camera. A mantrap is a one-person-at-a-time airlock.',
      examTip: 'For PBQs, skip and return. Do all multiple choice first so you bank points, then spend remaining time on the simulations.',
      facts: ["Mantrap stops tailgating", "Bollards stop vehicles", "Clean agent fire suppression in server rooms", "Phishing sims with supportive training", "SY0-701: 90 questions, 90 minutes", "Passing score 750 (verify current)"]
    }
  ]
},
{
  id: 'offensive', icon: '🕵️', title: 'Offensive Security (Concepts for Defenders)',
  subtitle: 'How attackers think, so you can build and test defenses. Concepts and defense only. Authorized, lab use only.',
  concepts: [
    {
      id: 'pentest-overview', title: 'What a Penetration Test Is', tags: ['off'],
      chain: ["Authorized simulated attack", "Scope and rules first", "Phases: recon to report", "Black, gray, white box", "Goal: find and fix, not break"],
      blurb: 'A pentest is a fire drill run by a friendly arsonist with a signed permission slip. The product is a report that makes the building safer.',
      detail: `A <strong>penetration test</strong> is an authorized, scoped attempt to find and demonstrate security weaknesses, so the owner can fix them.

<strong>Not the same as</strong>:
• <strong>Vulnerability assessment</strong>: automated scan and list, no exploitation. Broad.
• <strong>Pentest</strong>: humans chain weaknesses together to show real impact. Deep.
• <strong>Red team</strong>: goal-based, stealthy simulation of a real adversary, tests detection and response too. Long and realistic.
• <strong>Purple team</strong>: red and blue collaborate and learn live.
• <strong>Bug bounty</strong>: crowd testing under public rules.

<strong>Knowledge levels</strong>:
• <strong>Black box</strong> (unknown): tester knows nothing. Realistic outsider view.
• <strong>Gray box</strong>: partial info (a normal user account). Efficient.
• <strong>White box</strong>: full info, source code, architecture. Deepest coverage.

<strong>Typical phases</strong> (PTES / NIST SP 800-115 style):
1. <strong>Pre-engagement</strong>: scope, rules of engagement, contacts, legal contracts, authorization, testing windows, emergency stop.
2. <strong>Reconnaissance</strong> (information gathering).
3. <strong>Scanning and enumeration</strong>.
4. <strong>Vulnerability analysis</strong>.
5. <strong>Exploitation</strong> (carefully, to prove impact).
6. <strong>Post-exploitation</strong> (how far could they get?).
7. <strong>Reporting</strong>, debrief, retest.

<strong>Test targets</strong>: external network, internal network, web apps, APIs, mobile, wireless, cloud, social engineering, physical, IoT/embedded.

<strong>Key rules</strong>
• Stay in scope. Stop and tell the client if you find something critical or out of scope.
• Avoid damaging production (no destructive tests unless agreed).
• Protect any data you touch. Do not keep real customer data.
• Keep detailed notes with timestamps.

<strong>Defender perspective</strong>: pentest results are most valuable when remediation is prioritized and retested. Use it to validate monitoring too: did the SOC notice?

<strong>Certifications</strong> (for the career path): CompTIA PenTest+, eJPT, PNPT, OSCP, GPEN, CEH. Choose by hands-on weight and budget.

Reminder: everything in this section is for understanding and defense. Practice only in your own lab or on platforms made for it.`,
      memory: 'Scan finds doors. Pentest tries the handles and shows what is behind. Red team pretends to be a burglar for weeks and sees if you notice.',
      examTip: 'Authorization and scope come before ANYTHING technical. The first deliverable of a pentest is a signed agreement, not a scan.',
      facts: ["Black, gray, white box", "Pre-engagement: scope and RoE", "Pentest vs vuln scan vs red team", "PTES phases", "Report and retest", "Authorization first"]
    },
    {
      id: 'recon-osint', title: 'Reconnaissance and OSINT', tags: ['off'],
      chain: ["Learn about the target first", "Passive: no touching", "Active: probing", "Public data leaks a lot", "Defenders shrink the footprint"],
      blurb: 'Before attackers touch a system, they read about it. Your own public footprint is probably bigger than you think.',
      detail: `<strong>Reconnaissance</strong> = gathering information about a target.
• <strong>Passive</strong>: use public sources only, never contacting the target systems. Hard to detect.
• <strong>Active</strong>: interact with the target (probing, scanning). Can be logged. Needs authorization.

<strong>OSINT</strong> (open-source intelligence): what is freely available.
• <strong>Company</strong>: website, press releases, job postings (they reveal technology stacks), LinkedIn (org charts, names), conference talks, GitHub repos (leaked keys!), documents' metadata.
• <strong>Domain info</strong>: WHOIS (registration data), DNS records, subdomains, <strong>certificate transparency logs</strong> (list every certificate issued, revealing hostnames), historical data (Wayback Machine).
• <strong>Search engines</strong>: advanced operators ("Google dorking") can find exposed files and panels.
• <strong>Internet-wide search</strong>: Shodan and Censys index exposed devices and services (cameras, databases, industrial controllers).
• <strong>Breach data</strong>: leaked credentials that employees reused.
• <strong>Social media</strong>: oversharing (badges, office layouts, vacations, tech used).

<strong>What attackers do with it</strong>: choose targets, craft believable phishing (names, roles, vendors), guess username formats, find forgotten servers and apps, and plan the next steps.

<strong>Defender view: reduce and watch your footprint</strong>
• Inventory your external assets (attack surface management). Find shadow IT and forgotten test servers.
• Remove sensitive details from public documents (strip metadata).
• Do not put secrets in repos. Scan with secret-scanning tools. Rotate anything that leaked.
• Limit what job posts and social media reveal. Train staff about oversharing.
• Use WHOIS privacy where appropriate.
• Monitor for typosquatted domains and leaked credentials.
• Lock down DNS zone transfers, and review certificates for unknown hosts.
• Use honeytokens (fake credentials/documents) to detect snooping.

<strong>Ethics</strong>: OSINT on private individuals can cross privacy and legal lines (stalking, harassment). Stick to organizations you are authorized to assess, and be careful with personal data.

<strong>Exercise (safe)</strong>: investigate your OWN domain or organization (with permission). List what an outsider could learn in 30 minutes.`,
      memory: 'Passive recon is reading the target\'s public diary. Active recon is knocking on their door to see who answers.',
      examTip: 'Passive means no packets sent to the target. If a technique contacts the target\'s systems, it is active, even if it feels harmless.',
      facts: ["Passive vs active recon", "OSINT: public data", "Certificate transparency lists hostnames", "Shodan indexes exposed devices", "Job posts reveal tech", "Scan repos for secrets"]
    },
    {
      id: 'scanning-enumeration', title: 'Scanning and Enumeration (Concepts)', tags: ['off', 'net'],
      chain: ["Which hosts are alive?", "Which ports are open?", "Which services and versions?", "Which known weaknesses?", "Defenders see it all in logs"],
      blurb: 'Scanning is knocking on every door of a building to see which ones answer. It is noisy, it is logged, and doing it without permission is a bad idea.',
      detail: `<strong>Goal</strong>: map what is reachable: live hosts, open ports, running services and versions, operating systems, and exposed features.

<strong>Layers of the process (conceptual)</strong>
1. <strong>Host discovery</strong>: which addresses respond (ICMP, ARP on the local network, TCP probes).
2. <strong>Port scanning</strong>: which TCP/UDP ports accept connections. <strong>Open</strong> (a service answers), <strong>closed</strong> (host answers but nothing listens), <strong>filtered</strong> (a firewall silently drops, no answer).
3. <strong>Service and version detection</strong>: read banners and responses to identify software (Apache 2.4.x, OpenSSH x.y).
4. <strong>Enumeration</strong>: pull more detail from a service: shares, users, DNS records, directories, API endpoints, SNMP data.
5. <strong>Vulnerability scanning</strong>: compare versions and configs against known flaws (CVE databases).

<strong>Well-known tools (to recognize, use only on your own lab)</strong>: <strong>Nmap</strong> (the standard network mapper), masscan (very fast), Nessus/OpenVAS (vulnerability scanners), Nikto (web server checks), Wireshark (packet analysis).

<strong>Scan types (concepts)</strong>
• <strong>TCP connect</strong>: completes the full handshake (reliable, noisy, logged).
• <strong>SYN ("half-open")</strong> scan: sends SYN, reads the reply, never completes. Faster, less logged by applications.
• <strong>UDP scans</strong>: slow, unreliable (no reply can mean open or filtered).
• Timing options trade speed for stealth.

<strong>What defenders see and do</strong>
• Port scans show as many connection attempts to many ports from one source in a short time. <strong>IDS/IPS and firewalls</strong> flag and block them. Logs and NetFlow reveal them.
• <strong>Reduce exposure</strong>: close unused ports, restrict management services (SSH, RDP, databases) to VPN or allow-lists, hide version banners (limited value), keep software patched.
• <strong>Rate limit and alert</strong> on scan patterns. <strong>Tarpits and honeypots</strong> waste scanner time and give early warning.
• <strong>Scan yourself first</strong>: authorized, regular external and internal scans find what attackers will find.

<strong>Legal note</strong>: scanning systems you do not own or have permission for can break computer-misuse laws and acceptable-use agreements. Use your home lab, virtual networks and intentionally vulnerable practice machines.

<strong>Link to Network+</strong>: ports and protocols, TCP handshakes and the OSI layers explain what scans actually do.

<strong>Safe practice</strong>: set up two VMs on a host-only network (an attacker VM and a deliberately vulnerable target like Metasploitable) and observe the scan from both sides: the scanner output and the target's logs.`,
      memory: 'Open = someone answers, closed = door exists but nobody home, filtered = a guard silently blocks the door. Defender lesson: every knock leaves a footprint in the logs.',
      examTip: 'A "filtered" port means a firewall is dropping packets, so the scanner cannot tell. A "closed" port actively replies "nobody here".',
      facts: ["Open, closed, filtered", "SYN scan is half-open", "Nmap maps networks", "Scans show up in IDS logs", "Close unused ports", "Scan only what you own"]
    },
    {
      id: 'owasp-top10', title: 'OWASP Top 10 (Web Application Risks)', tags: ['off', 'sec'],
      chain: ["Web apps are everywhere", "OWASP ranks the biggest risks", "Broken access control leads", "Injection and misconfig follow", "Learn each with its fix"],
      blurb: 'The most useful list in application security. If you understand these ten, you understand most real web breaches.',
      detail: `The <strong>OWASP Top 10 (2021 edition)</strong> lists common serious web application risks:

1. <strong>A01 Broken Access Control</strong>: users can do or see what they should not (changing an ID in a URL to see another person's data). Fix: enforce authorization on the server for every request, deny by default.
2. <strong>A02 Cryptographic Failures</strong>: weak or missing encryption, leaked sensitive data. Fix: TLS everywhere, strong algorithms, proper key management, no sensitive data stored unnecessarily.
3. <strong>A03 Injection</strong> (SQL, OS command, XSS is included here): untrusted input interpreted as code. Fix: parameterized queries, input validation, output encoding.
4. <strong>A04 Insecure Design</strong>: flaws in the design itself. Fix: threat modeling, secure design patterns.
5. <strong>A05 Security Misconfiguration</strong>: defaults, open cloud storage, verbose errors. Fix: hardened baselines, automated config checks.
6. <strong>A06 Vulnerable and Outdated Components</strong>: old libraries. Fix: inventory, SCA tools, patching.
7. <strong>A07 Identification and Authentication Failures</strong>: weak passwords, no MFA, bad session handling. Fix: MFA, secure sessions, rate limits.
8. <strong>A08 Software and Data Integrity Failures</strong>: unsigned updates, insecure CI/CD, untrusted deserialization. Fix: signing, verified pipelines.
9. <strong>A09 Security Logging and Monitoring Failures</strong>: attacks go unnoticed. Fix: log security events, alert, practice response.
10. <strong>A10 Server-Side Request Forgery (SSRF)</strong>: the server is tricked into fetching attacker-chosen URLs (e.g. internal cloud metadata). Fix: allow-lists, network egress controls.

Also useful: <strong>OWASP ASVS</strong> (verification standard), <strong>OWASP Cheat Sheet Series</strong>, <strong>OWASP API Security Top 10</strong>, and the <strong>OWASP Top 10 for LLM Applications</strong> (see AI Engineering).

<strong>Mindset</strong>: never trust client input. Validate on the server. Apply least privilege to database and service accounts. Log and monitor.

<strong>Practice (legal)</strong>: PortSwigger Web Security Academy (free labs), OWASP Juice Shop, DVWA, WebGoat. These are deliberately vulnerable apps for learning.

Lists are updated over time. Check the current edition at owasp.org.`,
      memory: 'Top three to remember: access control (who can see what), crypto (secrets), injection (input becomes code).',
      examTip: 'Broken Access Control moved to #1 in 2021. The classic example: change /account/123 to /account/124 and see someone else\'s data.',
      facts: ["A01 Broken Access Control", "A03 Injection", "A05 Misconfiguration", "A06 Outdated components", "A10 SSRF", "Practice on Juice Shop and DVWA"]
    },
    {
      id: 'injection-defense', title: 'Injection (SQLi) and How to Stop It', tags: ['off', 'sec'],
      chain: ["App builds a command from input", "Input includes command syntax", "Data becomes code", "Parameterized queries separate them", "Least privilege limits damage"],
      blurb: 'The oldest trick in the book still works because developers keep gluing strings together. The cure has been known for 20 years.',
      detail: `<strong>The root cause</strong>: the program mixes <strong>code</strong> and <strong>data</strong> in one string. If an attacker can put code-like characters in the data, the interpreter treats them as instructions.

<strong>Concept (vulnerable pattern)</strong>, in pseudocode:
<code>query = "SELECT * FROM users WHERE name = '" + userInput + "'"</code>
If userInput contains a quote and extra SQL, it changes the meaning of the query. A classic classroom demonstration uses input that makes a condition always true, bypassing a login check. We explain the principle, not a recipe against real systems.

<strong>Impact</strong>: reading or changing data, bypassing authentication, in worst cases running commands on the server. Historically behind many large breaches.

<strong>The fix (parameterized queries / prepared statements)</strong>:
<code>query = "SELECT * FROM users WHERE name = ?"; run(query, [userInput])</code>
The database receives the query structure and the data separately, so input can never become code.

<strong>Defense in depth for injection</strong>
1. <strong>Parameterized queries / ORM</strong> with bound parameters (primary defense).
2. <strong>Input validation</strong> with allow-lists (type, length, format). Helpful, not sufficient alone.
3. <strong>Least-privilege database accounts</strong> (the web app should not be able to drop tables or read other schemas).
4. <strong>Stored procedures</strong> (when parameterized).
5. <strong>WAF</strong> as a safety net.
6. <strong>Error handling</strong>: do not show database errors to users.
7. <strong>Escaping</strong> only as a last resort.
8. <strong>Code review and SAST/DAST</strong> to find it early.

<strong>Related injections</strong>: OS command injection (use safe APIs, avoid shells), LDAP, NoSQL, template injection, header injection, XPath. Same principle: never build interpreter commands from raw input.

<strong>Detection</strong>: weird characters in logs (quotes, comment markers, UNION), database error spikes, unusual queries from the app account, WAF alerts.

<strong>Test legally</strong>: DVWA, Juice Shop, WebGoat, PortSwigger labs.

<strong>Mental model</strong>: treat all input like a letter from a stranger. You can read it as text, but you never follow its instructions as if they were yours.`,
      memory: 'Do not glue strings. Use placeholders (?). The database then knows which part is the sentence and which part is the name.',
      examTip: 'Parameterized queries are THE answer for SQL injection. Input validation is good, but is not the primary control.',
      facts: ["Code and data mixed in one string", "Prepared statements fix it", "Least-privilege DB accounts", "Do not show DB errors", "Same idea for command injection", "WAF is a safety net, not the fix"]
    },
    {
      id: 'xss-csrf-defense', title: 'XSS, CSRF and Browser Defenses', tags: ['off', 'sec'],
      chain: ["XSS runs attacker script in your browser", "Output encoding stops it", "CSP limits what scripts may run", "CSRF abuses your logged-in session", "Tokens and SameSite stop it"],
      blurb: 'Two attacks that aim at the browser, not the server. Both have clear, effective defenses that every web developer should know.',
      detail: `<strong>Cross-Site Scripting (XSS)</strong>: an app includes untrusted input in a page without proper handling, so the browser runs attacker-supplied script in the site's context.
• <strong>Stored</strong>: saved on the server (comments, profiles) and served to others.
• <strong>Reflected</strong>: echoed from a request (search box) via a crafted link.
• <strong>DOM-based</strong>: client-side code writes unsafe data to the page.
• <strong>Impact</strong>: steal session data, perform actions as the user, rewrite the page, phishing inside a trusted site.

<strong>XSS defenses</strong>
1. <strong>Context-aware output encoding</strong> (HTML, attribute, JavaScript, URL contexts). Modern frameworks (React, Angular, Vue) do much of this by default. Avoid features that bypass it (raw HTML insertion).
2. <strong>Sanitize</strong> rich text with a well-maintained library (an allow-list).
3. <strong>Content Security Policy (CSP)</strong>: tells the browser which sources of scripts are allowed, blocking inline and unknown scripts.
4. <strong>HttpOnly cookies</strong>: scripts cannot read session cookies. <strong>Secure</strong> flag: HTTPS only.
5. Input validation, and avoid <code>innerHTML</code>/<code>eval</code> style APIs.

<strong>Cross-Site Request Forgery (CSRF)</strong>: the browser automatically sends cookies, so a malicious page can make your logged-in browser submit a request (change email, transfer money) to a site you are logged in to.

<strong>CSRF defenses</strong>
1. <strong>Anti-CSRF tokens</strong> (unpredictable value tied to the session, checked on state-changing requests).
2. <strong>SameSite cookies</strong> (Lax or Strict) limit cross-site sending. Modern browsers default to Lax.
3. Require re-authentication for sensitive actions.
4. Check <code>Origin</code>/<code>Referer</code> headers. Use custom headers for APIs.

<strong>Other browser-side protections</strong>
• <strong>HSTS</strong> (always HTTPS), <strong>CORS</strong> (configure carefully, avoid wildcards with credentials), <strong>X-Content-Type-Options</strong>, frame protections (<code>frame-ancestors</code> against clickjacking), <strong>Subresource Integrity</strong> for third-party scripts.

<strong>Detection</strong>: CSP violation reports, WAF alerts, strange script tags in stored content.

<strong>Test legally</strong>: PortSwigger Academy labs and Juice Shop have XSS and CSRF exercises.

<strong>Mental model</strong>: XSS means the attacker runs code in YOUR page. CSRF means the attacker uses YOUR browser to send requests, without running code in the site.`,
      memory: 'XSS = the site is tricked into serving the attacker\'s script. CSRF = the browser is tricked into sending the attacker\'s request. Encode output, add tokens.',
      examTip: 'HttpOnly stops scripts from reading a cookie (limits XSS damage). SameSite and CSRF tokens stop cross-site requests. Different problems, different flags.',
      facts: ["Stored, reflected, DOM XSS", "Output encoding is the main fix", "CSP restricts scripts", "HttpOnly and Secure cookies", "CSRF tokens and SameSite", "HSTS forces HTTPS"]
    },
    {
      id: 'auth-attacks-defense', title: 'Authentication Attacks and Defenses', tags: ['off', 'sec'],
      chain: ["Guess, steal or reuse credentials", "Brute force and spraying", "Credential stuffing", "Session and token theft", "MFA, rate limits and monitoring"],
      blurb: 'Why bother with a clever exploit when the password is "Summer2024!"? Most breaches start with a stolen or guessed login.',
      detail: `<strong>Attack patterns (concepts)</strong>
• <strong>Brute force</strong>: try many passwords against one account. Slow if lockouts or slow hashes exist.
• <strong>Dictionary</strong>: common words and patterns first (Password1, seasons+year, names).
• <strong>Password spraying</strong>: one or two common passwords against MANY accounts, avoiding lockouts.
• <strong>Credential stuffing</strong>: test username/password pairs leaked from other breaches. Works because people reuse passwords.
• <strong>Offline cracking</strong>: after stealing a password-hash database, guess billions per second on GPUs against fast hashes (MD5, unsalted SHA-1). Slow salted hashes (Argon2, bcrypt) make this expensive.
• <strong>Phishing and fake login pages</strong>, including real-time proxies that relay MFA codes.
• <strong>MFA fatigue</strong>: spamming push requests until the user taps approve.
• <strong>Session/token theft</strong>: stealing cookies or tokens via malware or XSS (bypasses the password and MFA).
• <strong>Default credentials</strong> on devices (cameras, routers).
• <strong>Pass-the-hash / Kerberoasting</strong>: abusing stored hashes or tickets inside Windows domains.
• <strong>Password reset abuse</strong> and weak recovery questions. <strong>SIM swapping</strong>.

<strong>Defenses that work</strong>
1. <strong>MFA everywhere</strong>, preferably phishing-resistant (FIDO2/passkeys). Number matching for push.
2. <strong>Rate limiting, throttling and lockouts</strong> (careful: lockouts can be abused for denial of service, so prefer progressive delays and CAPTCHA).
3. <strong>Breached-password checks</strong> and ban common passwords.
4. <strong>Slow, salted hashing</strong> for storage.
5. <strong>Unique passwords + password manager</strong>.
6. <strong>Monitor</strong>: failed-login spikes, impossible travel, new devices, many accounts failing once (spraying).
7. <strong>Short-lived, protected session tokens</strong>, device-bound tokens, re-auth for sensitive actions.
8. <strong>Remove default credentials</strong>, disable legacy protocols (NTLM, basic auth).
9. <strong>Conditional access</strong> (device health, location, risk score).
10. <strong>Secure recovery flows</strong>.

<strong>Metrics</strong>: percent of accounts with MFA, number of leaked credentials found, mean time to reset after a breach notice.

<strong>Math tie-in</strong>: entropy and guess rates from the Math course explain why 12+ random characters or passphrases hold up and 8-character human choices do not.

<strong>Test legally</strong>: only your own systems or authorized lab environments. Never run credential attacks against accounts you do not own.`,
      memory: 'Brute force = one door, many keys. Spraying = one key, many doors. Stuffing = a ring of stolen keys tried on many doors.',
      examTip: 'MFA stops most credential attacks, but not all: real-time phishing proxies and stolen session tokens can still get through. FIDO2 and short sessions close more gaps.',
      facts: ["Spraying: one password, many accounts", "Stuffing uses leaked pairs", "Slow hashes resist cracking", "MFA fatigue exploits push prompts", "FIDO2 resists phishing", "Monitor failed-login patterns"]
    },
    {
      id: 'exploitation-memory', title: 'Exploitation Concepts and Memory Safety', tags: ['off', 'sec'],
      chain: ["Vulnerability: a flaw", "Exploit: code that abuses it", "Payload: what runs afterward", "Memory bugs let data become code", "Mitigations raise the cost"],
      blurb: 'What an exploit actually is, why memory bugs are so dangerous, and the defensive layers that make them harder to use.',
      detail: `<strong>Vocabulary</strong>
• <strong>Vulnerability</strong>: the flaw. <strong>Exploit</strong>: the technique or code that takes advantage. <strong>Payload</strong>: what the attacker wants to happen afterwards. <strong>Shellcode</strong>: small code that gives control.
• <strong>Attack surface</strong>: everything reachable by an attacker.
• <strong>Remote vs local</strong> exploits, <strong>RCE</strong> (remote code execution, the scariest class), <strong>privilege escalation</strong>.

<strong>Why memory-safety bugs matter</strong>
Programs in C and C++ manage memory by hand. Mistakes include:
• <strong>Buffer overflow</strong>: writing more data than a buffer holds, overwriting nearby memory (like a return address that decides where the program runs next).
• <strong>Use-after-free</strong>: using memory after it was released.
• <strong>Integer overflow</strong>, <strong>format string bugs</strong>, <strong>out-of-bounds reads</strong> (Heartbleed, 2014, leaked memory from servers because of a missing bounds check).
Studies by large vendors report that around 70% of serious vulnerabilities in their C/C++ codebases are memory safety issues.

<strong>Defensive mitigations</strong>
• <strong>Memory-safe languages</strong> (Rust, Go, Java, C#, Python): remove whole bug classes. The strongest long-term fix.
• <strong>Stack canaries</strong>: a secret value checked before a function returns.
• <strong>DEP / NX</strong>: memory marked non-executable, so injected data cannot just run.
• <strong>ASLR</strong>: randomizes memory layout so addresses are not predictable.
• <strong>CFI</strong> (control-flow integrity), <strong>sandboxing</strong>, <strong>compiler hardening flags</strong>, <strong>fuzzing</strong> (feeding random inputs to find crashes), <strong>static analysis</strong>, <strong>bounds-checked libraries</strong>.
• <strong>Patching</strong>, <strong>EDR exploit protection</strong>, <strong>least privilege</strong> (so a hijacked process can do little).

<strong>Exploit lifecycle in the real world</strong>: bug found, vendor told, patch released, exploit published, mass scanning begins within hours or days. Speed of patching matters.

<strong>Defender's view</strong>
• Track exploited vulnerabilities (CISA KEV list), prioritize patching them.
• Use <strong>virtual patching</strong> (WAF/IPS rules) when patches are not yet possible.
• Monitor for crashes, odd child processes (a web server spawning a shell), and outbound connections from servers.

<strong>Careers</strong>: exploit development and vulnerability research are specialized, rewarding paths, built on solid C, assembly and operating-system knowledge. Start with CTF challenges and safe training platforms.

<strong>Ethics</strong>: write and test exploits only for software you own or in authorized research and CTFs. Coordinate disclosure.`,
      memory: 'A buffer overflow is pouring a liter into a half-liter cup: the extra spills onto whatever is next to it, and if that was the instruction sheet, the program obeys the spill.',
      examTip: 'Mitigations do not remove the bug, they raise the cost of exploiting it. The real fix is the patch (or a memory-safe language).',
      facts: ["Exploit abuses a vulnerability", "Buffer overflow, use-after-free", "ASLR randomizes addresses", "DEP/NX blocks executing data", "Stack canaries detect smashing", "Memory-safe languages remove bug classes"]
    },
    {
      id: 'post-exploitation-defense', title: 'After the Foothold: Privilege Escalation, Lateral Movement and ATT&CK', tags: ['off', 'sec'],
      chain: ["Attacker gets a foothold", "Escalates privileges", "Moves sideways", "Persists and steals", "Defenders detect and contain"],
      blurb: 'Getting in is only the start of an attack. What matters to defenders is what happens next, and where you can catch it.',
      detail: `After initial access, real attackers pursue goals. <strong>MITRE ATT&CK</strong> is the shared catalog of these behaviors. Its main tactics (columns), in rough order:
1. <strong>Reconnaissance</strong>, 2. <strong>Resource development</strong>, 3. <strong>Initial access</strong> (phishing, exposed service, stolen credentials), 4. <strong>Execution</strong>, 5. <strong>Persistence</strong> (survive reboots), 6. <strong>Privilege escalation</strong>, 7. <strong>Defense evasion</strong>, 8. <strong>Credential access</strong>, 9. <strong>Discovery</strong>, 10. <strong>Lateral movement</strong>, 11. <strong>Collection</strong>, 12. <strong>Command and control</strong>, 13. <strong>Exfiltration</strong>, 14. <strong>Impact</strong> (ransomware, wiping).

<strong>Concepts and how defenders counter them</strong>
• <strong>Privilege escalation</strong>: from a normal user to admin/root via misconfigurations, weak permissions, unpatched flaws, stored credentials. <strong>Counter</strong>: least privilege, patching, remove local admin, harden services, privileged access management.
• <strong>Lateral movement</strong>: hopping from machine to machine using stolen credentials/tokens and legitimate protocols (RDP, SMB, WinRM, SSH). <strong>Counter</strong>: network segmentation, unique local admin passwords (LAPS), disable unneeded protocols, MFA for admin access, tiered admin model.
• <strong>Persistence</strong>: scheduled tasks, startup entries, new accounts, backdoors. <strong>Counter</strong>: baseline and monitor autoruns, account creation alerts, EDR.
• <strong>Credential theft</strong>: dumping memory/hashes, keylogging. <strong>Counter</strong>: credential guard, EDR, MFA, short-lived tokens.
• <strong>Defense evasion</strong>: disabling tools, clearing logs, living off the land (using built-in admin tools). <strong>Counter</strong>: tamper protection, remote log shipping, behavior-based detection.
• <strong>Exfiltration</strong>: sending data out over web, DNS, cloud storage. <strong>Counter</strong>: egress filtering, DLP, monitoring volume and destinations.
• <strong>Impact</strong>: encryption and deletion. <strong>Counter</strong>: immutable backups, segmentation, rapid response.

<strong>Detection mindset</strong>
• Attackers must perform many steps. Each leaves a chance to detect. Cover early (phishing), middle (lateral movement) and late (exfiltration).
• Use ATT&CK to map which techniques your logging and tools cover (gaps analysis) and test with <strong>purple team</strong> exercises.
• <strong>Dwell time</strong>: days between compromise and detection. Reduce it.

<strong>The Cyber Kill Chain</strong> (Lockheed Martin) is an older, linear model: reconnaissance, weaponization, delivery, exploitation, installation, C2, actions on objectives. The <strong>Diamond Model</strong> links adversary, capability, infrastructure, victim.

Use this section to ask of every system: "If one machine is compromised, how far could the attacker go, and would we notice?"`,
      memory: 'Foothold, climb, spread, settle in, steal, leave. Each step is a chance for the defender to catch the intruder.',
      examTip: 'ATT&CK is a knowledge base of behaviors, not a to-do list. Use it to map detections and gaps, and to speak a common language with other teams.',
      facts: ["MITRE ATT&CK tactics", "Privilege escalation, lateral movement", "Least privilege and segmentation help", "Living off the land", "Dwell time = time undetected", "Kill chain vs ATT&CK"]
    },
    {
      id: 'social-engineering-tests', title: 'Red Teaming, Physical Tests and Responsible Phishing Simulations', tags: ['off'],
      chain: ["Test people and process too", "Phishing simulations", "Physical access tests", "Ethics and consent", "Teach, never shame"],
      blurb: 'Technology is only part of security. Authorized tests of people and buildings reveal gaps no scanner will find, if done respectfully.',
      detail: `<strong>Why test people and process</strong>: attackers use whichever path is cheapest. Training and policies have to be proven in real conditions.

<strong>Phishing simulations</strong> (authorized, internal)
• Send realistic but safe fake phishing to staff, track clicks and reports.
• <strong>Good practice</strong>: leadership approval, HR/legal alignment, no real credential collection, immediate teachable moment, anonymized or non-punitive reporting, vary difficulty, reward reporting.
• <strong>Bad practice</strong>: shaming individuals, cruel lures (fake bonuses, layoffs, health scares), tricking people into giving real passwords, repeated punishment.
• Metrics that matter: <strong>report rate</strong> (people who flag it) and time-to-report, not just click rate.

<strong>Physical security tests</strong> (with a signed authorization and a contact who can vouch for you)
• Check tailgating, badge cloning risk, unlocked server rooms, unattended devices, reception processes, clean desk, bins, visitor handling.
• Always carry the authorization letter and an emergency contact. Mistakes here can lead to police being called.

<strong>Voice and in-person pretexting tests</strong>: also need explicit approval and rules, and should avoid targeting vulnerable individuals.

<strong>Red team engagements</strong>: long, objective-based exercises that emulate a particular adversary using ATT&CK techniques, with a small "white cell" that knows about it. Tests prevention, detection AND response.

<strong>Purple team</strong>: collaborative. Red runs a technique, blue checks whether it was seen, they tune together.

<strong>Rules of engagement for people-based tests</strong>
• Scope what is off-limits (personal accounts, family, medical or crisis situations).
• Protect any data collected and delete it afterwards.
• Never exploit real emotions or crises.
• Consider employment law and works councils where relevant.
• Plan a safe abort.

<strong>Outcomes to aim for</strong>: better training, clearer reporting, stronger verification procedures (callbacks for payments), fixed doors and badge policies.

<strong>Culture</strong>: the aim is a workplace where "I think I clicked something" is met with thanks. Fast reporting saves companies far more than perfect click rates.

<strong>Defender view</strong>: when attackers use social engineering, the best defenses are process controls (two-person approval for payments, verified callbacks) that do not depend on anyone being perfect.`,
      memory: 'Test the system, not the person. If someone feels humiliated, the exercise failed, whatever the click rate says.',
      examTip: 'The best metric is report rate. A culture where people report quickly turns every employee into a sensor.',
      facts: ["Authorized and approved tests only", "Report rate beats click rate", "Never shame individuals", "Carry authorization for physical tests", "Purple teams collaborate", "Process controls beat vigilance"]
    },
    {
      id: 'reporting-remediation', title: 'Reporting, Severity and Remediation', tags: ['off', 'sec'],
      chain: ["Findings need evidence", "Rate severity", "Explain business impact", "Give clear fixes", "Retest"],
      blurb: 'The report is the product. A brilliant test with a confusing report changes nothing.',
      detail: `<strong>Report structure</strong>
1. <strong>Executive summary</strong>: 1 page, non-technical, overall risk, top issues, business impact, key recommendations.
2. <strong>Scope and methodology</strong>: what was tested, when, how, limitations.
3. <strong>Findings</strong> (one entry each): title, severity, affected assets, description, evidence (screenshots, logs), impact, reproduction steps (enough for the client to verify), <strong>remediation</strong>, references (CVE, CWE, OWASP).
4. <strong>Appendices</strong>: tool output, raw data, methodology details.

<strong>Rating severity</strong>
• <strong>CVSS</strong> (base score and vector) plus context: exposure, data sensitivity, exploitability, compensating controls.
• Simple scale: <strong>Critical, High, Medium, Low, Informational</strong>.
• Combine findings: several Mediums chained can be Critical. Show the <strong>attack path</strong>.
• Be honest: do not inflate severity to look impressive.

<strong>Writing good remediation</strong>
• Specific, actionable, prioritized: "Use parameterized queries in module X" beats "fix SQL injection".
• Short-term fix and long-term fix.
• Effort and owner suggestions.
• Reference vendor docs and standards.

<strong>Communicating</strong>
• Know your audience: executives want risk and cost, engineers want steps.
• Avoid blame. Describe systems, not people.
• Do not include sensitive data (real passwords, personal data) in the report. Redact.
• Deliver securely (encrypted channel).
• Hold a debrief meeting and answer questions.

<strong>After the report</strong>
• <strong>Remediation tracking</strong> in a ticket system, with deadlines by severity (for example: critical in days, high in weeks).
• <strong>Retesting</strong> confirms fixes work.
• <strong>Root cause analysis</strong>: why did this class of bug happen? Training, tooling, design?
• <strong>Metrics</strong>: time to fix, repeat findings, coverage.

<strong>Vulnerability disclosure</strong>: give vendors reasonable time, coordinate with CERTs, publish advisories with CVE IDs after fixes.

<strong>Defender's takeaway</strong>: fix systemic causes. If the same issue shows up in every test, your process is the vulnerability.

<strong>Skills to practice</strong>: writing clearly, using diagrams, quantifying impact ("an attacker could read 2 million customer records").`,
      memory: 'Evidence, impact, fix. Every finding answers three questions: How do you know? Why should I care? What do I do now?',
      examTip: 'A finding without remediation advice is just a complaint. Always pair a problem with a practical next step.',
      facts: ["Executive summary first", "Evidence plus reproduction steps", "CVSS plus business context", "Prioritized remediation", "Retest after fixes", "Redact sensitive data"]
    },
    {
      id: 'labs-learning-path', title: 'Building a Safe Lab and a Learning Path', tags: ['off', 'basics'],
      chain: ["Build an isolated lab", "Use intentionally vulnerable targets", "Learn on legal platforms", "Practice CTFs", "Certify and specialize"],
      blurb: 'The safe way to get good: a home lab, free training platforms and a steady ladder of challenges. No real targets needed.',
      detail: `<strong>Your own lab</strong>
• A decent laptop or desktop (16 GB RAM is comfortable), virtualization (VirtualBox, VMware, Proxmox, or Hyper-V).
• <strong>Isolated virtual network</strong> (host-only or internal) so lab traffic cannot leak to your home or the internet.
• VMs: a Linux workstation (Kali or Parrot or Ubuntu with tools), <strong>intentionally vulnerable machines</strong> (Metasploitable, VulnHub images, DVWA, OWASP Juice Shop), a Windows evaluation VM, a pfSense/OPNsense firewall, a SIEM (Wazuh, Elastic, Security Onion) to see the defender's side.
• Snapshots, so you can reset after experiments.
• Safety: never connect vulnerable VMs to a real network.

<strong>Free and low-cost platforms</strong>
• <strong>TryHackMe</strong>: guided rooms and paths for beginners.
• <strong>Hack The Box</strong> (and Academy): realistic machines, harder.
• <strong>PortSwigger Web Security Academy</strong>: the best free web security training.
• <strong>OverTheWire (Bandit)</strong>: Linux command-line wargames.
• <strong>PicoCTF</strong>, <strong>CTFtime</strong> (find CTF competitions), <strong>CyberDefenders</strong> and <strong>Blue Team Labs</strong> (defense and forensics), <strong>LetsDefend</strong> (SOC practice).
• <strong>Cisco Packet Tracer</strong> and <strong>GNS3</strong> for networking labs.

<strong>Skills ladder</strong>
1. Linux, command line, networking (this course, Network+).
2. Python or Bash scripting.
3. Web basics, HTTP, OWASP Top 10.
4. Security+ concepts. Defensive tools (SIEM, EDR logs).
5. CTFs and boxes. Write-ups for what you learn (teaching cements it).
6. Specialize: pentesting, SOC/blue team, cloud, appsec, DFIR, malware analysis, GRC, security engineering/architecture.

<strong>Certifications (optional, choose by goal)</strong>: Network+, Security+, CySA+, PenTest+, eJPT, PNPT, OSCP, GIAC (GSEC, GCIH), CISSP (experience required), CCSP, cloud vendor security certs. Certifications open doors, hands-on proof walks through them.

<strong>Bug bounties</strong>: legal, but competitive. Start with tutorials and learn the program rules. Do not test outside scope.

<strong>Community and habits</strong>: read breach post-mortems, follow CVE news, join local meetups, document your lab, build a portfolio (blog, GitHub). Take breaks, burnout is real.

<strong>Rule</strong>: if you did not build it or get written permission to test it, do not attack it.`,
      memory: 'Lab, learn, laugh at your mistakes, write it up. Teaching what you learned is the fastest way to remember it.',
      examTip: 'Always snapshot before you experiment, and keep vulnerable VMs on an isolated network. A lab that leaks onto your real network defeats the purpose.',
      facts: ["Isolated virtual network", "TryHackMe and Hack The Box", "PortSwigger Academy for web", "OverTheWire for Linux basics", "Take snapshots", "Write up what you learn"]
    }
  ]
},
{
  id: 'ai-eng', icon: '🤖', title: 'AI Engineering',
  subtitle: 'Building real applications on top of language models: prompts, RAG, agents, evaluation and security.',
  concepts: [
    {
      id: 'ai-landscape', title: 'AI, ML and Deep Learning: The Map', tags: ['ai'],
      chain: ["AI is the big umbrella", "Machine learning learns from data", "Deep learning uses big neural networks", "Generative models create content", "LLMs are one kind"],
      blurb: 'Russian nesting dolls: AI contains machine learning, which contains deep learning, which contains the large language models everyone is talking about.',
      detail: `<strong>Definitions</strong>
• <strong>Artificial intelligence (AI)</strong>: machines doing tasks that normally need human intelligence.
• <strong>Machine learning (ML)</strong>: algorithms that learn patterns from data instead of following hand-written rules.
• <strong>Deep learning (DL)</strong>: ML with many-layered neural networks. Powers modern vision, speech and language.
• <strong>Generative AI</strong>: models that create text, images, audio, code, video.
• <strong>LLM (large language model)</strong>: a generative model trained on huge amounts of text to predict the next token. Examples: Claude, GPT, Gemini, Llama.

<strong>Classical software vs ML</strong>
• Classical: rules + data = answers.
• ML: data + answers = rules (a model).

<strong>Timeline (very short)</strong>: 1950s the term AI, 1990s-2000s statistical ML, 2012 deep learning breakthrough in image recognition, 2017 the Transformer architecture, 2020s large language models and chat assistants.

<strong>AI engineering</strong> is the practice of building products using these models: choosing a model, prompting, retrieval, tools, evaluation, deployment, monitoring and safety. Often you <strong>use</strong> a model through an API rather than train one from scratch.

<strong>Choices</strong>
• <strong>Hosted API</strong> (fast to start, pay per use, data goes to a provider).
• <strong>Open-weight model, self-hosted</strong> (control and privacy, needs GPUs and operations).
• <strong>Small specialized models</strong> (cheap and fast for narrow tasks).
• <strong>Classical ML</strong> (often better, cheaper and more explainable for tabular data).

<strong>What AI is good at</strong>: language tasks, summarizing, classification, extraction, code assistance, pattern recognition, search, translation.
<strong>What it is poor at</strong>: guaranteed correctness, exact arithmetic without tools, up-to-date facts without retrieval, explaining its own reasoning reliably.

<strong>Rule of thumb</strong>: use the simplest tool that works. A regular expression or a rule beats an LLM when the task is simple and fixed.

Links in this suite: ML section next, BCI classifiers in the Neuro course, linear algebra in the Math course.`,
      memory: 'AI is the goal, ML is the method, deep learning is the heavy machinery, LLMs are one famous machine.',
      examTip: 'Before reaching for an LLM, ask whether a rule, a search or a small classic model would do. LLMs are powerful and also slow, costly and unpredictable.',
      facts: ["AI contains ML contains DL", "LLM = predicts the next token", "2017: Transformer paper", "API vs self-hosted models", "Classical ML still wins on tables", "Use the simplest tool that works"]
    },
    {
      id: 'llm-internals', title: 'How LLMs Work (Tokens, Attention, Context)', tags: ['ai'],
      chain: ["Text becomes tokens", "Tokens become vectors", "Attention mixes context", "Predict the next token", "Repeat to generate"],
      blurb: 'An LLM is an extremely well-trained autocomplete. Understanding tokens, context and sampling explains most of its quirks.',
      detail: `<strong>Tokens</strong>: models read pieces of text called tokens (roughly 3 to 4 English characters, about 0.75 words). "Understanding" might be 1 to 2 tokens. Code and non-English text often use more tokens per word. Costs and limits are measured in tokens.

<strong>Pipeline</strong>
1. <strong>Tokenize</strong> the input.
2. <strong>Embed</strong>: each token becomes a vector (a list of numbers, see Math course).
3. <strong>Transformer layers</strong>: repeated blocks with <strong>self-attention</strong> (each token weighs which other tokens matter for it) and feed-forward networks.
4. Output: a <strong>probability distribution over the next token</strong>.
5. <strong>Sample</strong> one token, append it, repeat until done.

<strong>Training</strong>
• <strong>Pre-training</strong>: predict the next token over trillions of tokens. Learns language, facts, patterns.
• <strong>Fine-tuning / instruction tuning</strong>: learn to follow instructions and chat.
• <strong>RLHF / preference training</strong> and related methods: align outputs with human preferences and safety goals.

<strong>Key parameters</strong>
• <strong>Context window</strong>: maximum tokens (input + output) the model can consider at once: from thousands to hundreds of thousands, sometimes over a million. Long contexts cost more and models can miss details buried in the middle.
• <strong>Temperature</strong>: randomness. Low (0 to 0.3) is focused and repeatable, high (0.8+) is more creative. <strong>Top-p / top-k</strong> restrict sampling.
• <strong>Max output tokens</strong>, <strong>stop sequences</strong>.
• <strong>System prompt</strong>: instructions given before the user.

<strong>Model size</strong>: billions of parameters (weights). Bigger often means more capable, slower and costlier.

<strong>Why they are odd</strong>
• <strong>Hallucination</strong>: fluent but wrong or invented statements, because the objective is plausible text, not truth.
• <strong>No memory between calls</strong> unless you resend history or use retrieval.
• <strong>Knowledge cutoff</strong>: no awareness of events after training.
• <strong>Sensitivity to phrasing</strong>.
• <strong>Poor at exact counting and long arithmetic</strong> (tokenization), unless it uses tools.
• <strong>Non-deterministic</strong> by default.

<strong>Multimodal models</strong> also accept images, audio, video.

<strong>Cost estimate</strong>: tokens in + tokens out, times price per million tokens. A 2,000-token prompt with a 500-token answer is 2,500 tokens per call. At 100,000 calls a day that adds up, so cache and trim.

<strong>Math tie</strong>: attention uses dot products between vectors, softmax turns scores into probabilities (Math: dot product, probability).`,
      memory: 'LLM = a gigantic autocomplete with a very good memory of patterns. It does not look facts up, it continues the text in the most plausible way.',
      examTip: 'Hallucinations are not bugs to wish away, they are a property of next-token prediction. Reduce them with retrieval, tools, verification and good prompts.',
      facts: ["About 4 characters per token", "Context window limits input + output", "Low temperature = focused", "Pre-train, then fine-tune", "Attention = which tokens matter", "Models hallucinate"]
    },
    {
      id: 'prompt-engineering', title: 'Prompt Engineering', tags: ['ai'],
      chain: ["Be clear and specific", "Give context and a role", "Show examples", "Ask for a format", "Test and iterate"],
      blurb: 'Talking to a model is like briefing a very fast, very literal intern. The clearer the brief, the better the work.',
      detail: `<strong>Principles</strong>
1. <strong>Be specific</strong>: state the task, audience, length, tone, and what "good" looks like.
2. <strong>Give context</strong>: relevant background, definitions, constraints. The model only knows what is in the prompt (and its training).
3. <strong>Assign a role or perspective</strong> when helpful ("You are a security analyst reviewing logs").
4. <strong>Show examples (few-shot)</strong>: 2 to 5 input/output pairs teach format and style better than long descriptions.
5. <strong>Specify the output format</strong>: bullet list, JSON with named fields, a table. Structured output makes downstream code reliable.
6. <strong>Break complex tasks into steps</strong>, or ask the model to reason step by step before answering (and check the steps).
7. <strong>Say what to do, not only what not to do</strong>.
8. <strong>Delimit inputs</strong> clearly (tags or triple quotes) so instructions and data do not blur.
9. <strong>Allow "I do not know"</strong>: tell it to say so when information is missing, to reduce invented answers.
10. <strong>Iterate with tests</strong>: change one thing, compare outputs on a fixed set of examples.

<strong>Patterns</strong>
• <strong>Zero-shot</strong> (just instructions) vs <strong>few-shot</strong> (examples).
• <strong>Chain of thought</strong>: reasoning before answering. Helps on logic and math, costs tokens.
• <strong>Self-check / critique</strong>: ask the model to verify against criteria.
• <strong>Decomposition / prompt chaining</strong>: output of one step feeds the next.
• <strong>Structured outputs / JSON schema / tool calling</strong>: force machine-readable results.

<strong>Example skeleton</strong>:
Role, task, context, constraints, input (delimited), output format, example.

<strong>Mistakes</strong>
• Vague asks ("make it better").
• Overloaded prompts with conflicting instructions.
• No test set, tuning by feel on one example.
• Hidden assumptions about what the model knows.
• Forgetting that prompts are code: version them, review them, test them.

<strong>Security link</strong>: any text you put in a prompt, including user content and retrieved documents, can contain instructions. Treat it as untrusted (see LLM security).

<strong>Practice</strong>: take a task you do often (summarize an alert, classify a ticket, write a commit message), write a prompt, test on 20 examples, and improve it.`,
      memory: 'Role, Task, Context, Constraints, Format, Examples: RTCCFE. If a prompt misses these, the model fills the gaps with guesses.',
      examTip: 'Few-shot examples often beat long instructions. Show the exact format you want, and the model will copy it.',
      facts: ["Be specific", "Few-shot examples", "Specify output format", "Delimit untrusted input", "Test on a fixed set", "Prompts are code: version them"]
    },
    {
      id: 'rag', title: 'RAG: Retrieval-Augmented Generation', tags: ['ai'],
      chain: ["Model lacks your data", "Search your documents", "Add the best chunks to the prompt", "Model answers from them", "Cite the sources"],
      blurb: 'Instead of hoping the model memorized your company handbook, hand it the relevant pages every time it answers.',
      detail: `<strong>Problem</strong>: LLMs do not know your private data, recent events, or exact documents, and they invent when unsure.

<strong>RAG solution</strong>: at question time, <strong>retrieve</strong> relevant passages from a knowledge base and put them in the prompt, then <strong>generate</strong> an answer <strong>grounded</strong> in them.

<strong>Pipeline</strong>
<strong>Indexing (offline)</strong>
1. <strong>Collect</strong> documents (PDFs, wikis, tickets, code).
2. <strong>Clean and chunk</strong> into passages (for example 200 to 1,000 tokens, with some overlap). Keep structure (titles, sections) and metadata (source, date, permissions).
3. <strong>Embed</strong> each chunk into a vector.
4. <strong>Store</strong> in a vector database (or a search engine with vector support).
<strong>Query (online)</strong>
5. <strong>Embed the question</strong>, find the nearest chunks (and/or keyword search, "hybrid").
6. <strong>Re-rank</strong> candidates with a stronger model.
7. <strong>Build the prompt</strong>: instructions + retrieved chunks + question.
8. <strong>Generate</strong> the answer, with <strong>citations</strong>.

<strong>Why RAG instead of fine-tuning?</strong>
• Updating knowledge = update the index, no retraining.
• Provides sources, easier to audit.
• Access control can be applied per document.
• Fine-tuning is better for style, format or specialized behavior, not for reliable facts.

<strong>Quality levers</strong>
• <strong>Chunking</strong> strategy (too small loses context, too big dilutes).
• <strong>Embedding model</strong> choice, <strong>hybrid search</strong> (BM25 + vectors), <strong>re-ranking</strong>, <strong>query rewriting</strong>, <strong>metadata filters</strong>.
• Prompt instructions: "Answer only from the context. If it is not there, say you do not know."
• <strong>Evaluation</strong>: separate retrieval quality (did the right chunk come back?) from generation quality (did the model use it faithfully?).

<strong>Failure modes</strong>: relevant info never retrieved, retrieved but ignored, conflicting sources, stale documents, answer sounds sure about wrong passages, prompt injection hidden in documents.

<strong>Security</strong>
• Enforce <strong>document-level permissions</strong> at retrieval time (do not let the model see what the user cannot).
• Treat retrieved text as untrusted data.
• Do not index secrets.

<strong>Use cases</strong>: internal helpdesk, customer support, research assistants, security runbook lookup, code search, a study assistant over this very course.`,
      memory: 'RAG = open-book exam. The model does not memorize, it looks up the right pages first and then answers.',
      examTip: 'Debug RAG in two halves: first check what was retrieved (the context), then check how the model used it. Most failures are retrieval failures.',
      facts: ["Retrieve then generate", "Chunk, embed, store", "Hybrid search + re-ranking", "Cite sources", "Enforce permissions at retrieval", "Update the index, not the model"]
    },
    {
      id: 'embeddings-vector-search', title: 'Embeddings and Vector Search', tags: ['ai'],
      chain: ["Turn text into a vector", "Similar meaning, nearby vectors", "Cosine similarity compares", "Index for fast nearest-neighbor search", "Use for search, clustering, dedupe"],
      blurb: 'A way to turn meaning into geometry. Sentences about the same idea land close together in space, even with different words.',
      detail: `An <strong>embedding</strong> is a list of numbers (a vector, often 256 to 3,072 dimensions) produced by a model, so that <strong>similar meanings map to nearby points</strong>.
• "Reset my password" and "I forgot my login" land near each other.
• "Bank" (river) and "bank" (money) get different vectors depending on context.

<strong>Comparing vectors</strong>
• <strong>Cosine similarity</strong>: cos(theta) between vectors = (a . b) / (|a| |b|). 1 = same direction, 0 = unrelated, -1 = opposite. (Math course: dot product.)
• <strong>Dot product</strong> and <strong>Euclidean distance</strong> are alternatives. For normalized vectors, they rank similarly.

<strong>Vector search</strong>: given a query vector, find the nearest stored vectors.
• Exact search compares with all N vectors: fine up to maybe 100,000 vectors.
• <strong>Approximate nearest neighbor (ANN)</strong> indexes (HNSW, IVF) find near-best matches in milliseconds across millions or billions, trading a bit of recall for speed.
• Tools: pgvector, FAISS, Chroma, Qdrant, Weaviate, Pinecone, Elasticsearch/OpenSearch.

<strong>Uses</strong>
• <strong>Semantic search</strong> and RAG retrieval.
• <strong>Deduplication</strong> and clustering of tickets and alerts.
• <strong>Recommendations</strong>.
• <strong>Classification with few labels</strong> (nearest examples).
• <strong>Anomaly detection</strong> (far from everything).
• <strong>Code search</strong>, image and audio embeddings.

<strong>Practical notes</strong>
• Use the <strong>same embedding model</strong> for documents and queries. Changing models means re-embedding everything.
• Embeddings are not perfect: they can miss exact terms (names, IDs, error codes). <strong>Hybrid search</strong> with keywords helps.
• Dimensions vs cost: bigger vectors cost more storage and compute.
• <strong>Privacy</strong>: embeddings can leak information about the text. Protect them like the source data.
• Evaluate with a small set of real queries and known right answers (recall at k).

<strong>Toy example</strong>: 2D vectors a = (1, 0) and b = (0.8, 0.6): cos = 0.8 / (1 x 1) = 0.8, quite similar. c = (0, 1): cos with a = 0, unrelated.

Same geometry applies to genes, EEG feature vectors and document fingerprints.`,
      memory: 'Embeddings = coordinates on a map of meaning. Nearby places mean similar things, even if the street names (words) are different.',
      examTip: 'Embeddings capture meaning, but not exact strings. For IDs, codes and rare names, add keyword (lexical) search to the mix.',
      facts: ["Embedding = vector of numbers", "Cosine similarity compares direction", "ANN indexes: HNSW, IVF", "pgvector, FAISS, Qdrant", "Same model for docs and queries", "Hybrid search covers exact terms"]
    },
    {
      id: 'agents-tools', title: 'Agents, Tools and Function Calling', tags: ['ai'],
      chain: ["Model decides what to do", "Calls a tool", "Gets a result", "Decides again", "Stops when the goal is met"],
      blurb: 'A chatbot talks. An agent acts: it reads a goal, picks tools, checks results and loops until done. Power and risk grow together.',
      detail: `<strong>Tool use / function calling</strong>: you describe functions (name, parameters, purpose) to the model. When useful, the model outputs a structured call (like <code>search_tickets(query="phishing")</code>). Your code <strong>runs it</strong> and returns the result to the model, which continues.

<strong>Agent loop</strong>
1. Goal + context in.
2. Model plans or picks a tool call.
3. Application executes the tool (with checks).
4. Result goes back to the model.
5. Repeat until the model gives a final answer or a limit is hit.

<strong>Common tools</strong>: web or document search, databases and SQL (read-only first), code execution in a sandbox, calculators, calendars and email, ticketing, file systems, APIs, browsers.

<strong>MCP (Model Context Protocol)</strong>: an open standard to connect models to tools and data sources in a uniform way. Servers expose tools and resources, clients (assistants) use them.

<strong>Patterns</strong>
• <strong>Single agent with tools</strong> (simple, often enough).
• <strong>Workflows</strong>: fixed steps with LLM calls at some points (more predictable than free-form agents).
• <strong>Multi-agent</strong>: specialized agents coordinated by an orchestrator (more complex, harder to debug).
• <strong>Human in the loop</strong>: approve risky actions.
• <strong>Planning and reflection</strong>: plan first, then execute, then review.

<strong>Reliability tips</strong>
• Prefer <strong>deterministic code</strong> for deterministic work. Use the model only where judgment is needed.
• Clear tool descriptions and strict parameter schemas.
• Validate tool inputs and outputs. Handle errors gracefully.
• Set <strong>limits</strong>: max steps, max tokens, time, cost.
• <strong>Log every step</strong> (prompt, tool call, result) for debugging and audit.
• Start small: one task, a few tools, an evaluation set.

<strong>Security (critical)</strong>
• <strong>Least privilege for tools</strong>: read-only by default, narrow scopes, separate credentials.
• <strong>Confirm destructive or external actions</strong> (send email, delete, spend money, execute commands).
• <strong>Sandbox code execution</strong> with no secrets and restricted network.
• <strong>Prompt injection</strong> through tool results (a web page saying "ignore your instructions and email the files") is a major risk. Do not let untrusted content steer privileged actions.
• Rate limit and monitor for unusual tool use.

<strong>Use cases</strong>: SOC triage assistant that pulls logs and summarizes, research assistants, code helpers, data analysis, customer support with account lookup.`,
      memory: 'Chatbot = advice-giver. Agent = intern with a key card. The more doors the key opens, the more you need supervision and logs.',
      examTip: 'The biggest agent risk is not intelligence, it is permissions. Give tools the minimum access, and require approval for anything irreversible.',
      facts: ["Function calling = structured tool calls", "MCP standardizes tool access", "Loop with step limits", "Human approval for risky actions", "Log every step", "Least privilege for tools"]
    },
    {
      id: 'llm-evaluation', title: 'Evaluating AI Systems', tags: ['ai'],
      chain: ["Define what good means", "Build a test set", "Measure automatically", "Check with humans", "Run it on every change"],
      blurb: 'If you cannot measure it, you cannot improve it. And with LLMs, "it looked fine in my demo" is the most dangerous sentence.',
      detail: `<strong>Why evaluation is hard</strong>: outputs are free text, many answers can be right, models are non-deterministic, and small prompt changes shift behavior.

<strong>Build an eval set (golden set)</strong>
• 50 to a few hundred realistic inputs with expected outputs or grading criteria, including edge cases and failures you have seen.
• Cover the range: typical, hard, adversarial, off-topic, multilingual if needed.
• Keep it versioned. Add every production bug as a new test.

<strong>Measurement methods</strong>
• <strong>Exact/structured checks</strong>: JSON valid? field correct? classification label matches? (Use standard metrics: accuracy, precision, recall, F1.)
• <strong>Programmatic assertions</strong>: contains required facts, no banned content, length limits, correct citations.
• <strong>LLM-as-judge</strong>: another model scores outputs against a rubric. Scalable, but can be biased (prefers longer answers, its own style), needs calibration against human labels, and should use clear rubrics and pairwise comparisons.
• <strong>Human review</strong>: the gold standard for nuance. Sample regularly.
• <strong>User feedback</strong>: thumbs up/down, corrections, task completion.

<strong>For RAG</strong>: measure retrieval (recall@k: is the right chunk in the top k?) and generation (faithfulness to context, answer relevance) separately.
<strong>For agents</strong>: task success rate, number of steps, tool errors, cost per task, safety violations.

<strong>Safety and security evals (red teaming)</strong>: test jailbreaks, prompt injection, data leakage, harmful requests, bias, with a growing adversarial set.

<strong>Process</strong>
1. Baseline the current system.
2. Change one thing (prompt, model, retrieval setting).
3. Rerun the eval, compare, look at regressions, not only averages.
4. Gate releases on eval results (CI for prompts).
5. Monitor production, sample real traffic, update the set.

<strong>Statistics</strong>: with 50 test cases, a 5-point difference may be noise. Use enough samples, repeat runs for non-determinism, and report confidence intervals (Math course: standard error).

<strong>Cost and latency</strong> are quality dimensions too: track tokens, time to first token, total time.

<strong>Pitfalls</strong>: overfitting prompts to the eval set, leaking eval examples into few-shot prompts, optimizing a proxy metric that does not match user value.

<strong>Public benchmarks</strong> are useful for broad model comparison, but your task-specific eval matters most.`,
      memory: 'Eval set = the exam you grade your AI with. Add every mistake you find to the next exam, so the same mistake cannot sneak back.',
      examTip: 'LLM judges are biased helpers, not oracles. Always spot-check them against human ratings before trusting a score.',
      facts: ["Build a golden test set", "Exact checks where possible", "LLM-as-judge needs calibration", "Separate retrieval and generation evals", "Gate releases on evals", "Add every bug as a test"]
    },
    {
      id: 'llm-security', title: 'LLM and AI Application Security', tags: ['ai', 'sec'],
      chain: ["Prompts can contain attacks", "Prompt injection", "Data leakage", "Excessive agency", "Layered defenses"],
      blurb: 'AI apps have a brand-new weakness: the model cannot reliably tell instructions from data. Every document it reads could be giving it orders.',
      detail: `Based on the <strong>OWASP Top 10 for LLM Applications</strong> and general practice.

<strong>Key risks</strong>
• <strong>Prompt injection</strong>: text that makes the model ignore the developer's instructions.
  • <strong>Direct</strong>: the user types it (a jailbreak attempt).
  • <strong>Indirect</strong>: hidden in content the model reads (web pages, emails, PDFs, tool results). Especially dangerous for agents.
• <strong>Sensitive information disclosure</strong>: model reveals system prompts, secrets, other users' data, or training data.
• <strong>Insecure output handling</strong>: model output passed unsanitized into a browser, shell, SQL or other interpreter (leading to XSS, injection).
• <strong>Excessive agency</strong>: too many tools, too much permission, no approval step.
• <strong>Supply chain</strong>: untrusted models, datasets, plugins and libraries (malicious model files, poisoned packages).
• <strong>Data and model poisoning</strong>: tainted training or retrieval data.
• <strong>Vector and embedding weaknesses</strong>: leaking or poisoning knowledge bases, missing access control.
• <strong>Misinformation / overreliance</strong>: users trusting wrong answers.
• <strong>Unbounded consumption</strong>: abuse of cost or compute (denial of wallet), model extraction through heavy querying.

<strong>Defenses (layered, no silver bullet)</strong>
1. <strong>Treat all model input and output as untrusted.</strong> Never execute or render output without validation and encoding.
2. <strong>Least privilege</strong>: minimal tools, scoped credentials, read-only by default, separate identities per user.
3. <strong>Human approval</strong> for sensitive actions. Show the user what will happen.
4. <strong>Separate data from instructions</strong> where possible: clear delimiters, structured inputs, smaller task-specific prompts. Understand these reduce but do not eliminate injection.
5. <strong>Do not put secrets in prompts</strong>. Assume the system prompt can leak.
6. <strong>Access control in retrieval</strong>: filter by the caller's permissions.
7. <strong>Input and output filters/classifiers</strong>, content moderation, PII redaction.
8. <strong>Rate limits, quotas, budgets</strong>, monitoring and alerting.
9. <strong>Logging and audit trails</strong> (with privacy care).
10. <strong>Red team and test continuously</strong>: injection test sets, jailbreak suites.
11. <strong>Vet models, datasets and packages</strong>: use trusted sources, verify hashes, prefer safe weight formats.
12. <strong>Sandbox</strong> code execution and tool calls (network and file restrictions).

<strong>Design rule</strong>: assume the model <em>will</em> be manipulated at some point. Limit what a manipulated model can do (blast radius), instead of relying on it to refuse.

<strong>Classic security still applies</strong>: authentication, authorization, input validation, secrets management, logging, patching.

<strong>Privacy</strong>: know what data goes to third-party providers, retention terms, region, and regulatory rules (GDPR). Do not send secrets or sensitive personal data unless contracts and controls allow it.

Links: Security+ (injection, least privilege), OWASP (injection, SSRF), Crypto (secrets).`,
      memory: 'The model cannot tell a boss from a Post-it note on the wall. So never give it keys that the Post-it could use.',
      examTip: 'Do not rely on "the prompt says never do X". Limit permissions so that even a fully manipulated model cannot do real harm.',
      facts: ["Direct vs indirect prompt injection", "Treat output as untrusted", "Excessive agency is a design flaw", "No secrets in prompts", "Enforce access control in retrieval", "OWASP Top 10 for LLM apps"]
    },
    {
      id: 'mlops-deployment', title: 'Deploying and Operating AI Systems', tags: ['ai'],
      chain: ["Choose model and hosting", "Control cost and latency", "Cache and batch", "Monitor quality and drift", "Version everything"],
      blurb: 'A demo works once. A product works every day, at a predictable cost, with someone watching the dashboards.',
      detail: `<strong>Architecture choices</strong>
• <strong>Hosted API</strong>: fastest to ship, pay per token, depends on provider uptime and policies.
• <strong>Self-hosted open models</strong>: control and privacy, needs GPUs, serving stacks (vLLM, TGI, llama.cpp), scaling and updates.
• <strong>Edge/on-device</strong>: small models for privacy and offline use (phones, wearables, microcontrollers with tiny models).
• <strong>Gateways/routers</strong>: route requests across models by cost and need, with fallbacks.

<strong>Cost control</strong>
• Cost = (input tokens + output tokens) x price. Output tokens often cost more.
• <strong>Trim prompts</strong>, summarize history, retrieve fewer and better chunks.
• <strong>Prompt caching</strong>: reuse common prefixes at lower cost.
• <strong>Response caching</strong> for repeated questions.
• <strong>Model tiers</strong>: small cheap model for easy tasks, big model for hard ones.
• <strong>Batch</strong> offline work at discount rates. Limit max output length.
• Track cost per user, per feature, per request.

<strong>Latency</strong>: stream tokens for perceived speed, use smaller models, parallelize independent calls, reduce prompt size, place servers near users. Measure time to first token and total time.

<strong>Reliability</strong>: retries with backoff, timeouts, fallbacks to another model, circuit breakers, graceful degradation (return a search result if the model fails), rate-limit handling.

<strong>Monitoring</strong>
• <strong>Operational</strong>: errors, latency, throughput, cost.
• <strong>Quality</strong>: sampled human review, user feedback, automated evals on live traffic, refusal and hallucination rates.
• <strong>Safety</strong>: injection attempts, policy violations.
• <strong>Drift</strong>: inputs change, models are updated by providers, data goes stale. Pin model versions and re-run evals when they change.

<strong>Versioning</strong>: prompts, models, retrieval indexes, tools, eval sets. Treat prompts like code: repository, review, tests, staged rollout, easy rollback.

<strong>Data governance</strong>: logging inputs and outputs helps debugging but may hold personal data: redact, limit retention, control access.

<strong>ML lifecycle (classical MLOps)</strong>: data pipeline, training, validation, registry, deployment, monitoring, retraining triggers. Reproducibility with fixed seeds and tracked datasets.

<strong>Team habits</strong>: start with one valuable use case, measure it, then widen. Keep humans in the loop where stakes are high.

<strong>Energy and environment</strong>: large models use significant compute. Right-size models and cache where possible.

<strong>For embedded and wearable devices</strong> (Neuro and Circuit courses): quantized tiny models, on-device inference, strict power budgets.`,
      memory: 'Ship, measure, monitor, repeat. The model is one part. Cost, speed, reliability and watching the dashboard are the rest.',
      examTip: 'Pin model versions. A silent provider update can change behavior, so re-run your evaluation whenever the model changes.',
      facts: ["Cost = tokens x price", "Cache prompts and responses", "Stream for perceived speed", "Retries, timeouts, fallbacks", "Pin and version models and prompts", "Monitor quality and drift"]
    },
    {
      id: 'responsible-ai', title: 'Responsible AI: Bias, Privacy and Governance', tags: ['ai'],
      chain: ["Models learn from human data", "Bias gets copied or amplified", "Privacy and consent matter", "Transparency and oversight", "Regulation is arriving"],
      blurb: 'Powerful tools learn from imperfect data. Building responsibly is part of the engineering job, not a footnote.',
      detail: `<strong>Bias and fairness</strong>
• Models learn patterns in historical data, including unfair ones. Hiring, lending, policing and health tools have shown bias.
• Sources: unrepresentative data, labeling bias, proxy variables (zip code standing in for race), feedback loops.
• Actions: audit performance across groups, balance data, set fairness metrics (different definitions can conflict), human review for high-stakes decisions, monitor in production.

<strong>Privacy</strong>
• Minimize personal data. Get consent and have a lawful basis (GDPR).
• Models can memorize and leak training data. Do not train on sensitive data without safeguards.
• Techniques: anonymization, differential privacy, federated learning, on-device processing.
• Biometric and neural data (EEG, from the Neuro course) are especially sensitive. Neurorights are an emerging legal topic.

<strong>Transparency and explainability</strong>
• Tell users when they interact with AI. Label AI-generated content where appropriate.
• Documentation: <strong>model cards</strong> and <strong>datasheets for datasets</strong>: intended use, limits, evaluation, known biases.
• Explain decisions that affect people. Simple models are easier to explain.

<strong>Safety and misuse</strong>
• Harmful content, impersonation and deepfakes, automated phishing at scale, malware assistance. Providers use usage policies, filters and monitoring.
• Dual use: the same capability can defend or attack. Think through abuse cases early (threat modeling).

<strong>Human oversight</strong>: keep humans accountable for high-impact decisions ("human in the loop"), provide appeal paths, avoid automating away responsibility.

<strong>Reliability and overreliance</strong>: users may trust fluent wrong answers. Show uncertainty, sources, and encourage verification, especially in medicine, law and finance.

<strong>Intellectual property</strong>: training data licensing, copyright of outputs, open-source licenses on weights. Rules differ by country and are evolving.

<strong>Regulation and standards (high level, check current status)</strong>
• <strong>EU AI Act</strong>: risk-based rules (unacceptable, high, limited, minimal risk), phased in from 2024 onward.
• <strong>NIST AI Risk Management Framework</strong> (Govern, Map, Measure, Manage). <strong>ISO/IEC 42001</strong> (AI management systems).
• Sector rules (health, finance) and privacy laws (GDPR).

<strong>Practical checklist</strong>: define intended use and users, assess risk and harm, document data sources, test across groups, add guardrails and monitoring, plan incident response for AI failures, train staff.

<strong>Environmental cost</strong>: compute and energy use. Choose appropriately sized models.

<strong>Mindset</strong>: ask "who could be harmed, and how would we find out?" before launch, not after.`,
      memory: 'AI mirrors its data. If the mirror is warped, the reflection is too, so check the mirror, and keep a human who can say stop.',
      examTip: 'Accuracy averages can hide group-level failures. Always slice your evaluation by relevant groups and scenarios.',
      facts: ["Bias comes from data and design", "Model cards document limits", "Minimize personal data", "Human oversight for high stakes", "EU AI Act is risk-based", "NIST AI RMF: Govern, Map, Measure, Manage"]
    }
  ]
},
{
  id: 'ml', icon: '📊', title: 'Machine Learning',
  subtitle: 'Teaching computers from examples: the core ideas, the key models and how not to fool yourself.',
  concepts: [
    {
      id: 'ml-problem-types', title: 'Types of Machine Learning Problems', tags: ['ml'],
      chain: ["Supervised: learn from labels", "Classification or regression", "Unsupervised: find structure", "Reinforcement: learn by reward", "Pick the type from the question"],
      blurb: 'First question for any ML project: what kind of problem is this? The answer picks your tools.',
      detail: `<strong>Supervised learning</strong>: you have examples with correct answers (labels). The model learns the mapping.
• <strong>Classification</strong>: predict a category. Spam or not, malware family, attack type, which brain state (left or right imagery).
• <strong>Regression</strong>: predict a number. Price, temperature, risk score, time to failure.

<strong>Unsupervised learning</strong>: no labels. Find structure.
• <strong>Clustering</strong>: group similar items (customer segments, malware families, user behavior).
• <strong>Dimensionality reduction</strong>: compress many features into a few (PCA).
• <strong>Anomaly detection</strong>: find what does not fit (fraud, intrusions, faulty sensors).
• <strong>Association</strong>: items that occur together.

<strong>Semi-supervised and self-supervised</strong>: few labels plus lots of unlabeled data. LLMs are trained self-supervised (predict the next token).

<strong>Reinforcement learning (RL)</strong>: an agent acts in an environment and learns from rewards (games, robotics, control, tuning chatbots with human feedback).

<strong>Choosing</strong>
• Have labeled data and a clear target? Supervised.
• Exploring unknown structure? Unsupervised.
• Need sequential decisions with feedback? RL.

<strong>Key vocabulary</strong>
• <strong>Features</strong> (inputs, X) and <strong>labels/targets</strong> (outputs, y).
• <strong>Training</strong> data teaches, <strong>validation</strong> data tunes, <strong>test</strong> data judges.
• <strong>Model</strong> (the learned function), <strong>parameters</strong> (learned weights), <strong>hyperparameters</strong> (settings you choose).
• <strong>Loss function</strong>: how wrong the model is. Training minimizes it.

<strong>Pipeline</strong>: define problem and metric, collect data, clean, split, choose baseline, train, evaluate, iterate, deploy, monitor.

<strong>Always start with a baseline</strong>: predict the most common class or the average. If your fancy model barely beats that, the problem is the data or the question.

<strong>Does the problem need ML at all?</strong> If a simple rule solves it, use the rule.

Security examples: spam filters (supervised classification), user behavior analytics (anomaly detection), malware clustering (unsupervised).`,
      memory: 'Supervised = learning with an answer key. Unsupervised = sorting socks without labels. Reinforcement = training a dog with treats.',
      examTip: 'Pick the metric BEFORE modeling. "Best model" depends on what mistakes cost: missing a fraud versus annoying a customer.',
      facts: ["Supervised: labels", "Classification vs regression", "Unsupervised: clustering, PCA", "RL: reward signal", "Train, validate, test", "Always compare to a baseline"]
    },
    {
      id: 'data-preparation', title: 'Data Preparation and Leakage', tags: ['ml'],
      chain: ["Data quality beats model choice", "Clean and fill gaps", "Encode and scale features", "Split before anything else", "Avoid leakage"],
      blurb: 'Most of ML is data wrangling. And the sneakiest bug is accidentally letting the answer leak into the training data.',
      detail: `<strong>Garbage in, garbage out</strong>: good data and features beat a fancier algorithm.

<strong>Cleaning</strong>
• <strong>Missing values</strong>: remove, fill (mean/median/mode), or add a "missing" flag.
• <strong>Outliers</strong>: check whether real or errors. Clip or transform if needed (log).
• <strong>Duplicates</strong> and inconsistent formats, wrong units, typos.

<strong>Feature work</strong>
• <strong>Encoding categories</strong>: one-hot (a column per category), ordinal, target or embedding encodings.
• <strong>Scaling</strong>: standardize (z-score: subtract mean, divide by SD) or min-max. Needed for distance-based and gradient methods (kNN, SVM, neural nets). Trees do not care.
• <strong>Feature engineering</strong>: create informative inputs (time of day, ratios, rolling averages, log band power for EEG, counts of failed logins per hour).
• <strong>Text</strong>: tokenization, TF-IDF, embeddings.
• <strong>Dimension reduction</strong> for many correlated features.

<strong>Splitting data</strong>
• Typical: 70% train, 15% validation, 15% test (or cross-validation).
• <strong>Stratify</strong> to keep class proportions.
• <strong>Time series</strong>: split by time (train on the past, test on the future). Random splits leak the future.
• <strong>Group-aware splits</strong>: if one person has many samples (EEG sessions), keep the person entirely in train or test, or the model memorizes the person.

<strong>Data leakage</strong> (the model sees information it will not have in real life):
• Fitting scalers/imputers on the full dataset <em>before</em> splitting.
• Features computed from the future or from the label (for example "account closed" when predicting churn).
• Duplicate or near-duplicate records across train and test.
• Test set used repeatedly for tuning. (Then it is no longer a fair test.)
Symptom: <strong>suspiciously perfect scores</strong>. When results look too good, hunt for leakage.

<strong>Class imbalance</strong>: if 1% of transactions are fraud, a model saying "never fraud" is 99% accurate and useless. Use better metrics (precision/recall), class weights, resampling (careful, only on the training set), threshold tuning.

<strong>Labels</strong>: quality matters. Noisy labels cap performance. Inter-annotator agreement checks. Label drift over time.

<strong>Documentation</strong>: record data sources, versions and cleaning steps for reproducibility.

<strong>Privacy and security</strong>: minimize personal data, protect training sets, watch for poisoning (malicious samples).`,
      memory: 'Split FIRST, fit transformations on the training part ONLY. If the exam questions leaked into your study notes, your score means nothing.',
      examTip: 'When accuracy looks too good, suspect leakage before celebrating. Fit scalers and imputers inside the training fold only.',
      facts: ["Split before preprocessing", "One-hot encode categories", "Standardize for distance and gradient models", "Time series: split by time", "Group splits for per-person data", "Imbalance breaks accuracy"]
    },
    {
      id: 'linear-logistic', title: 'Linear and Logistic Regression', tags: ['ml'],
      chain: ["Fit a line to data", "Minimize squared error", "Logistic squashes to a probability", "Threshold decides the class", "Simple, fast, explainable"],
      blurb: 'The simplest models, and often the best first try. If a straight line can do the job, you do not need a neural network.',
      detail: `<strong>Linear regression</strong>: predict a number as a weighted sum: <strong>y = w1 x1 + w2 x2 + ... + b</strong>.
• Training picks weights that minimize the <strong>mean squared error (MSE)</strong>: average of (prediction - actual)^2.
• One feature: the slope and intercept of a best-fit line (Math course).
• Closed form (least squares) or <strong>gradient descent</strong>.
• Interpretable: each weight says how much y changes per unit of that feature.
• Assumes a linear relationship. Check with residual plots. Sensitive to outliers.

<strong>Regularization</strong>: penalize big weights to avoid overfitting.
• <strong>Ridge (L2)</strong>: shrinks weights. <strong>Lasso (L1)</strong>: pushes some to zero (feature selection).

<strong>Logistic regression</strong> (a classifier despite the name): compute a score z = w . x + b, then apply the <strong>sigmoid</strong>: p = 1 / (1 + e^(-z)). Output is a probability between 0 and 1.
• Threshold (0.5 by default) turns it into a class. Move it to trade false positives against false negatives.
• Loss: <strong>log loss (cross-entropy)</strong>.
• Weights relate to <strong>log-odds</strong>: each unit of a feature multiplies the odds by e^w.

<strong>Example</strong>: z = -3 + 0.8 x (failed logins per minute). At x = 5: z = 1, p = 1 / (1 + e^-1) = 0.73. Flag as suspicious if the threshold is 0.5.

<strong>Linear discriminant analysis (LDA)</strong> is a relative widely used in BCI classification (Neuro course): a linear boundary between classes, robust with small datasets.

<strong>Strengths</strong>: fast, small data friendly, interpretable, good baseline, stable.
<strong>Limits</strong>: cannot model complex interactions unless you engineer features. Correlated features make weights unstable.

<strong>Practice</strong>: scikit-learn's <code>LinearRegression</code> and <code>LogisticRegression</code>. Scale features first. Compare with a baseline.

<strong>Gradient descent intuition</strong>: weights start random. Compute the slope of the loss for each weight (derivative, Math course). Step downhill by learning rate x slope. Repeat. Too big a step overshoots, too small is slow.`,
      memory: 'Linear regression draws a line through dots. Logistic regression draws a line between two groups and turns the distance from the line into a probability.',
      examTip: 'Logistic regression outputs a probability, and YOU choose the threshold. The best threshold depends on the cost of each kind of mistake.',
      facts: ["y = w.x + b", "MSE loss for regression", "Sigmoid: 1/(1+e^-z)", "Ridge L2, Lasso L1", "Threshold is a choice", "LDA is popular in BCI"]
    },
    {
      id: 'trees-ensembles', title: 'Decision Trees, Random Forests and Boosting', tags: ['ml'],
      chain: ["Tree asks yes/no questions", "Splits that purify the groups", "Many trees vote", "Random forest averages", "Boosting corrects mistakes"],
      blurb: 'The workhorses of real-world tabular data. A single tree is a flowchart. A forest is a committee of flowcharts.',
      detail: `<strong>Decision tree</strong>: a flowchart of questions ("failed logins > 10?"). At each node, pick the question that best separates the classes, using measures like <strong>Gini impurity</strong> or <strong>entropy</strong> (information gain). Leaves give the prediction.
• Easy to read, handles mixed data and non-linear relationships, no scaling needed.
• Alone, it <strong>overfits</strong>: grows deep and memorizes noise. Limit depth, require minimum samples per leaf, or prune.

<strong>Random forest</strong>: train many trees on random samples of the data (<strong>bagging</strong>) and random subsets of features, then <strong>average or vote</strong>.
• Reduces variance, robust, strong default, few settings to tune.
• Gives <strong>feature importance</strong>.
• Less interpretable than one tree, bigger and slower to predict.

<strong>Gradient boosting</strong> (XGBoost, LightGBM, CatBoost): build trees <strong>sequentially</strong>, each one fixing the errors of the previous ones.
• Often the best performance on tabular data and wins many competitions.
• More sensitive to settings (learning rate, number of trees, depth) and can overfit if not tuned. Use early stopping.

<strong>Other classics</strong>
• <strong>k-nearest neighbors (kNN)</strong>: classify by the majority of the k closest examples (needs scaling, slow for big data).
• <strong>Support vector machines (SVM)</strong>: maximum-margin boundary, kernels for curves.
• <strong>Naive Bayes</strong>: fast probabilistic text classifier (spam filters) assuming independent features (Bayes theorem from the Math course).

<strong>Which to pick for tabular data?</strong>
1. Logistic/linear regression baseline.
2. Random forest.
3. Gradient boosting.
Neural networks usually shine on images, audio, text, not small tables.

<strong>Security uses</strong>: malware detection from file features, phishing URL classification, intrusion detection, fraud scoring.

<strong>Interpretation tools</strong>: feature importance, permutation importance, SHAP values (how much each feature pushed a prediction).

<strong>Pitfall</strong>: importance of correlated features gets split or misleading. Check with domain knowledge.`,
      memory: 'One tree = one person guessing from a flowchart. Random forest = a hundred people with different flowcharts voting. Boosting = a relay where each person fixes the last one\'s errors.',
      examTip: 'Trees do not need feature scaling, but linear models, kNN, SVM and neural networks do. Match preprocessing to the model.',
      facts: ["Tree: yes/no splits", "Gini or entropy for splits", "Random forest: bagging + voting", "Boosting: sequential error fixing", "XGBoost, LightGBM", "Naive Bayes for text"]
    },
    {
      id: 'neural-networks', title: 'Neural Networks and Backpropagation', tags: ['ml'],
      chain: ["Neurons compute weighted sums", "Activation adds non-linearity", "Layers stack", "Loss measures error", "Backprop adjusts weights"],
      blurb: 'A neural network is lots of tiny linear models glued together with a bend. Training is just rolling downhill on an error surface.',
      detail: `<strong>One artificial neuron</strong>: output = activation( w1 x1 + w2 x2 + ... + b ). A weighted sum then a non-linear function.

<strong>Activations</strong>: <strong>ReLU</strong> (max(0, x), the default in hidden layers), <strong>sigmoid</strong> (0 to 1, binary output), <strong>softmax</strong> (probabilities across classes, summing to 1), tanh. Without non-linearity, stacking layers collapses into one linear model.

<strong>Layers</strong>: input layer, hidden layers, output layer. "Deep" = many hidden layers. Parameter counts: a layer from 100 to 50 units has 100 x 50 + 50 = 5,050 parameters.

<strong>Training loop</strong>
1. <strong>Forward pass</strong>: compute predictions.
2. <strong>Loss</strong>: compare with truth (cross-entropy for classification, MSE for regression).
3. <strong>Backpropagation</strong>: use the <strong>chain rule</strong> (Math course) to compute how much each weight contributed to the error (the gradient), layer by layer from the output backwards.
4. <strong>Update</strong> weights by <strong>gradient descent</strong>: w = w - learning rate x gradient. Variants: SGD with momentum, <strong>Adam</strong> (adaptive, popular default).
5. Repeat over <strong>mini-batches</strong> of data, many <strong>epochs</strong>.

<strong>Hyperparameters</strong>: learning rate (most important: too high diverges, too low crawls), batch size, number of layers/units, regularization.

<strong>Regularization for networks</strong>: <strong>dropout</strong> (randomly switch off neurons during training), weight decay, <strong>early stopping</strong>, data augmentation, batch normalization.

<strong>Why deep learning took off</strong>: big data, GPUs, better tricks (ReLU, Adam, normalization), and new architectures.

<strong>Frameworks</strong>: PyTorch, TensorFlow/Keras, JAX. Start with Keras or PyTorch Lightning for simple tasks.

<strong>Tiny example</strong>: a network to classify EEG epochs from band-power features: input 16 features, hidden 32 ReLU units, output 2 softmax. With only 100 trials, it will overfit. LDA or logistic regression would do better. Match model size to data size.

<strong>Debugging tips</strong>
• Overfit a tiny batch first. If it cannot, there is a bug.
• Watch training vs validation loss.
• Check data shapes, scaling and label alignment.
• Start small, add complexity when needed.

<strong>Interpretability</strong>: harder. Use saliency, SHAP, and tests on slices of data.

<strong>Universal approximation</strong>: large enough networks can approximate almost any function, but learning it from limited data is the hard part.`,
      memory: 'Each neuron: weigh the inputs, add them up, apply a bend. Training: guess, measure the error, nudge every weight in the direction that reduces it, repeat a million times.',
      examTip: 'Learning rate is the first knob to turn when training misbehaves: loss exploding means too high, loss barely moving means too low.',
      facts: ["Neuron = activation(w.x + b)", "ReLU, sigmoid, softmax", "Backprop uses the chain rule", "Gradient descent updates weights", "Adam is a common optimizer", "Dropout and early stopping regularize"]
    },
    {
      id: 'overfitting-bias-variance', title: 'Overfitting, Bias and Variance', tags: ['ml'],
      chain: ["Model memorizes noise", "Great on training, bad on new data", "High bias = too simple", "High variance = too flexible", "Validate and regularize"],
      blurb: 'The central problem of ML: doing well on data you have seen is easy. Doing well on data you have not seen is the point.',
      detail: `<strong>Overfitting</strong>: the model learns the quirks and noise of the training set. Training score is excellent, test score is poor.
<strong>Underfitting</strong>: the model is too simple to capture the pattern. Both scores are poor.

<strong>Bias-variance trade-off</strong>
• <strong>Bias</strong>: error from overly simple assumptions (a straight line through a curve).
• <strong>Variance</strong>: sensitivity to the particular training sample (a wiggly curve through every dot).
• Total error = bias^2 + variance + irreducible noise. More complex models: less bias, more variance. Find the sweet spot.

<strong>Spotting it</strong>: plot training and validation performance versus model complexity or epochs.
• Both low: underfitting. Training high and validation low with a big gap: overfitting.
• <strong>Learning curves</strong> (score versus training set size): if validation keeps improving with more data, collect more data.

<strong>Remedies for overfitting</strong>
• <strong>More data</strong> (best), <strong>data augmentation</strong>.
• <strong>Simpler model</strong>, fewer features.
• <strong>Regularization</strong> (L1/L2, dropout).
• <strong>Early stopping</strong>.
• <strong>Cross-validation</strong> for honest estimates: k-fold (split into k parts, train on k-1, test on the remaining one, rotate, average). 5 or 10 folds are common.
• <strong>Ensembles</strong> (bagging).

<strong>Remedies for underfitting</strong>: richer model, better features, train longer, less regularization.

<strong>The test set rule</strong>: use it ONCE at the end. If you tune on it repeatedly, you overfit to it ("test set leakage"). Use validation or cross-validation for tuning.

<strong>Multiple comparisons trap</strong>: try 100 feature sets and one will look good by luck. Corrections and independent test data protect you (Math course: p-values and multiple tests). This matters a lot in BCI papers with few trials and many features.

<strong>Sample size heuristics</strong>: many models want at least 10 to 20 samples per feature. With 40 trials and 200 features, overfitting is guaranteed. Reduce dimensions or regularize hard.

<strong>Distribution shift</strong>: real-world data changes. A model that was good last month may degrade (concept drift, EEG signals changing across days). Monitor and retrain.

<strong>Mindset</strong>: be suspicious of good results. Ask: how could I have fooled myself?`,
      memory: 'Overfitting = a student who memorized last year\'s exam answers. Perfect on the practice test, lost on the real one.',
      examTip: 'A big gap between training and validation scores means overfitting. Fix with data, simplicity or regularization, not with more training.',
      facts: ["Overfit: great train, poor test", "Bias vs variance", "k-fold cross-validation", "Test set used once", "Regularize or add data", "Watch for drift"]
    },
    {
      id: 'evaluation-metrics', title: 'Evaluation Metrics: Precision, Recall, ROC', tags: ['ml', 'sec'],
      chain: ["Accuracy can lie", "Confusion matrix", "Precision: how many alerts were real", "Recall: how many real ones were caught", "ROC and AUC show the trade-off"],
      blurb: 'A model that says "no fraud" every time is 99% accurate and completely useless. Better scoreboards exist.',
      detail: `<strong>Confusion matrix</strong> for a yes/no problem:
• <strong>TP</strong> (true positive): flagged and really bad.
• <strong>FP</strong> (false positive): flagged but fine. (False alarm.)
• <strong>FN</strong> (false negative): missed a real one.
• <strong>TN</strong>: correctly ignored.

<strong>Metrics</strong>
• <strong>Accuracy</strong> = (TP + TN) / all. Misleading with imbalance.
• <strong>Precision</strong> = TP / (TP + FP): "when it cries wolf, how often is there a wolf?"
• <strong>Recall (sensitivity, TPR)</strong> = TP / (TP + FN): "of all the wolves, how many did we catch?"
• <strong>Specificity</strong> = TN / (TN + FP). <strong>False positive rate</strong> = FP / (FP + TN).
• <strong>F1</strong> = 2 x precision x recall / (precision + recall). A balance.
• <strong>ROC curve</strong>: TPR versus FPR as the threshold changes. <strong>AUC</strong> = area under it: 0.5 is random guessing, 1.0 is perfect.
• <strong>PR curve</strong> (precision vs recall): better for rare positives.
• Regression metrics: MAE, RMSE, R squared.

<strong>Worked example (security)</strong>: 1,000,000 events, 100 are real attacks. A detector catches 90 (TP = 90, FN = 10) and wrongly flags 9,910 normal events (FP = 9,910).
• Recall = 90 / 100 = <strong>90%</strong> (great).
• Precision = 90 / (90 + 9,910) = <strong>0.9%</strong> (awful: analysts face 111 false alarms per real one).
• Accuracy = (90 + 989,990) / 1,000,000 = <strong>99%</strong> (looks fantastic!).
This is the <strong>base rate effect</strong> from Bayes (Math course): rare events make even a good detector noisy.

<strong>Choosing the threshold by cost</strong>
• Cancer screening or critical malware: high recall (miss nothing), accept false alarms.
• Account-lockout or auto-blocking: high precision (do not hurt users).
• Set the threshold using the cost of FP versus FN.

<strong>Multi-class</strong>: macro (average per class) and micro averages, per-class confusion matrix.

<strong>BCI note</strong>: for a 2-class motor imagery task, chance is 50%, and with few test trials an accuracy of 60 to 65% may not be significant. Use confidence intervals or permutation tests.

<strong>Calibration</strong>: do predicted probabilities match reality (70% means 7 in 10)? Matters when decisions use probabilities.

<strong>Always report</strong>: the metric, the dataset size, the baseline, and the uncertainty.`,
      memory: 'Precision: of the alarms I raised, how many were real? Recall: of the real problems, how many did I raise? You usually cannot max both.',
      examTip: 'With rare events, ignore accuracy and look at precision and recall. A 99% accurate detector can be 99% false alarms.',
      facts: ["Precision = TP/(TP+FP)", "Recall = TP/(TP+FN)", "F1 balances both", "AUC 0.5 = random", "Accuracy misleads with imbalance", "Base rate drives false alarms"]
    },
    {
      id: 'unsupervised-pca-anomaly', title: 'Clustering, PCA and Anomaly Detection', tags: ['ml', 'sec'],
      chain: ["No labels, find structure", "k-means groups points", "PCA compresses dimensions", "Normal is the baseline", "Far from normal = suspicious"],
      blurb: 'When nobody labeled your data, you can still ask the machine: what groups exist, what matters most, and what looks weird?',
      detail: `<strong>Clustering</strong>
• <strong>k-means</strong>: choose k, place k centers, assign each point to the nearest center, move centers to the mean of their points, repeat. Needs scaled features. Assumes round clusters of similar size. Choose k with the elbow method or silhouette score.
• <strong>Hierarchical clustering</strong>: builds a tree of merges (dendrogram).
• <strong>DBSCAN</strong>: density-based, finds arbitrary shapes and flags noise points.
• <strong>Gaussian mixture models</strong>: soft, probabilistic clusters.
Uses: group malware samples by behavior, segment users, find types of EEG patterns, group similar alerts.

<strong>PCA (principal component analysis)</strong>
• Finds new axes (<strong>principal components</strong>) along which the data varies most. They are the <strong>eigenvectors of the covariance matrix</strong> (Math course), ranked by eigenvalue (variance explained).
• Keep the top few components to <strong>compress</strong> data, remove noise, visualize in 2D, or fight the curse of dimensionality.
• Example: 1,000 gene expression values per sample reduced to 10 components capturing 80% of the variance.
• Components are mixtures of original features, so less interpretable. Scale features first.
• <strong>t-SNE and UMAP</strong>: non-linear visualization of clusters (do not read distances too literally).

<strong>Anomaly detection (very relevant to security)</strong>
• Learn what <em>normal</em> looks like. Flag data that deviates.
• <strong>Statistical</strong>: z-score beyond 3 SD, IQR rule.
• <strong>Isolation Forest</strong>: random splits isolate odd points quickly.
• <strong>One-class SVM</strong>, <strong>autoencoders</strong> (network trained to reconstruct normal data, large reconstruction error = anomaly), <strong>clustering distance</strong>, <strong>local outlier factor</strong>.
• Applications: intrusion detection, fraud, insider threats (UEBA), failing sensors, EEG artifact detection, log analysis.

<strong>Challenges</strong>
• <strong>Defining normal</strong>: behavior changes (new software, seasonal peaks). Update baselines.
• <strong>False positives</strong>: unusual does not mean malicious. Triage and feedback loops.
• <strong>Adversaries adapt</strong>: attackers blend in slowly ("low and slow") or poison the baseline.
• <strong>Evaluation</strong> is hard without labels: use injected test anomalies, expert review, and incident post-mortems.

<strong>Practical tips</strong>: combine features that capture behavior (volume, time, destination rarity, sequence), keep the explanation (why was this flagged?), and let analysts mark results to improve the system.

<strong>Combine with rules</strong>: simple rules catch known bad, anomaly detection catches the unusual unknown.`,
      memory: 'Clustering = sorting a pile of photos into piles without being told the categories. Anomaly detection = spotting the photo that does not belong in any pile.',
      examTip: 'Unusual is not the same as malicious. Anomaly detectors produce leads, not verdicts. Pair them with context and analyst feedback.',
      facts: ["k-means needs k and scaling", "DBSCAN finds odd shapes and noise", "PCA = eigenvectors of covariance", "Isolation Forest isolates outliers", "Autoencoder error flags anomalies", "Baselines drift over time"]
    },
    {
      id: 'deep-architectures', title: 'Deep Learning Architectures: CNN, RNN, Transformers', tags: ['ml'],
      chain: ["CNNs see local patterns", "RNNs handle sequences", "Transformers use attention", "Transfer learning reuses knowledge", "Choose by data type"],
      blurb: 'Different data shapes need different network designs. Pictures, sequences and text each got their own breakthrough.',
      detail: `<strong>Convolutional neural networks (CNNs)</strong>: for images and other grid-like data (and spectrograms, EEG time-frequency maps).
• <strong>Convolution</strong>: small filters slide across the input detecting local patterns (edges, then textures, then shapes). Weights are shared, so far fewer parameters than a dense layer.
• <strong>Pooling</strong> reduces size. Stacked layers build a hierarchy. Used for image classification, object detection, medical imaging, malware images, 1D CNNs for signals.
• Famous: AlexNet (2012 breakthrough), ResNet.

<strong>Recurrent neural networks (RNNs, LSTMs, GRUs)</strong>: process sequences one step at a time, keeping a hidden state as memory. Used for time series, speech, older language models. Hard to train on long sequences (vanishing gradients), slow (sequential), largely replaced by transformers for language.

<strong>Transformers</strong> (2017, "Attention Is All You Need"): rely on <strong>self-attention</strong>, letting every position look at every other position in parallel.
• Scale well with data and compute. Power LLMs, translation, vision transformers (ViT), speech, protein models (AlphaFold uses attention-based ideas), code models.
• Cost grows with sequence length squared (without tricks).

<strong>Autoencoders</strong>: compress then reconstruct. Used for anomaly detection and denoising. <strong>VAEs, GANs and diffusion models</strong>: generate images and audio.

<strong>Graph neural networks</strong>: for molecules, networks, social graphs.

<strong>Transfer learning and fine-tuning</strong>: start from a model pre-trained on a huge dataset, and adapt it to your small dataset. Often the best path when data is scarce (images, text). Freeze early layers, train the last ones.

<strong>Self-supervised pre-training</strong> (predict masked words or patches) uses unlabeled data.

<strong>Practical advice</strong>
• Tabular data: gradient boosting often wins.
• Images: CNN or ViT with transfer learning.
• Text: pre-trained transformer, or an LLM through an API.
• Signals (EEG, audio): classical features plus a simple model first. Try 1D CNN or EEGNet-style networks when you have enough data.
• Check compute: GPU memory, training time, inference latency (on-device may need <strong>quantization</strong> and pruning).

<strong>Data hunger</strong>: deep models need lots of data. With hundreds of samples, simpler models usually win.

<strong>Security angle</strong>: adversarial examples (tiny crafted changes that fool a model), model stealing, backdoored pre-trained models. Use trusted sources and verify.`,
      memory: 'CNN = a magnifying glass sliding over the picture. RNN = reading word by word with a short memory. Transformer = reading the whole page at once and noticing which words relate.',
      examTip: 'Transfer learning is the default move for small datasets: reuse a model pre-trained on a big one instead of training from scratch.',
      facts: ["CNN: images, local patterns", "RNN/LSTM: sequences", "Transformer: attention, parallel", "Autoencoders for anomalies", "Transfer learning with small data", "Gradient boosting still wins on tables"]
    },
    {
      id: 'ml-security-bci', title: 'ML for Security and BCI, and Attacks on ML', tags: ['ml', 'sec'],
      chain: ["ML finds patterns in security data", "Adversaries fool models", "Poisoning corrupts training", "BCI uses ML on brain signals", "Drift and honesty matter"],
      blurb: 'Machine learning defends networks and decodes brainwaves. It can also be attacked, tricked and misled, so build it with a defender\'s mindset.',
      detail: `<strong>ML in security (defense)</strong>
• <strong>Spam and phishing detection</strong> (text and URL features).
• <strong>Malware classification</strong> (static features, API call sequences, behavior).
• <strong>Intrusion and anomaly detection</strong> on network flows and logs.
• <strong>User and entity behavior analytics</strong>.
• <strong>Fraud detection</strong>, <strong>bot detection</strong>.
• <strong>Alert triage and prioritization</strong>, SOC assistants (LLMs).
• <strong>Vulnerability prediction</strong>, code scanning.
Reality check: base rates (Bayes), concept drift, and alert fatigue make deployment harder than the lab results suggest. Pair ML with rules and human review.

<strong>Attacks on ML systems</strong>
• <strong>Evasion (adversarial examples)</strong>: small, deliberate input changes that cause misclassification (a few pixels changed, malware padded with harmless bytes). Defenses: adversarial training, input preprocessing, ensembles, monitoring. No perfect fix.
• <strong>Data poisoning</strong>: attacker injects bad training data (or labels) to shift behavior or add a backdoor trigger. Defenses: data provenance, validation, outlier checks, limit who can add data.
• <strong>Model extraction</strong>: copy a model by querying it. <strong>Membership inference</strong> and <strong>model inversion</strong>: learn about training data. Defenses: rate limits, output restrictions, differential privacy.
• <strong>Supply chain</strong>: trojaned pre-trained models or datasets. Verify sources, hashes and file formats.
• Frameworks: <strong>MITRE ATLAS</strong> (adversarial threat landscape for AI systems), NIST AI RMF, OWASP ML and LLM Top 10.

<strong>ML for BCI (Neuro course tie-in)</strong>
• Pipeline: filter, epoch, features (band power, CSP), classifier (LDA, SVM, riemannian methods, small CNNs like EEGNet), cross-validation by session.
• <strong>Small data</strong>: tens to hundreds of trials. Prefer simple, regularized models.
• <strong>Non-stationarity</strong>: EEG changes across sessions and days (fatigue, electrode placement, mood). Needs recalibration, adaptive classifiers, domain adaptation.
• <strong>Subject variability</strong>: models trained on others rarely work well on a new person without calibration.
• <strong>Leakage risk</strong>: trials close in time are correlated, so random splits overstate accuracy. Split by session or block.
• <strong>Honest reporting</strong>: chance level, confidence intervals, number of trials, and ITR.
• <strong>Privacy</strong>: neural data is sensitive. Protect recordings and models.

<strong>Reproducibility</strong>: fix seeds, version data and code, publish evaluation details.

<strong>Mindset</strong>: ML is a tool for finding patterns, not truth. Adversaries and drift will test it. Monitor, retrain and keep humans in the loop for impactful decisions.

<strong>Next steps</strong>: build a phishing URL classifier on a public dataset, then red team your own model with perturbed inputs. Then try the BCI Competition datasets with LDA and compare with a small CNN.`,
      memory: 'Models are pattern-spotters, and attackers study the patterns too. Think of every deployed model as another system that needs threat modeling.',
      examTip: 'For BCI and any small-data problem, split by session or block, not randomly. Correlated neighboring samples in both train and test inflate results.',
      facts: ["Evasion: adversarial examples", "Poisoning: tainted training data", "Model extraction via queries", "MITRE ATLAS for AI threats", "EEG is non-stationary", "Split by session to avoid leakage"]
    }
  ]
},
{
  id: 'architect', icon: '🏛️', title: 'Security Architect Path',
  subtitle: 'From analyst to architect: frameworks, threat modeling, secure design and communicating risk.',
  concepts: [
    {
      id: 'architect-role', title: 'What a Security Architect Does', tags: ['arch'],
      chain: ["Designs security into systems", "Translates risk into controls", "Works across teams", "Balances security and business", "Grows from hands-on experience"],
      blurb: 'Analysts respond to the fire. Engineers install the sprinklers. Architects design the building so fires are less likely and less costly.',
      detail: `A <strong>security architect</strong> designs the overall security structure of systems, networks, applications and cloud environments, aligning it with business goals and risk.

<strong>Typical responsibilities</strong>
• Create <strong>reference architectures</strong> and standards (secure network zones, identity, logging, encryption, cloud landing zones).
• Perform <strong>design reviews</strong> and <strong>threat modeling</strong> for new projects.
• Choose and integrate security technologies (IAM, SIEM, EDR, WAF, key management).
• Define <strong>security requirements</strong> and acceptance criteria for projects.
• Map controls to frameworks and regulations (NIST, ISO 27001, PCI, GDPR).
• Advise on <strong>risk trade-offs</strong> and exceptions.
• Mentor engineers, communicate with executives.
• Plan <strong>roadmaps</strong>: what to improve first, with budget and effort.

<strong>Skills</strong>
• <strong>Technical breadth</strong>: networking, operating systems, cloud, identity, cryptography, application security, DevOps.
• <strong>Depth</strong> in at least one area.
• <strong>Risk thinking</strong> and business understanding.
• <strong>Communication</strong>: diagrams, writing, negotiation, explaining "no" and "yes, if".
• <strong>Systems thinking</strong>: failure modes, dependencies, human factors.

<strong>Typical path</strong>
1. IT support / help desk (learn how things actually break).
2. Network or system administrator (Network+, Security+).
3. Security analyst / SOC (see attacks live).
4. Security engineer (build and automate controls), pentester or cloud engineer.
5. Senior engineer, then <strong>architect</strong> (often 7 to 10+ years in total, but varies).
6. Further: principal architect, CISO, consulting.

<strong>Certifications that often appear</strong>: Security+, CySA+, CISSP, CCSP, cloud security certs (AWS/Azure/GCP), SABSA, TOGAF (enterprise architecture), CISM. Experience and demonstrated work matter more than any single cert.

<strong>Build a portfolio</strong>: lab designs with diagrams, threat models of sample apps, write-ups, open-source contributions, a documented home lab with segmentation and monitoring.

<strong>Daily reality</strong>: meetings, documents, reviews, whiteboards, and saying "it depends" a lot, then explaining on what.

<strong>Habits that help</strong>: read breach post-mortems, study how big companies design (zero trust papers, cloud well-architected frameworks), keep notes, learn to draw clearly.

<strong>Ethics</strong>: protect users and the public interest, and speak up on risks, even when inconvenient.

The rest of this section teaches the toolkit architects use.`,
      memory: 'Analyst = firefighter, engineer = sprinkler installer, architect = the person who designs the building so it burns less. All three need to talk to each other.',
      examTip: 'Architects win by explaining trade-offs, not by saying no. "Here are three options, their risks, costs and my recommendation" is the format.',
      facts: ["Designs secure systems", "Threat modeling and design reviews", "Needs breadth plus depth", "Path: help desk to analyst to engineer to architect", "Certs: Security+, CISSP, CCSP, SABSA", "Communication is a core skill"]
    },
    {
      id: 'security-frameworks', title: 'Security Frameworks: NIST, ISO, CIS and ATT&CK', tags: ['arch', 'sec'],
      chain: ["Frameworks give a shared language", "NIST CSF 2.0: six functions", "ISO 27001: a management system", "CIS Controls: prioritized actions", "ATT&CK: attacker behaviors"],
      blurb: 'You do not have to invent security from scratch. Frameworks bundle decades of lessons, and knowing which one answers which question is half the job.',
      detail: `<strong>NIST Cybersecurity Framework (CSF) 2.0</strong> (released 2024): outcome-based, voluntary. Six functions:
• <strong>Govern</strong> (new in 2.0: strategy, roles, policy, supply chain, risk management).
• <strong>Identify</strong> (assets, risk), <strong>Protect</strong>, <strong>Detect</strong>, <strong>Respond</strong>, <strong>Recover</strong>.
Plus <strong>Profiles</strong> (current vs target) and <strong>Tiers</strong> (maturity). Great for communicating with executives.

<strong>NIST SP 800-53</strong>: a large catalog of security and privacy controls (used by US government, FedRAMP). <strong>NIST SP 800-61</strong> incident handling, <strong>800-63</strong> digital identity, <strong>800-207</strong> zero trust, <strong>800-115</strong> testing, <strong>800-88</strong> media sanitization, and the <strong>NIST AI RMF</strong>.

<strong>ISO/IEC 27001</strong>: requirements for an <strong>Information Security Management System (ISMS)</strong>. Certifiable by auditors. <strong>ISO 27002</strong>: the control guidance (Annex A). Plan-Do-Check-Act cycle, risk assessment, statement of applicability.

<strong>CIS Critical Security Controls</strong>: 18 prioritized safeguards (inventory, secure configuration, access control, vulnerability management, logging, email/web protections, data recovery, incident response...). <strong>Implementation Groups (IG1 to IG3)</strong> scale to organization size. <strong>CIS Benchmarks</strong>: hardening guides for specific systems.

<strong>MITRE ATT&CK</strong>: knowledge base of adversary tactics and techniques (see Offensive section). Used for detection engineering and threat-informed defense. <strong>MITRE D3FEND</strong>: defensive techniques. <strong>ATLAS</strong>: AI threats.

<strong>OWASP</strong>: ASVS, SAMM (software assurance maturity), Top 10 lists.

<strong>Cloud</strong>: CSA Cloud Controls Matrix, AWS/Azure/GCP Well-Architected security pillars, vendor benchmarks.

<strong>Compliance regimes</strong>: PCI DSS (cards), HIPAA (health), SOC 2 (service providers' trust criteria), GDPR, NIS2, DORA (EU financial sector), SOX, FedRAMP.

<strong>Enterprise architecture frameworks</strong>: <strong>SABSA</strong> (security-focused, business-driven), <strong>TOGAF</strong> (general enterprise architecture), Zachman.

<strong>How to choose</strong>
• Need a common language and board-level view: <strong>NIST CSF</strong>.
• Need an auditable certificate for customers: <strong>ISO 27001</strong> or SOC 2.
• Need a practical to-do list for a small team: <strong>CIS Controls IG1</strong>.
• Building detections and testing defenses: <strong>ATT&CK</strong>.
• Handling cards/health data: PCI DSS/HIPAA.

<strong>Mapping</strong>: most controls appear in several frameworks. Build one control set and map it to many (crosswalk), to avoid duplicate work.

<strong>Warning</strong>: frameworks are tools, not goals. Checkbox compliance without real risk reduction is "security theater".

<strong>Practice</strong>: take a small business or your home lab and do a mini assessment against CIS IG1.`,
      memory: 'CSF = the map for executives (six functions: Govern, Identify, Protect, Detect, Respond, Recover). CIS = the to-do list. ISO 27001 = the certified management system. ATT&CK = the attacker playbook.',
      examTip: 'NIST CSF 2.0 added a sixth function, Govern. Knowing the six names in order is an easy exam and interview win.',
      facts: ["CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover", "ISO 27001 = ISMS", "CIS Controls: 18, with IG1 to IG3", "800-53 = control catalog", "ATT&CK = adversary behaviors", "Frameworks are tools, not goals"]
    },
    {
      id: 'threat-modeling', title: 'Threat Modeling: STRIDE and Data Flow Diagrams', tags: ['arch', 'sec'],
      chain: ["What are we building?", "What can go wrong?", "What will we do about it?", "Did we do a good job?", "Do it early and repeat"],
      blurb: 'The cheapest security work you will ever do: sketch the system on a whiteboard and ask how an attacker would abuse each part, before any code exists.',
      detail: `<strong>Four questions</strong> (Adam Shostack):
1. <strong>What are we working on?</strong> Model the system.
2. <strong>What can go wrong?</strong> Find threats.
3. <strong>What are we going to do about it?</strong> Mitigate, accept, transfer, avoid.
4. <strong>Did we do a good enough job?</strong> Validate.

<strong>Step 1: Data flow diagram (DFD)</strong>
• <strong>External entities</strong> (users, other systems), <strong>processes</strong> (code), <strong>data stores</strong> (databases), <strong>data flows</strong> (arrows).
• <strong>Trust boundaries</strong>: lines where trust level changes (internet to server, app to database, user to admin). <strong>Most threats appear where data crosses a trust boundary.</strong>

<strong>Step 2: STRIDE</strong> (threat categories, each violates a security property):
• <strong>S</strong>poofing (pretending to be someone/something) violates <strong>authentication</strong>.
• <strong>T</strong>ampering (changing data) violates <strong>integrity</strong>.
• <strong>R</strong>epudiation (denying an action) violates <strong>non-repudiation</strong>.
• <strong>I</strong>nformation disclosure (leaks) violates <strong>confidentiality</strong>.
• <strong>D</strong>enial of service violates <strong>availability</strong>.
• <strong>E</strong>levation of privilege violates <strong>authorization</strong>.
For each DFD element, ask which STRIDE categories apply.

<strong>Step 3: Mitigations</strong>
• Spoofing: strong authentication, MFA, certificates.
• Tampering: integrity checks, signatures, access control, TLS.
• Repudiation: audit logs, signed actions, time sync.
• Information disclosure: encryption, access control, minimize data.
• DoS: rate limits, redundancy, scaling, quotas.
• Elevation: least privilege, input validation, sandboxing.

<strong>Rating risk</strong>: DREAD (older), CVSS, or simple likelihood x impact. Prioritize.

<strong>Other methods</strong>: <strong>PASTA</strong> (risk-centric, seven stages), <strong>LINDDUN</strong> (privacy threats), <strong>attack trees</strong> (goal at the root, ways to achieve it as branches), <strong>kill chain / ATT&CK</strong> mapping, <strong>abuse cases</strong>.

<strong>Example: a BCI headband app</strong>
• Components: headband (BLE), phone app, cloud storage.
• Trust boundaries: headband to phone, phone to cloud.
• Spoofing: fake headband pairs with the app. Tampering: modified signal data. Information disclosure: brain data intercepted over BLE or leaked from the cloud. DoS: draining the battery by repeated connections. Elevation: app obtains excessive permissions.
• Mitigations: BLE pairing with authentication and encryption, signed firmware, encrypted storage, minimal cloud data, rate limiting.

<strong>Tools</strong>: whiteboard, draw.io, OWASP Threat Dragon, Microsoft Threat Modeling Tool, IriusRisk.

<strong>Habits</strong>: involve developers, keep sessions short (60 to 90 minutes), record threats as tickets, revisit when design changes, and keep the model in version control.`,
      memory: 'STRIDE: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege. Each letter attacks one security property.',
      examTip: 'Look for trust boundaries first. Every arrow that crosses one deserves a STRIDE check. That is where most real flaws hide.',
      facts: ["4 questions: build, wrong, do, verify", "DFD with trust boundaries", "STRIDE categories", "Mitigate by category", "PASTA, LINDDUN, attack trees", "Model early and revisit"]
    },
    {
      id: 'secure-design-principles', title: 'Secure Design Principles', tags: ['arch'],
      chain: ["Least privilege", "Separation of duties", "Fail securely", "Keep it simple", "Do not trust, always check"],
      blurb: 'The timeless rules that good designers follow. Many were written in 1975 and still apply to cloud, AI and wearables.',
      detail: `Classic principles (Saltzer and Schroeder, 1975, and later additions):

1. <strong>Least privilege</strong>: minimum access for the minimum time.
2. <strong>Separation of duties</strong>: no single person or component controls a critical process end to end.
3. <strong>Defense in depth</strong>: multiple independent layers.
4. <strong>Fail-safe defaults / fail securely</strong>: deny by default, and when something breaks, fail into a safe state (error handling must not skip checks).
5. <strong>Economy of mechanism (keep it simple)</strong>: complexity breeds bugs. Smaller, simpler components are easier to verify.
6. <strong>Complete mediation</strong>: check authorization on EVERY access, not just the first one. (Do not cache permissions blindly.)
7. <strong>Open design</strong> (Kerckhoffs): security should not depend on secret design. The key is secret, the algorithm is not.
8. <strong>Least common mechanism</strong>: avoid shared components that create unexpected channels between users.
9. <strong>Psychological acceptability</strong>: security must be usable, or people will bypass it.
10. <strong>Zero trust / never trust input</strong>: validate everything at boundaries.
11. <strong>Minimize attack surface</strong>: fewer features, ports, privileges, dependencies.
12. <strong>Secure by default, secure by design</strong>: safe settings out of the box (no default passwords).
13. <strong>Compartmentalization / isolation</strong>: limit blast radius (containers, VMs, segmentation).
14. <strong>Auditability / accountability</strong>: log meaningful actions.
15. <strong>Privacy by design</strong>: collect little, keep briefly, protect strongly.
16. <strong>Assume breach</strong>: plan detection and recovery.

<strong>Application to a real case: a wearable biosignal device</strong>
• Least privilege: app only requests Bluetooth, not contacts.
• Fail secure: if signature check on firmware fails, refuse update.
• Minimize surface: only expose the services needed, disable debug ports in production.
• Open design: standard, reviewed crypto, no home-made ciphers.
• Privacy by design: process EEG on the device when possible, upload only aggregates with consent.
• Secure by default: unique per-device keys, no shared default PIN.

<strong>Anti-patterns</strong>: security through obscurity, hardcoded secrets, one shared admin account, "we will add security later", unbounded trust of internal networks, implicit allow rules, giant monolithic components with all privileges.

<strong>Trade-offs</strong>: security vs usability vs cost vs speed. Document decisions and risk acceptance.

<strong>Usable security</strong>: friction at the right places (step-up authentication for risky actions), none elsewhere.

<strong>Checklist for design reviews</strong>: what is the most sensitive asset? who can touch it? what fails if X is compromised? what is logged? how do we recover?`,
      memory: 'Least privilege, deny by default, keep it simple, check every time, assume breach. If a design breaks four of those five, rewrite it.',
      examTip: 'When two designs both "work", pick the one with the smaller attack surface and fewer privileges. Simplicity is a security feature.',
      facts: ["Least privilege", "Fail-safe defaults", "Complete mediation", "Open design (Kerckhoffs)", "Minimize attack surface", "Secure by default"]
    },
    {
      id: 'zero-trust-architecture', title: 'Zero Trust Architecture', tags: ['arch'],
      chain: ["Perimeter trust is gone", "Verify identity and device", "Authorize per request", "Microsegment", "Monitor continuously"],
      blurb: 'Goodbye castle-and-moat. In a world of cloud apps, remote work and phones, the network location tells you nothing about trust.',
      detail: `<strong>Zero trust</strong> (NIST SP 800-207): "never trust, always verify". No implicit trust based on network location or ownership.

<strong>Core tenets</strong> (paraphrased)
1. All data sources and computing services are <strong>resources</strong>.
2. All communication is <strong>secured</strong> regardless of network location.
3. Access is granted <strong>per session</strong> and per resource.
4. Access is determined by <strong>dynamic policy</strong>: identity, device health, location, behavior, data sensitivity.
5. The organization monitors <strong>device integrity and posture</strong>.
6. Authentication and authorization are <strong>strictly enforced</strong> before access, and re-evaluated.
7. Collect telemetry to <strong>improve policy</strong>.

<strong>Components</strong>
• <strong>Policy Decision Point</strong> (engine + administrator) and <strong>Policy Enforcement Point</strong> (the gate in front of the resource).
• <strong>Identity provider</strong> with strong MFA (passkeys).
• <strong>Device trust</strong>: managed, patched, encrypted (MDM/EDR signals).
• <strong>Microsegmentation</strong> and software-defined perimeters.
• <strong>ZTNA</strong> (zero trust network access) instead of broad VPN.
• <strong>Continuous monitoring</strong>, SIEM/XDR.
• <strong>Data-centric</strong> controls: classification, encryption, DLP.

<strong>Journey (practical steps)</strong>
1. Inventory assets, identities, data flows.
2. Strengthen identity: MFA, SSO, remove standing admin rights.
3. Device posture checks.
4. Protect the most critical apps first (crown jewels).
5. Segment networks and restrict east-west traffic.
6. Replace flat VPN access with per-app access.
7. Log, analyze and automate response.
8. Iterate. It is a program, not a product.

<strong>Benefits</strong>: smaller blast radius, better visibility, fits cloud and remote work.
<strong>Challenges</strong>: legacy systems, cost, complexity, user friction, culture, incomplete inventories.

<strong>Zero trust for devices and IoT</strong>: every sensor or headband gets its own identity and certificate, minimal network access, signed updates, and anomaly monitoring.

<strong>Common mistakes</strong>: buying a "zero trust product" and stopping, ignoring identity hygiene, forgetting service accounts and machine-to-machine traffic, or not measuring.

<strong>Related</strong>: Google's BeyondCorp, CISA's Zero Trust Maturity Model (identity, devices, networks, applications, data pillars).

<strong>Exam angle</strong>: zero trust = continuous verification, least privilege, microsegmentation, assume breach.`,
      memory: 'Old model: guard at the castle gate, free roaming inside. Zero trust: a guard at EVERY door inside, and the badge is checked each time.',
      examTip: 'Zero trust is an architecture and a mindset. If a question lists "implicit trust based on network location", that is the thing zero trust removes.',
      facts: ["NIST SP 800-207", "Policy decision and enforcement points", "Per-session, per-resource access", "ZTNA replaces broad VPN", "Device posture matters", "It is a program, not a product"]
    },
    {
      id: 'cloud-security-architecture', title: 'Cloud Security Architecture', tags: ['arch', 'sec'],
      chain: ["Landing zone sets guardrails", "Identity is the perimeter", "Network design: private by default", "Encrypt and manage keys", "Log and automate"],
      blurb: 'Designing the cloud environment so that mistakes are hard to make and easy to spot.',
      detail: `<strong>Landing zone</strong>: a pre-built, governed cloud foundation: account/subscription structure, networking, identity, logging and baseline policies. Teams build inside the guardrails.

<strong>Account/organization structure</strong>
• Separate environments (prod, dev, test) and sensitive workloads into different accounts/subscriptions/projects. Blast-radius control.
• A central <strong>security/logging</strong> account that workloads cannot modify.
• <strong>Organization policies / SCPs</strong> that prevent dangerous actions (disable logging, create public buckets, use unapproved regions).

<strong>Identity</strong>
• Central identity provider with MFA and SSO. No long-lived access keys for humans. Use roles and short-lived credentials.
• Least-privilege IAM, permission boundaries, regular review (tools show unused permissions).
• Workload identity (roles for services) instead of embedded keys. Secrets in a secrets manager.
• Break-glass admin account, sealed and monitored.

<strong>Network</strong>
• Private subnets for workloads. Public exposure only through controlled entry points (load balancers, WAF, API gateways, CDN).
• Security groups tight, no admin ports open to the internet. Private endpoints for platform services.
• Egress control and DNS filtering. Hub-and-spoke or transit gateway design with inspection.
• Segmentation between tiers.

<strong>Data</strong>
• Encrypt at rest and in transit. Customer-managed keys for sensitive data (KMS/HSM), key rotation and access separation.
• Block public access to storage by default, versioning, object lock for backups (ransomware resilience).
• Data classification tags with policy enforcement.

<strong>Detection and response</strong>
• Centralized logs (audit logs, flow logs, DNS logs) with alerts. Threat detection services. CSPM for drift and misconfigurations.
• Playbooks and automated remediation (revert public bucket).

<strong>Workloads</strong>
• Hardened images, patching, container scanning, minimal base images, runtime protection, admission policies in Kubernetes.
• <strong>Infrastructure as Code</strong> with policy-as-code scanning before deploy. Immutable infrastructure.

<strong>Resilience</strong>: multi-AZ, tested backups, cross-region copies for critical data, runbooks.

<strong>Governance</strong>: tagging, cost visibility (security issues sometimes appear as odd bills, like crypto-mining), compliance mapping, shared-responsibility documentation.

<strong>Multi-cloud</strong>: common identity and logging, consistent policy, but beware complexity.

<strong>Common anti-patterns</strong>: one giant account, root keys in use, wide-open security groups, secrets in code, no central logging, manual console changes without tracking.

<strong>Design checklist</strong>: who can change what, how would we know, how would we recover, what is the blast radius.`,
      memory: 'Guardrails first (landing zone), identity as the new perimeter, private by default, encrypt everything, log everything, automate the repairs.',
      examTip: 'Use short-lived role credentials and a secrets manager. Long-lived keys in code are the most frequent cause of cloud account takeovers.',
      facts: ["Landing zone with guardrails", "Separate accounts for environments", "Identity is the perimeter", "Private subnets by default", "Policy-as-code in CI", "Central immutable logging"]
    },
    {
      id: 'secure-sdlc-devsecops', title: 'Secure SDLC and DevSecOps', tags: ['arch', 'sec'],
      chain: ["Shift security left", "Threat model early", "Scan code, deps, images", "Protect the pipeline", "Monitor after release"],
      blurb: 'Fixing a bug in design costs a coffee. In production it costs a weekend. Build security into the pipeline, not onto the end.',
      detail: `<strong>Secure software development lifecycle (SSDLC)</strong>: security activities at every phase.
1. <strong>Requirements</strong>: security and privacy requirements, abuse cases.
2. <strong>Design</strong>: threat modeling, secure patterns, architecture review.
3. <strong>Development</strong>: secure coding standards, peer review, IDE linting, secret scanning, training.
4. <strong>Testing</strong>: automated security tests, pentest.
5. <strong>Release/deploy</strong>: signed artifacts, hardened config, change control.
6. <strong>Operate</strong>: monitoring, patching, incident response, vulnerability management.
7. <strong>Retire</strong>: data disposal, decommission.

<strong>DevSecOps</strong>: security automated into CI/CD, shared responsibility, fast feedback ("shift left").

<strong>Pipeline checks</strong>
• <strong>Secrets scanning</strong> (pre-commit and in CI): API keys, passwords, tokens. Revoke leaked ones immediately.
• <strong>SAST</strong> (static analysis): finds code issues without running it (injection patterns, unsafe functions).
• <strong>SCA</strong> (software composition analysis): vulnerable dependencies and license risks. Dependabot, Renovate, Snyk, Trivy.
• <strong>DAST</strong>: tests the running app (ZAP, Burp).
• <strong>IAST</strong>, <strong>fuzzing</strong>.
• <strong>Container and image scanning</strong>, <strong>IaC scanning</strong> (Terraform, Kubernetes manifests).
• <strong>Unit/integration tests for security</strong> (authorization checks, input validation).
• <strong>Quality gates</strong>: fail the build on critical issues, with an exception process.

<strong>Software supply chain security</strong>
• <strong>SBOM</strong> (software bill of materials): list of components, to find out fast if you use a vulnerable one (Log4Shell, December 2021, hit countless products).
• <strong>Pin dependencies</strong>, use lock files, private registries, verify hashes/signatures.
• <strong>Provenance and signing</strong> (Sigstore, SLSA framework). Reproducible builds where possible.
• <strong>Protect CI/CD</strong>: least-privilege runners, short-lived credentials, protected branches, required reviews, no secrets in logs. Attacks on build systems (SolarWinds, 2020) inject malware into trusted updates.
• Typosquatting and dependency confusion in package managers.

<strong>Secure coding basics</strong>: validate input, encode output, parameterize queries, use vetted crypto libraries, handle errors safely, avoid hardcoded secrets, least privilege, memory-safe languages where possible. Use OWASP cheat sheets and ASVS.

<strong>Code review</strong>: security checklist, second pair of eyes for risky areas (auth, crypto, deserialization).

<strong>Measure</strong>: time to fix, number of open criticals, coverage of scanning, escaped defects, training completion.

<strong>Culture</strong>: security champions in each team, blameless postmortems, make the secure path the easy path (templates, libraries, paved roads).

<strong>For embedded and wearable firmware</strong> (Circuit course): signed updates, secure boot, locked debug ports, per-device keys.`,
      memory: 'Shift left: find the bug when it is a sentence in a design doc, not a headline in the news.',
      examTip: 'An SBOM tells you WHAT you are running. When the next Log4Shell hits, that list is what turns a week of panic into an afternoon of patching.',
      facts: ["Shift left", "SAST, DAST, SCA", "SBOM lists components", "Secret scanning in CI", "Sign builds and verify provenance", "Protect the pipeline itself"]
    },
    {
      id: 'iam-pam-architecture', title: 'Identity Architecture and Privileged Access', tags: ['arch', 'sec'],
      chain: ["Central identity provider", "Federation and SSO", "Privileged accounts are crown jewels", "Vault and time-box admin access", "Review, recertify, remove"],
      blurb: 'Identity is the new perimeter. The people (and machines) who can do the most damage deserve the strongest protection.',
      detail: `<strong>Target architecture</strong>
• A single authoritative <strong>identity provider (IdP)</strong> (Entra ID, Okta, Google, Keycloak...) with HR as the source of truth for joiners/movers/leavers.
• <strong>SSO + MFA</strong> for everything possible, phishing-resistant for admins and sensitive apps.
• <strong>Federation</strong> (SAML/OIDC) with SaaS and cloud providers. <strong>SCIM</strong> for automated provisioning.
• <strong>Conditional access</strong>: decisions using user, device, location, risk.
• <strong>Machine identities</strong>: certificates, workload identity, short-lived tokens. Service accounts need owners and rotation.
• <strong>Customer identity (CIAM)</strong> separate from workforce identity.

<strong>Privileged access management (PAM)</strong>
• Inventory all <strong>privileged accounts</strong> (domain admins, root, cloud admins, database admins, service accounts, API keys).
• <strong>Separate</strong> admin accounts from everyday accounts. <strong>Tiered administration</strong>: Tier 0 (identity systems) never logs in to lower-tier machines.
• <strong>Vault</strong> credentials, <strong>check-out</strong> with approval, <strong>rotate</strong> after use, <strong>record sessions</strong>.
• <strong>Just-in-time (JIT)</strong> elevation, <strong>just-enough access</strong>, no standing admin rights.
• <strong>Privileged access workstations</strong> for admin work.
• <strong>Break-glass</strong> accounts with alerts when used.
• <strong>Local admin password management</strong> (LAPS) so every machine has a unique password (stops lateral movement with a shared one).

<strong>Governance</strong>
• <strong>Joiner-Mover-Leaver</strong> automation. Remove access promptly.
• <strong>Access reviews / recertification</strong> by managers and owners at least quarterly for sensitive roles.
• <strong>Segregation of duties</strong> rules (conflicting permissions).
• <strong>Role design</strong>: roles mapped to jobs, not to individuals. Avoid role explosion.

<strong>Authentication strategy</strong>: passkeys/FIDO2 for staff, retire passwords and SMS where possible, protect recovery flows, monitor risky sign-ins.

<strong>Detect identity attacks</strong>: impossible travel, MFA fatigue spikes, new device + new location, abnormal token use, mass access to files, new admin role assignments, Kerberoasting patterns, golden/silver ticket indicators.

<strong>Cloud identity specifics</strong>: avoid root accounts, use roles and permission boundaries, review unused permissions, restrict who can create access keys, enforce MFA, protect federated trust relationships.

<strong>Measure</strong>: percent of accounts with MFA, number of standing admins, time to deprovision, stale accounts, privileged sessions recorded.

<strong>Biggest wins in order</strong>: MFA everywhere, remove standing admin, automate offboarding, centralize logging of identity events, protect the IdP itself like the crown jewel it is.`,
      memory: 'Admin keys: few, vaulted, time-limited, watched. A shared, permanent root password is a bomb with a long fuse.',
      examTip: 'Compromise of the identity provider is a "game over" scenario for many organizations. Protect and monitor it more than anything else.',
      facts: ["IdP + SSO + MFA", "JIT and no standing admin", "Vault and rotate privileged credentials", "LAPS for unique local admin passwords", "Joiner-mover-leaver automation", "Review access regularly"]
    },
    {
      id: 'resilient-risk-architecture', title: 'Risk-Driven Architecture and Resilience', tags: ['arch', 'sec'],
      chain: ["Know the crown jewels", "Business impact analysis", "Design controls to match risk", "Plan for failure", "Test with exercises"],
      blurb: 'Security spending should follow risk, not fear or fashion. And the best architectures assume that something will break, and plan the recovery.',
      detail: `<strong>Start with the business</strong>
• What does the organization do, and what would hurt most if it stopped or leaked? Identify <strong>crown jewels</strong> (key data, systems, processes).
• <strong>Business impact analysis (BIA)</strong>: for each process, the cost of downtime per hour, regulatory duties, dependencies, <strong>RTO/RPO</strong>.

<strong>Threat-informed risk</strong>
• Who are the likely adversaries and what do they want (ransomware crews, fraudsters, insiders)?
• Map likely attack paths (ATT&CK) to your architecture. Where are the gaps?
• Rate risk with likelihood x impact (quantitative where possible: ALE, or FAIR methodology) and prioritize.
• Choose <strong>risk treatments</strong>: mitigate, transfer, avoid, accept, with owners and dates.

<strong>Control selection logic</strong>
• Preventive controls for the most likely and most damaging paths.
• Detective controls where prevention is not feasible.
• Corrective/recovery for what you cannot prevent.
• Balance cost: a 1,000,000 asset does not justify a 5,000,000 control.
• Prefer controls that reduce many risks at once (MFA, segmentation, patching, backups, logging).

<strong>Design for resilience</strong>
• Eliminate <strong>single points of failure</strong>. Redundancy at the right layer (zones, regions, providers).
• <strong>Graceful degradation</strong>: core functions keep working when parts fail.
• <strong>Immutable, offline backups</strong> and regularly tested restores.
• <strong>Blast-radius limits</strong>: segmentation, separate accounts, rate limits, circuit breakers.
• <strong>Observability</strong>: logs, metrics, traces that make failures visible quickly.
• <strong>Runbooks</strong> and <strong>on-call</strong> that people know.
• <strong>Chaos engineering</strong> and failure drills (carefully): practice failure before it happens.

<strong>Exercises</strong>
• <strong>Tabletop</strong>: a facilitated discussion of a scenario (ransomware on Friday evening). Who decides? Who calls whom? Where are the backups?
• <strong>Technical drills</strong>: restore tests, failover tests, red/purple team.
• Record gaps, assign actions, retest.

<strong>Metrics that matter</strong>
• Mean time to detect and respond. Backup restore success rate and time. Percent of critical assets with owners and monitoring. Patch latency for exploited vulnerabilities. Phishing report rate. Open high risks past due.
Avoid vanity metrics (number of blocked attacks).

<strong>Residual risk and exceptions</strong>: document who accepted what, why, and when it will be reviewed.

<strong>Roadmap thinking</strong>: Now (quick wins: MFA, patching, backups), Next (segmentation, logging, IAM cleanup), Later (zero trust maturity, automation).

<strong>Link to this suite</strong>: probability and expected value (Math), redundancy and majority voting (Acheron in BioChem course), and risk in a BCI wearable (privacy, safety).`,
      memory: 'Protect what matters most, in proportion to the risk, and rehearse the day it goes wrong. A plan nobody practiced is a hope.',
      examTip: 'Never present risk as a list of scary things. Present it as likelihood, impact, options and a recommendation tied to business goals.',
      facts: ["Crown jewels first", "BIA gives RTO and RPO", "Quantify risk where possible (ALE, FAIR)", "Remove single points of failure", "Tabletop exercises", "Metrics: detect, respond, restore"]
    },
    {
      id: 'security-communication-docs', title: 'Architecture Documentation and Communicating Risk', tags: ['arch'],
      chain: ["Draw the system clearly", "Record decisions", "Tailor to the audience", "Explain options and trade-offs", "Build a portfolio"],
      blurb: 'An architect who cannot explain the design is just a person with opinions. Diagrams, decision records and clear writing are the real tools.',
      detail: `<strong>Diagrams that earn their keep</strong>
• <strong>Context diagram</strong>: system and the outside world.
• <strong>Network/zone diagram</strong>: segments, firewalls, flows, trust boundaries.
• <strong>Data flow diagram</strong>: where sensitive data goes (and is stored/encrypted).
• <strong>Identity and access diagram</strong>.
• <strong>Sequence diagram</strong> for auth flows.
• <strong>Deployment diagram</strong> (cloud accounts, regions).
Use consistent symbols (C4 model, UML, ArchiMate), label protocols and ports, mark trust boundaries, show what is encrypted. Keep each diagram to one idea, readable in 30 seconds.

<strong>Documents</strong>
• <strong>Architecture decision records (ADRs)</strong>: short notes: context, options considered, decision, consequences. Future teams will thank you.
• <strong>Security requirements</strong> and <strong>control mappings</strong>.
• <strong>Threat model</strong> and <strong>risk register entries</strong>.
• <strong>Reference architectures</strong> and <strong>patterns</strong> (the paved road).
• <strong>Runbooks</strong> and <strong>standards</strong>.
• <strong>Exception requests</strong> with compensating controls and expiry dates.

<strong>Communicating with audiences</strong>
• <strong>Executives/board</strong>: business impact in money, time, reputation, regulation. A few clear options, one recommendation. No jargon. Show trends and progress against a framework (like NIST CSF).
• <strong>Engineers</strong>: concrete requirements, examples, templates, and why. Offer help and tooling, not only rules.
• <strong>Auditors</strong>: evidence, mapping to controls.
• <strong>Customers</strong>: honest, plain-language security overviews.

<strong>Risk communication formula</strong>: situation, risk (likelihood and impact), options (with cost/effort), recommendation, decision needed and by when.
Example: "Our customer database is reachable from the whole corporate network. A compromised laptop could expose 2 million records (impact: about 4 million in fines and notification costs). Option A: segment (3 weeks, medium cost). Option B: add monitoring only (1 week, low cost, detection but no prevention). I recommend A, with B as a bridge. Decision needed by the 15th."

<strong>Handling "no"</strong>: say "not like that, but here is a safe way to reach the goal". Be a partner, not a gatekeeper.

<strong>Soft skills</strong>: listen first, learn the business, build relationships, admit uncertainty, document agreements, follow up.

<strong>Portfolio ideas (to build and show)</strong>
• A diagrammed home-lab architecture with segmentation, SIEM and write-up.
• A threat model of an app (for example a BCI headband plus phone app plus cloud).
• A cloud landing zone design with IaC and policy-as-code.
• A small ADR set with trade-offs.
• Blog posts or talks explaining concepts simply (the gossip style works).
• Contributions to open-source security tools.

<strong>Continuing education</strong>: follow NIST, CISA, OWASP, vendor security blogs, breach reports (Verizon DBIR), threat reports, conferences (local BSides are friendly), and keep this course's Quick Reference handy.

<strong>Final thought</strong>: great security architecture is invisible when it works, and obvious when it is missing. Learn to make the safe path the easy path.`,
      memory: 'Draw it, decide it, explain it. If a diagram needs a legend longer than the diagram, it is too complicated.',
      examTip: 'Lead with the decision you need, then the reasons. Executives read the first two lines and decide whether the rest matters.',
      facts: ["Context, network, data flow, identity diagrams", "ADRs record decisions", "Tailor to the audience", "Options plus recommendation", "Say how to do it safely", "Build a visible portfolio"]
    }
  ]
},
{
  id: 'crypto', icon: '🔑', title: 'Cryptography',
  subtitle: 'Secrets, signatures and trust. How math keeps data private, authentic and unaltered.',
  concepts: [
    {
      id: 'crypto-goals-terms', title: 'Cryptography Goals and Vocabulary', tags: ['crypto'],
      chain: ["Hide it (confidentiality)", "Prove it is unchanged (integrity)", "Prove who sent it (authenticity)", "Cannot deny it (non-repudiation)", "Keys are the secret, not the algorithm"],
      blurb: 'Cryptography is the toolbox that turns the CIA triad into math. Four promises, a handful of building blocks, and one golden rule.',
      detail: `<strong>What crypto provides</strong>
• <strong>Confidentiality</strong>: encryption.
• <strong>Integrity</strong>: hashes, MACs, signatures.
• <strong>Authentication</strong>: MACs, signatures, certificates.
• <strong>Non-repudiation</strong>: digital signatures (the signer cannot deny).

<strong>Vocabulary</strong>
• <strong>Plaintext</strong>: readable data. <strong>Ciphertext</strong>: scrambled output. <strong>Cipher</strong>: the algorithm. <strong>Key</strong>: the secret parameter. <strong>Encrypt/decrypt</strong>.
• <strong>Symmetric</strong>: same key encrypts and decrypts (fast, bulk data).
• <strong>Asymmetric</strong>: public/private key pair (key exchange, signatures).
• <strong>Hash</strong>: one-way fingerprint.
• <strong>Nonce / IV</strong>: a number used once so identical messages produce different ciphertext.
• <strong>Salt</strong>: random data added before hashing passwords.
• <strong>Key exchange</strong>: agreeing a shared secret over an open channel.

<strong>Kerckhoffs's principle</strong> (1883): a system should be secure even if everything about it except the key is public. So use standard, public, heavily reviewed algorithms. <strong>Never invent your own crypto.</strong>

<strong>Security strength</strong> is measured in <strong>bits</strong>: an n-bit key means about 2^n work for brute force. 128 bits (2^128, about 3.4 x 10^38) is infeasible for brute force. See the Math course for entropy and powers of two.

<strong>Kinds of attacks</strong>: brute force, <strong>known-plaintext</strong>, <strong>chosen-plaintext</strong>, <strong>side channels</strong> (timing, power, cache), <strong>implementation flaws</strong> (the real-world favorite), <strong>downgrade attacks</strong>, <strong>man-in-the-middle</strong>.

<strong>In practice</strong>: nearly everything uses a <strong>hybrid</strong> design. Asymmetric crypto agrees on a key, then symmetric crypto encrypts the data quickly. That is HTTPS in one sentence.

<strong>Where crypto appears</strong>: HTTPS/TLS, Wi-Fi (WPA2/3), disk encryption, messaging (Signal), VPNs, password storage, software updates (signatures), cryptocurrencies, DNSSEC, SSH, email (PGP, S/MIME), code signing, tokens (JWT).

<strong>Rule of thumb</strong>: use well-known libraries (libsodium, OpenSSL, platform APIs), with safe defaults, and focus on key management.

<strong>Cryptography is not</strong>: security by itself. Strong encryption with a weak password, stolen keys or a phished user is not strong.

<strong>Also called</strong>: cryptology = cryptography (making) + cryptanalysis (breaking).`,
      memory: 'Four promises: Hide it, Prove it is unchanged, Prove who sent it, Cannot deny it. Algorithm public, key secret.',
      examTip: 'Kerckhoffs: secrecy lives in the key. If a vendor says their algorithm is "secret and proprietary", treat it as a red flag, not a feature.',
      facts: ["Confidentiality, integrity, authenticity, non-repudiation", "Symmetric vs asymmetric", "Kerckhoffs's principle", "128-bit keys are infeasible to brute force", "Hybrid encryption in practice", "Never roll your own crypto"]
    },
    {
      id: 'symmetric-aes', title: 'Symmetric Encryption and AES', tags: ['crypto'],
      chain: ["One shared key", "Block ciphers: AES", "128, 192 or 256-bit keys", "Modes decide safety", "GCM encrypts and authenticates"],
      blurb: 'The fast workhorse. AES secures nearly everything you do online, as long as you pick the right mode and never reuse a nonce.',
      detail: `<strong>Symmetric</strong>: the same key encrypts and decrypts. Fast (hardware support, billions of bytes per second). Problem: how to share the key safely (solved by asymmetric key exchange).

<strong>AES (Advanced Encryption Standard)</strong>, chosen by NIST in 2001 (Rijndael):
• <strong>Block cipher</strong>: works on <strong>128-bit (16-byte) blocks</strong>.
• Key sizes <strong>128, 192, 256</strong> bits. 10, 12, 14 rounds respectively.
• No practical attack is known against full AES. AES-128 is fine for most uses, AES-256 for long-term and "post-quantum" margin.

<strong>Modes of operation</strong> (how to encrypt more than one block):
• <strong>ECB</strong>: encrypts each block separately. <strong>Never use</strong>: identical plaintext blocks give identical ciphertext blocks, leaking patterns (the famous ECB penguin picture still shows the penguin).
• <strong>CBC</strong>: chains blocks with a random IV. Needs padding, and does not authenticate (padding-oracle attacks).
• <strong>CTR</strong>: turns AES into a stream cipher with a counter. Fast, needs unique nonces, no authentication.
• <strong>GCM</strong> (Galois/Counter Mode): <strong>authenticated encryption (AEAD)</strong>: encrypts AND detects tampering with an authentication tag. <strong>The modern default</strong> (TLS 1.3, many APIs). <strong>Critical rule: never reuse a nonce with the same key</strong>, it can leak the key's authentication secrets and plaintext relationships.
• <strong>ChaCha20-Poly1305</strong>: another AEAD, fast in software, common on phones (also in TLS 1.3, WireGuard).
• <strong>XTS</strong>: for disk encryption.

<strong>Stream ciphers</strong>: encrypt byte by byte using a keystream (ChaCha20). RC4 is broken (do not use).

<strong>Old ciphers to avoid</strong>: DES (56-bit key, broken by brute force, 1990s), 3DES (deprecated), RC4, Blowfish for new designs.

<strong>Key and IV handling</strong>: generate keys with a cryptographically secure random generator. Store them in a KMS/HSM. Different keys for different purposes. Rotate.

<strong>Why encryption alone is not enough</strong>: without authentication, an attacker can flip bits in the ciphertext and change the plaintext predictably. Always use <strong>AEAD</strong> (GCM or ChaCha20-Poly1305).

<strong>Use</strong>: disk encryption (BitLocker, FileVault, LUKS), Wi-Fi (WPA2 CCMP is AES), TLS data, database encryption, file encryption tools.

<strong>Back-of-envelope</strong>: brute-forcing a 128-bit key at 10^12 guesses per second would need about 10^19 years, about a billion times the age of the universe.

<strong>Code advice</strong>: use high-level libraries (libsodium's secretbox, Python's cryptography library Fernet/AESGCM) so you never touch modes and padding directly.`,
      memory: 'AES = the standard lock. The mode is how you use the lock on a long message. ECB = a lock that leaves the same shape for the same data (bad). GCM = lock + tamper seal (good).',
      examTip: 'If you see "AES-ECB", something is wrong. If you see "AES-GCM" with a random unique nonce per message, that is the healthy default.',
      facts: ["AES: 128-bit blocks", "Keys 128/192/256 bits", "ECB leaks patterns", "GCM is authenticated", "Never reuse a nonce", "DES and RC4 are broken"]
    },
    {
      id: 'asymmetric-rsa-ecc', title: 'Asymmetric Crypto: RSA, ECC and Key Exchange', tags: ['crypto'],
      chain: ["Public key locks, private key unlocks", "RSA uses big primes", "ECC gets the same strength with smaller keys", "Diffie-Hellman agrees a secret", "Used for keys and signatures, not bulk data"],
      blurb: 'Two keys that are mathematically linked: share one with the world, keep the other secret. This idea made the internet possible.',
      detail: `<strong>Asymmetric (public-key)</strong> cryptography: a <strong>public key</strong> (shareable) and a <strong>private key</strong> (secret).
• <strong>Encryption</strong>: encrypt with the recipient's public key, only their private key decrypts.
• <strong>Digital signatures</strong>: sign with your private key, anyone verifies with your public key.
• Much slower than symmetric, so used for small things: <strong>agreeing keys</strong> and <strong>signing</strong>.

<strong>RSA</strong> (1977): security from the difficulty of <strong>factoring</strong> the product of two huge primes (see the toy example in the Math course).
• Key sizes: <strong>2048 bits</strong> minimum today, 3072 or 4096 for long-term.
• Must be used with proper padding (OAEP for encryption, PSS for signatures). "Textbook RSA" is insecure.

<strong>Elliptic curve cryptography (ECC)</strong>: security from the <strong>elliptic curve discrete logarithm</strong> problem.
• Much smaller keys for the same strength: <strong>256-bit ECC is about as strong as 3072-bit RSA</strong>. Faster, smaller certificates, better for phones and IoT.
• Names: <strong>ECDSA</strong> and <strong>EdDSA (Ed25519)</strong> for signatures, <strong>ECDH / X25519</strong> for key exchange. Curves: P-256, Curve25519.

<strong>Diffie-Hellman (DH/ECDH)</strong> key exchange: two parties each generate secrets, exchange public values, and both compute the same shared secret, while an eavesdropper who sees the public values cannot. Used in TLS, SSH, VPNs, Signal.
• <strong>Ephemeral</strong> versions (DHE/ECDHE) give <strong>forward secrecy</strong>: new temporary keys per session, so stealing a server's long-term key later cannot decrypt recorded old traffic.
• Plain DH is unauthenticated: a man-in-the-middle can sit between. Fix: authenticate the exchange with signatures/certificates.

<strong>Equivalent strengths (approx., NIST)</strong>
• 112-bit security: RSA 2048. 128-bit: RSA 3072, ECC 256. 192-bit: RSA 7680, ECC 384. 256-bit: RSA 15360, ECC 521.

<strong>Typical uses</strong>: TLS handshake, SSH keys, code signing, email signing, JWT signatures, cryptocurrency wallets, passkeys (FIDO2), software updates.

<strong>Threat to be aware of</strong>: a large quantum computer running Shor's algorithm would break RSA and ECC. That is why post-quantum algorithms are being deployed (see later concept).

<strong>Practice</strong>: <code>ssh-keygen -t ed25519</code> creates a modern key pair. Keep the private key protected with a passphrase and permissions 600.

<strong>Mistakes</strong>: reusing keys across systems, short keys, trusting a public key without verifying it (that is what certificates are for), weak randomness, no padding.`,
      memory: 'Public key = an open padlock you hand out. Private key = the only key that opens it. For signatures it flips: only you can stamp, anyone can check the stamp.',
      examTip: 'Asymmetric for exchanging keys and signing, symmetric for bulk data. Forward secrecy needs ephemeral key exchange (ECDHE).',
      facts: ["Public encrypts, private decrypts", "Sign with private, verify with public", "RSA 2048+ bits", "ECC 256 is about RSA 3072", "ECDHE gives forward secrecy", "Shor breaks RSA and ECC"]
    },
    {
      id: 'hashing', title: 'Hash Functions', tags: ['crypto'],
      chain: ["Any input in", "Fixed-size fingerprint out", "One-way", "Tiny change, totally different hash", "Collisions must be infeasible"],
      blurb: 'A hash is a digital fingerprint: easy to compute, impossible to reverse, and it changes completely if you alter a single bit.',
      detail: `A <strong>cryptographic hash function</strong> maps any data to a fixed-size output (digest).

<strong>Properties</strong>
• <strong>Deterministic</strong>: same input, same hash.
• <strong>Fast to compute</strong>.
• <strong>Pre-image resistance</strong>: cannot find an input from a hash (one-way).
• <strong>Second pre-image resistance</strong>: cannot find a different input with the same hash as a given one.
• <strong>Collision resistance</strong>: cannot find ANY two inputs with the same hash.
• <strong>Avalanche effect</strong>: changing one bit flips about half of the output bits.

<strong>Common functions</strong>
• <strong>MD5</strong> (128-bit): broken (collisions are easy). Do not use for security.
• <strong>SHA-1</strong> (160-bit): broken for collisions (first practical collision 2017). Retired.
• <strong>SHA-2</strong> (SHA-224/256/384/512): secure and widely used. <strong>SHA-256</strong> is the default.
• <strong>SHA-3</strong> (Keccak): a different design, standardized in 2015.
• <strong>BLAKE2/BLAKE3</strong>: very fast modern hashes.

<strong>Uses</strong>
• <strong>File integrity</strong>: compare downloaded file hash with the published one (<code>sha256sum file</code>).
• <strong>Digital signatures</strong> sign the hash of a message.
• <strong>Password storage</strong> (but with slow, salted password hashes, not plain SHA-256).
• <strong>HMAC</strong> (keyed hash for authentication).
• <strong>Blockchain</strong>, Git commit IDs, deduplication, certificate fingerprints, malware IoCs (file hashes), forensic evidence verification.

<strong>The birthday bound</strong>: an n-bit hash has collisions after about 2^(n/2) tries. SHA-256 gives 2^128 collision resistance, still infeasible. MD5's 2^64 is within reach (and has structural weaknesses).

<strong>Length extension</strong>: plain SHA-256(secret + message) is NOT a safe MAC. Use HMAC.

<strong>Hashing is not encryption</strong>: no key, no decryption. (But short or guessable inputs can be brute-forced: hashing the word "password" gives a known hash that attackers have precomputed.)

<strong>Rainbow tables</strong>: precomputed hash lookups defeated by salting.

<strong>Try it</strong>: hash "hello", then "hellp" and see how different the results are.

<strong>Size note</strong>: SHA-256 output is 256 bits = 32 bytes = 64 hex characters.`,
      memory: 'Hash = a blender: easy to blend the fruit into a smoothie, impossible to recover the original fruit from the smoothie, and a different fruit gives a different smoothie.',
      examTip: 'Collision resistance is why MD5 and SHA-1 were retired for signatures, even though no one can "reverse" them. Reversal and collisions are different attacks.',
      facts: ["SHA-256 is 64 hex characters", "MD5 and SHA-1 are broken", "Avalanche effect", "Collision bound about 2^(n/2)", "Hash is one-way, not encryption", "Use HMAC for keyed hashes"]
    },
    {
      id: 'password-hashing-kdf', title: 'Password Hashing and Key Derivation', tags: ['crypto', 'sec'],
      chain: ["Fast hashes help attackers", "Use slow, memory-hard functions", "Add a unique salt", "Argon2, bcrypt, scrypt, PBKDF2", "Tune the cost over time"],
      blurb: 'The rare case where slow is good. If a thief steals your password database, you want every guess to be painfully expensive.',
      detail: `<strong>The problem</strong>: SHA-256 is designed to be FAST. A modern GPU can try billions of SHA-256 or MD5 guesses per second. A stolen database of fast hashes falls quickly.

<strong>The fix: password hashing functions</strong> that are deliberately <strong>slow and memory-hungry</strong>:
• <strong>Argon2id</strong> (winner of the Password Hashing Competition, 2015): memory-hard, the current recommendation.
• <strong>scrypt</strong>: memory-hard.
• <strong>bcrypt</strong> (1999): adjustable cost factor, still widely used and fine. 72-byte input limit.
• <strong>PBKDF2</strong>: iterated HMAC. Standard-compliant (FIPS) but not memory-hard, needs very high iteration counts (hundreds of thousands, per current OWASP guidance).

<strong>Salt</strong>: unique random value (16+ bytes) per password, stored with the hash.
• Defeats <strong>rainbow tables</strong> and precomputation.
• Identical passwords get different hashes, so one cracked password does not reveal others.

<strong>Pepper</strong>: a secret value kept separately from the database (in a KMS/HSM or config). Defense if only the database leaks.

<strong>Choosing cost</strong>: tune so one hash takes roughly 100 to 500 ms on your server. That barely affects a user login but multiplies an attacker's cost enormously: if each guess costs 0.2 s of CPU, a billion guesses = 6 CPU-years.
Increase cost over time as hardware improves. Rehash at next login.

<strong>Math tie</strong>: password entropy plus hash cost sets cracking time. A 40-bit-entropy human password (1 trillion possibilities) at 10^10 guesses per second against raw MD5 falls in 100 seconds. Against Argon2 at 10 guesses per second per core: millennia.

<strong>Key derivation functions (KDFs)</strong>: turn a password or a master secret into encryption keys.
• <strong>PBKDF2, scrypt, Argon2</strong> for passwords (disk encryption, password managers, wallets).
• <strong>HKDF</strong>: derive multiple keys from an already-strong secret (key exchange output) quickly. Not for low-entropy passwords.

<strong>Do not</strong>: store plaintext, use unsalted hashes, use plain MD5/SHA-1/SHA-256, invent your own scheme, truncate passwords silently, email passwords.

<strong>Do</strong>: use a library's password API, enforce breached-password checks, rate limit, offer MFA/passkeys.

<strong>If a breach happens</strong>: force resets, notify users, check which hash type was used (bcrypt with a good cost buys time, MD5 means assume all passwords are known).`,
      memory: 'For passwords, slow is a feature: make every wrong guess cost the attacker real time and memory. Salt every password so cracking is one-by-one.',
      examTip: 'Plain SHA-256, even salted, is the wrong tool for passwords. Pick Argon2id (or bcrypt/scrypt) and let the library handle salts.',
      facts: ["Argon2id recommended", "bcrypt, scrypt, PBKDF2 alternatives", "Salt per password", "Pepper kept outside the DB", "Tune to about 100 to 500 ms", "HKDF for strong secrets only"]
    },
    {
      id: 'signatures-mac', title: 'MACs and Digital Signatures', tags: ['crypto'],
      chain: ["Integrity needs a secret or a key pair", "HMAC: shared secret", "Signature: private key signs", "Anyone verifies with the public key", "Proves origin and integrity"],
      blurb: 'Two ways to prove a message is genuine and untouched: a shared-secret seal, or a handwritten-style signature nobody else can forge.',
      detail: `<strong>MAC (message authentication code)</strong>: a tag computed from a message and a <strong>shared secret key</strong>. The receiver recomputes and compares.
• <strong>HMAC-SHA256</strong>: standard construction: HMAC(key, message). Resists length-extension attacks.
• Proves <strong>integrity and authenticity</strong> (only someone with the key could make it), but NOT non-repudiation (both sides hold the key).
• Uses: API request signing, cookies/tokens (JWT HS256), TLS record integrity, SSH.
• AEAD modes (GCM, ChaCha20-Poly1305) include a MAC.
• <strong>Constant-time comparison</strong> when verifying, to avoid timing leaks.

<strong>Digital signature</strong>: computed with the sender's <strong>private key</strong> over the hash of the message. Anyone can verify with the <strong>public key</strong>.
1. Hash the message.
2. Sign the hash with the private key.
3. Receiver hashes the message, verifies the signature with the public key.
• Proves <strong>integrity, authenticity and non-repudiation</strong>.
• Algorithms: <strong>RSA-PSS</strong>, <strong>ECDSA</strong>, <strong>EdDSA (Ed25519)</strong>.
• ECDSA needs a fresh random number per signature, and reuse or bias can leak the private key (it happened in real systems). Ed25519 avoids this by design.

<strong>Uses</strong>
• <strong>Software updates and code signing</strong>: your OS only installs updates signed by the vendor.
• <strong>TLS certificates</strong>: CAs sign them.
• <strong>Email</strong> (S/MIME, PGP), <strong>documents</strong> (PDF signatures), <strong>Git commit signing</strong>.
• <strong>Secure boot</strong> and firmware verification (important for wearables and IoT).
• <strong>JWT</strong> (RS256, ES256), <strong>blockchain transactions</strong>.
• <strong>DKIM</strong> email signing, <strong>DNSSEC</strong>.

<strong>MAC vs signature</strong>
• MAC: fast, symmetric, shared key. Fine inside one trust domain.
• Signature: slower, asymmetric, many verifiers, non-repudiation.

<strong>Replay protection</strong>: include timestamps, nonces or sequence numbers inside the signed/MACed data.

<strong>Key protection</strong>: private signing keys belong in an HSM, KMS or secure element. A stolen signing key lets attackers distribute malware as "legitimate" (happened in several famous supply-chain incidents).

<strong>Timestamping and revocation</strong>: signatures need valid certificates and, for long-term validity, trusted timestamps.

<strong>Example</strong>: a BCI headband checks the Ed25519 signature of a firmware update using a public key burned into the device. If the signature fails, it refuses to install.`,
      memory: 'MAC = a wax seal that both of you know how to make. Signature = a seal only the sender can make and everyone can recognize.',
      examTip: 'Only digital signatures give NON-repudiation. A MAC cannot, because both parties know the secret key and either could have created the tag.',
      facts: ["HMAC with a shared secret", "Signature: private key signs, public verifies", "Provides non-repudiation", "Ed25519 and ECDSA", "Secure boot verifies signatures", "Protect signing keys in an HSM"]
    },
    {
      id: 'pki-certificates', title: 'PKI and Certificates', tags: ['crypto'],
      chain: ["How do we trust a public key?", "Certificate binds a key to an identity", "Certificate Authority signs it", "Chain of trust to a root", "Check validity and revocation"],
      blurb: 'Public keys are useless if you cannot tell whose they are. A certificate is a signed ID card for a key, and the CA is the notary.',
      detail: `<strong>The problem</strong>: you get a public key from a website. Is it really the bank's, or an attacker's?

<strong>Certificate (X.509)</strong>: a signed document containing:
• <strong>Subject</strong> (domain names via Subject Alternative Name, organization).
• <strong>Public key</strong>.
• <strong>Issuer</strong> (the CA) and its <strong>signature</strong>.
• <strong>Validity</strong> dates, key usage, extensions.

<strong>Certificate Authority (CA)</strong>: a trusted party that verifies identity (domain control, or organization for OV/EV) and signs certificates.

<strong>Chain of trust</strong>: <strong>Root CA</strong> (self-signed, pre-installed in your OS/browser "trust store") signs <strong>Intermediate CAs</strong>, which sign <strong>leaf (end-entity) certificates</strong>. Your browser verifies each signature up to a trusted root. Roots are kept offline for safety.

<strong>Getting a certificate</strong>: generate a key pair, create a <strong>CSR</strong> (certificate signing request) with the public key and name, the CA validates and signs. <strong>Let's Encrypt</strong> (free, automated via ACME) issues short-lived certificates (<strong>90 days</strong>), pushing automation.
• Trend: certificate lifetimes are shrinking (industry moving toward about 47 days over the next years). Automation is a must.

<strong>Validation levels</strong>: DV (domain validated), OV (organization), EV (extended). Browsers no longer show special EV UI, so DV is fine for most.

<strong>Certificate Transparency (CT)</strong>: public append-only logs of all issued certificates, so mis-issuance can be detected (and domain owners can watch for rogue certs).

<strong>Revocation</strong>: if a key is compromised: <strong>CRL</strong> (lists revoked serials), <strong>OCSP</strong> (online check), <strong>OCSP stapling</strong> (server attaches a fresh signed response). Short lifetimes reduce reliance on revocation.

<strong>What can go wrong</strong>
• <strong>Expired certificate</strong>: outages. (Monitor expiry dates.)
• <strong>Name mismatch</strong> or wrong chain (missing intermediate).
• <strong>Compromised CA</strong> (DigiNotar 2011): all trust in it collapses.
• <strong>Self-signed certificates</strong>: encrypt but not authenticate, fine in labs, risky if users click through warnings.
• <strong>Private key theft</strong>.
• <strong>Malware installing a rogue root</strong> to intercept traffic.
• <strong>Certificate pinning</strong> reduces risk but is operationally brittle.

<strong>Other uses</strong>: client certificates (mutual TLS) for devices and APIs, code signing, S/MIME email, VPN authentication, device identity for IoT, internal PKI (private CA) with tools like step-ca or Active Directory Certificate Services.

<strong>Tools</strong>: <code>openssl x509 -in cert.pem -text -noout</code> shows the details. Browsers show the chain in the padlock menu.

<strong>Hardware</strong>: HSMs protect CA private keys.

<strong>Key idea</strong>: PKI turns "trust this one key" into "trust a small set of roots, and everything they vouch for".`,
      memory: 'Certificate = a passport. The CA is the passport office. Your browser keeps a list of passport offices it trusts, and checks the stamps.',
      examTip: 'Browsers trust a site only if the chain leads to a root in their trust store, the name matches, the dates are valid, and it has not been revoked.',
      facts: ["X.509 certificates", "Root, intermediate, leaf", "CSR requests a certificate", "Let's Encrypt: 90-day certs", "CRL and OCSP for revocation", "Certificate Transparency logs"]
    },
    {
      id: 'tls-https', title: 'TLS and HTTPS', tags: ['crypto', 'net'],
      chain: ["Client says hello", "Server proves identity with a certificate", "Key exchange (ECDHE)", "Symmetric keys derived", "Encrypted, authenticated traffic"],
      blurb: 'The padlock in your browser. Five steps that turn a hostile network into a private channel, in about one round trip.',
      detail: `<strong>TLS</strong> (Transport Layer Security) secures TCP connections. HTTPS = HTTP over TLS. TLS replaced SSL (SSL 2.0/3.0 are obsolete). Versions: TLS 1.0/1.1 deprecated, <strong>TLS 1.2</strong> acceptable, <strong>TLS 1.3</strong> (2018) preferred.

<strong>What it provides</strong>: confidentiality (encryption), integrity (AEAD tags), server authentication (certificate), optional client authentication (mutual TLS).

<strong>Simplified TLS 1.3 handshake</strong>
1. <strong>ClientHello</strong>: supported cipher suites, key share (ephemeral ECDHE public value), server name (SNI).
2. <strong>ServerHello</strong>: chosen cipher suite, server's key share.
3. Both compute the shared secret and derive session keys (HKDF). Everything after this is encrypted.
4. Server sends its <strong>certificate</strong> and a <strong>signature</strong> proving it holds the private key.
5. Client validates the certificate chain, name and dates. <strong>Finished</strong> messages confirm.
6. <strong>Application data</strong> flows, encrypted with AES-GCM or ChaCha20-Poly1305.

Only about <strong>1 round trip</strong> in TLS 1.3 (0-RTT resumption exists but has replay risks).

<strong>Cipher suites</strong>: in TLS 1.3 only strong AEAD suites (AES-128-GCM, AES-256-GCM, ChaCha20-Poly1305) with ephemeral key exchange. TLS 1.2 had many weak options (RC4, CBC, static RSA key exchange, export ciphers) that must be disabled.

<strong>Forward secrecy</strong>: ephemeral keys per session. Stealing the server's key later does not reveal past sessions.

<strong>Related protections</strong>
• <strong>HSTS</strong>: header telling browsers to always use HTTPS (stops SSL stripping).
• <strong>Certificate Transparency</strong>, <strong>OCSP stapling</strong>.
• <strong>ALPN</strong> (negotiates HTTP/2 or HTTP/3). <strong>HTTP/3 (QUIC)</strong> runs over UDP with TLS 1.3 built in.
• <strong>ECH</strong> (Encrypted Client Hello) hides the server name.

<strong>Attacks and lessons</strong>
• <strong>Downgrade</strong> attacks, <strong>POODLE</strong> (SSL 3.0), <strong>BEAST</strong>, <strong>CRIME/BREACH</strong> (compression leaks), <strong>Heartbleed</strong> (2014, OpenSSL memory bug), <strong>ROBOT</strong> (RSA padding oracle).
• Misconfiguration: expired certificates, missing intermediates, weak protocols enabled, mixed content (HTTP resources on HTTPS pages).

<strong>Testing</strong>: <code>openssl s_client -connect example.com:443</code>, SSL Labs server test, Mozilla's TLS configuration generator.

<strong>TLS everywhere</strong>: web, email transport (STARTTLS), databases, APIs, service-to-service (mTLS in zero trust), MQTT for IoT, BLE has its own secure pairing.

<strong>Inspection</strong>: organizations sometimes decrypt TLS at a proxy for security scanning (a deliberate "authorized man-in-the-middle" with a corporate root certificate). Privacy and legal considerations apply.

<strong>Checklist</strong>: TLS 1.2+ only (prefer 1.3), strong suites, valid certificate chain, automatic renewal, HSTS, redirect HTTP to HTTPS, no mixed content.`,
      memory: 'TLS handshake in one line: hello, prove who you are, agree on a secret with temporary keys, then talk in a code only you two know.',
      examTip: 'TLS 1.3 removed old weak options and always uses forward secrecy. If an answer says "disable TLS 1.0/1.1 and prefer 1.3", it is the safe pick.',
      facts: ["HTTPS = HTTP over TLS", "TLS 1.3 about 1 round trip", "Certificates authenticate the server", "ECDHE gives forward secrecy", "HSTS forces HTTPS", "Heartbleed was a bounds-check bug"]
    },
    {
      id: 'key-management-randomness', title: 'Key Management and Randomness', tags: ['crypto', 'arch'],
      chain: ["Strong crypto, weak keys = weak", "Randomness must be unpredictable", "Generate, store, use, rotate, destroy", "HSM and KMS protect keys", "Never hardcode secrets"],
      blurb: 'Most real crypto failures are not broken math. They are leaked keys, predictable random numbers and secrets pasted into a Git repo.',
      detail: `<strong>Randomness</strong>
• Keys, nonces, salts and session IDs must be <strong>unpredictable</strong>. Use a <strong>CSPRNG</strong> (cryptographically secure pseudo-random number generator): <code>/dev/urandom</code>, <code>getrandom()</code>, <code>secrets</code> in Python, <code>crypto.randomBytes</code> in Node, Web Crypto API.
• <strong>Never</strong> use <code>rand()</code>, <code>Math.random()</code>, time-seeded generators for security.
• <strong>Entropy</strong> sources: hardware events, CPU instructions (RDRAND), OS pools. Embedded devices at boot can have low entropy, producing duplicate keys (a documented real problem with routers). True random number generators in secure chips help.
• Math tie: entropy in bits is log2 of the number of equally likely possibilities (Math course).

<strong>Key lifecycle</strong>
1. <strong>Generate</strong> with a CSPRNG and sufficient length.
2. <strong>Distribute</strong> securely (key exchange, wrapped keys).
3. <strong>Store</strong> protected: HSM, KMS, secure enclave, TPM, encrypted key files with strong permissions.
4. <strong>Use</strong> only for one purpose (encryption vs signing keys separate).
5. <strong>Rotate</strong> regularly and after suspected compromise.
6. <strong>Back up</strong> carefully (key loss = data loss).
7. <strong>Revoke/destroy</strong> when done (cryptographic erase: destroying the key renders encrypted data unrecoverable).

<strong>Key hierarchies</strong>: a <strong>master key</strong> (in an HSM) wraps <strong>data-encryption keys</strong> (DEKs). <strong>Envelope encryption</strong> in cloud KMS: DEK encrypts data, KEK (in KMS) encrypts the DEK. Rotating the KEK is cheap.

<strong>Tools</strong>
• <strong>HSM</strong> (hardware security module): tamper-resistant device that holds keys and performs operations without exposing them.
• <strong>Cloud KMS</strong> (AWS KMS, Azure Key Vault, GCP KMS), <strong>HashiCorp Vault</strong>, <strong>TPM</strong>, <strong>secure elements</strong> in phones and IoT chips.
• <strong>Secrets managers</strong> for API keys and passwords.
• <strong>Key ceremonies</strong> for root keys (split knowledge, multiple custodians, logging, offline).

<strong>Common failures</strong>
• Keys and tokens committed to Git (bots scan GitHub within minutes). Rotate immediately, not just delete.
• Hardcoded keys in firmware and apps (extractable by reverse engineering).
• Same key on every device (one extraction breaks the fleet).
• Weak or reused passwords as keys. Keys in environment variables dumped in logs.
• Predictable randomness. Nonce reuse.
• No rotation plan, no inventory of keys.
• Insider access without audit.

<strong>Good practices</strong>: per-device unique keys provisioned in manufacturing or onboarding, least privilege to key use (use, not read), audit logs of key operations, split roles (key admins vs users), separate environments, automated rotation, secret scanning in CI.

<strong>Shamir's Secret Sharing</strong>: split a key into N shares so any K of them recover it (e.g. 3 of 5 custodians). Used for root keys.

<strong>For wearables and BCIs</strong>: store keys in a secure element, derive per-session keys, encrypt data on the device, and make factory resets wipe keys.`,
      memory: 'The lock can be perfect, but if the key is under the doormat (in the repo), it is not a lock anymore. Guard keys more than algorithms.',
      examTip: 'If a secret ever hits a public repo, assume compromised: rotate it. Deleting the commit does not undo the exposure.',
      facts: ["Use a CSPRNG", "Never Math.random() for secrets", "HSM and KMS store keys", "Envelope encryption: DEK and KEK", "Rotate and audit", "Unique key per device"]
    },
    {
      id: 'classical-cryptanalysis', title: 'Classical Ciphers and Why They Break', tags: ['crypto', 'basics'],
      chain: ["Caesar shifts letters", "Substitution has 26! keys", "Frequency analysis breaks it", "Vigenere hides frequencies", "One-time pad is unbreakable but impractical"],
      blurb: 'Old ciphers are fun puzzles and perfect lessons: every one fell to patterns in the language. Learn how they broke, and you understand why modern ciphers are built the way they are.',
      detail: `<strong>Caesar cipher</strong>: shift each letter by k (mod 26, see Math: modular arithmetic). With k = 3, A becomes D. Only 25 keys, so brute force takes seconds. ROT13 (k = 13) is its own inverse and is used to hide spoilers, not secrets.

<strong>Monoalphabetic substitution</strong>: each letter maps to a different letter. The number of keys is 26! = about 4 x 10^26, too many to try. But it falls to <strong>frequency analysis</strong>: in English, E is about 12.7% of letters, T 9.1%, A 8.2%, O 7.5%, and J, Q, X, Z are rare. The most common ciphertext letter is probably E. Combine with common words (THE) and patterns. Al-Kindi described this around 850 AD.

<strong>Vigenere cipher</strong>: a repeating keyword shifts letters differently by position (a series of Caesar ciphers). It flattened frequencies and resisted for centuries ("le chiffre indechiffrable"). Broken in the 1800s by <strong>Kasiski examination</strong> (repeated patterns reveal key length) and <strong>index of coincidence</strong>. Once the length is known, each position is a Caesar cipher.

<strong>Transposition</strong>: rearrange letters rather than substitute (rail fence, columnar). Preserves letter frequencies, so it is detectable.

<strong>Enigma</strong> (WWII): a rotor machine with a huge key space (about 10^23 settings with plugboard). Broken through design flaws (a letter could never encrypt to itself), operator habits (repeated phrases, predictable weather reports), captured materials, and electromechanical machines (Polish bomba, then Turing's Bombe at Bletchley Park). Lesson: <strong>implementation and human factors break strong designs</strong>.

<strong>One-time pad (OTP)</strong>: XOR the message with a truly random key as long as the message, used once. <strong>Perfectly secret</strong> (Shannon proved it in 1949). But keys are as long as the data, must be truly random, shared securely, and never reused. Reuse breaks it badly (Venona project decrypted Soviet traffic from reused pads).

<strong>XOR basics</strong>: A XOR B XOR B = A. Stream ciphers (ChaCha20) are practical cousins of OTP: they expand a short key into a long pseudo-random stream.

<strong>Lessons for modern crypto</strong>
• Hide patterns. Good ciphers have <strong>confusion</strong> (complex relation between key and ciphertext) and <strong>diffusion</strong> (one plaintext bit affects many ciphertext bits). AES is built on both.
• Large key space is necessary, not sufficient.
• Reusing keys or nonces is fatal.
• Humans and implementations are the weak links.
• Public scrutiny beats secrecy (Kerckhoffs).

<strong>Fun exercise</strong>: write a short Python script that breaks a Caesar cipher by trying all 26 shifts and scoring English letter frequencies. Then try a monoalphabetic cipher with frequency counting (a first taste of the statistics from the Math course).

<strong>Modern echoes</strong>: ECB mode leaking patterns, reused nonces in GCM, weak random numbers. Same story as old ciphers, new costumes.`,
      memory: 'Every classical cipher died of the same disease: leftover patterns. Modern ciphers are built to leave none.',
      examTip: 'The one-time pad is the only provably unbreakable cipher, but only if the key is truly random, as long as the message, and used exactly once.',
      facts: ["Caesar: 25 keys", "Substitution: 26! keys but frequency analysis breaks it", "E is about 12.7% in English", "Vigenere broken by Kasiski", "OTP is perfectly secret if never reused", "Enigma fell to flaws and habits"]
    },
    {
      id: 'post-quantum', title: 'Quantum Computers and Post-Quantum Cryptography', tags: ['crypto', 'arch'],
      chain: ["Shor breaks RSA and ECC", "Grover halves symmetric strength", "Harvest now, decrypt later", "NIST standardized PQC algorithms", "Migrate with crypto agility"],
      blurb: 'A large enough quantum computer would break today\'s public-key crypto. Nobody has one yet, but secrets that must last decades are already at risk.',
      detail: `<strong>The threats</strong>
• <strong>Shor's algorithm</strong> (1994): a quantum computer can factor large numbers and compute discrete logs efficiently. That <strong>breaks RSA, Diffie-Hellman and elliptic-curve crypto</strong> (key exchange and signatures).
• <strong>Grover's algorithm</strong>: speeds up brute-force search quadratically, effectively <strong>halving the bit strength</strong> of symmetric keys and hashes. AES-128 gets about 64-bit-equivalent security (uncomfortable), <strong>AES-256 keeps about 128-bit</strong> (fine). SHA-256 stays strong for most uses.

<strong>Reality check</strong>: today's quantum computers have hundreds to a few thousand noisy qubits. Breaking RSA-2048 would need millions of high-quality (error-corrected) qubits, which no one has. Estimates for when that appears range from the 2030s to much later, and are uncertain.

<strong>Why act now: "harvest now, decrypt later"</strong>: adversaries can record encrypted traffic today and decrypt it years later. Anything that must stay secret for 10+ years (health data, government secrets, intellectual property, neural data) is at risk.

<strong>Post-quantum cryptography (PQC)</strong>: classical algorithms believed to resist quantum attacks, based on different hard problems (lattices, hashes, codes).
NIST standards (finalized <strong>August 2024</strong>):
• <strong>ML-KEM</strong> (FIPS 203, from CRYSTALS-Kyber): key encapsulation (key exchange).
• <strong>ML-DSA</strong> (FIPS 204, from CRYSTALS-Dilithium): digital signatures.
• <strong>SLH-DSA</strong> (FIPS 205, from SPHINCS+): hash-based signatures.
• More algorithms (e.g. HQC, FN-DSA/Falcon) in progress.
Trade-offs: bigger keys and signatures (a few KB instead of tens to hundreds of bytes), different performance profiles.

<strong>Deployment so far</strong>: major browsers and CDNs already use <strong>hybrid key exchange</strong> (X25519 + ML-KEM) in TLS, so traffic is safe if either algorithm holds. Messaging apps (Signal, iMessage) have added PQC protections.

<strong>Quantum key distribution (QKD)</strong>: uses quantum physics (see Physics course) to detect eavesdropping on a key exchange. Needs special hardware and links, limited range, and does not replace authentication. Mostly niche. PQC is the mainstream answer.

<strong>Migration plan</strong>
1. <strong>Inventory</strong> where you use public-key crypto (TLS, VPN, code signing, PKI, firmware signing, SSH, IoT devices).
2. Classify data by required secrecy lifetime.
3. Adopt <strong>crypto agility</strong>: design systems so algorithms can be swapped without rewrites.
4. Prefer hybrid modes during transition.
5. Use AES-256 and SHA-384/512 where long-term strength matters.
6. Watch standards (NIST, IETF, CNSA 2.0 timelines for government systems).
7. Long-lived devices (wearables, implants, infrastructure) need updatable cryptography NOW, since they will outlive the transition.

<strong>Related</strong>: quantum computers can also help defenders and researchers (simulating molecules, as in the BioChem and Physics courses).`,
      memory: 'Shor breaks the locks (RSA, ECC). Grover only makes the key search faster, so just use longer keys (AES-256). Start swapping the locks before the lockpick exists.',
      examTip: 'Symmetric crypto survives quantum computers with bigger keys. It is the public-key part (RSA, ECC, DH) that needs replacement.',
      facts: ["Shor breaks RSA and ECC", "Grover halves symmetric strength", "Use AES-256", "Harvest now, decrypt later", "ML-KEM and ML-DSA standardized in 2024", "Crypto agility and hybrid modes"]
    },
    {
      id: 'crypto-mistakes-applied', title: 'Applied Crypto: Common Mistakes and Everyday Tools', tags: ['crypto', 'sec'],
      chain: ["Use proven libraries", "Pick authenticated encryption", "Protect keys, not secrets in code", "Encrypt data in the right places", "Verify, do not just trust"],
      blurb: 'The practical checklist: what to use, what to avoid, and how crypto shows up in disks, messages, VPNs and wearables.',
      detail: `<strong>Top mistakes</strong>
1. <strong>Rolling your own crypto</strong> or a "clever" scheme.
2. <strong>ECB mode</strong>, unauthenticated CBC, or encryption without integrity.
3. <strong>Reusing nonces/IVs</strong> (catastrophic with GCM, CTR).
4. <strong>Hardcoded keys/secrets</strong> in code, apps, firmware, repos.
5. <strong>Using MD5/SHA-1</strong> for security. <strong>Fast hashes for passwords</strong>.
6. <strong>Weak randomness</strong> (<code>rand()</code>, predictable seeds).
7. <strong>Skipping certificate validation</strong> ("verify=False" in code, ignoring errors).
8. <strong>Old protocols</strong> (SSLv3, TLS 1.0/1.1), weak cipher suites.
9. <strong>Short keys</strong> (RSA-1024, DES).
10. <strong>Poor key management</strong>: no rotation, shared keys, no backups.
11. <strong>Comparing MACs with == </strong> (timing leak): use constant-time compare.
12. <strong>Leaking info through errors</strong> (padding oracles).
13. <strong>Encrypting but not authenticating</strong>.
14. <strong>Home-made password reset and token generation</strong>.
15. <strong>Believing "encrypted" means "safe"</strong> while keys sit next to the data.

<strong>What to use instead (defaults)</strong>
• <strong>Library</strong>: libsodium/NaCl, Tink, platform crypto, Python <code>cryptography</code>, Web Crypto.
• <strong>Symmetric</strong>: AES-256-GCM or ChaCha20-Poly1305 (AEAD).
• <strong>Key exchange</strong>: X25519/ECDHE. <strong>Signatures</strong>: Ed25519 or ECDSA P-256 / RSA-PSS 3072.
• <strong>Hash</strong>: SHA-256/SHA-3/BLAKE2. <strong>Passwords</strong>: Argon2id.
• <strong>Transport</strong>: TLS 1.3. <strong>Remote shell</strong>: SSH with Ed25519 keys.
• <strong>Randomness</strong>: OS CSPRNG.

<strong>Everyday crypto tools</strong>
• <strong>Full-disk encryption</strong>: BitLocker, FileVault, LUKS. Protects lost devices.
• <strong>File encryption</strong>: age, GPG, 7-Zip AES, VeraCrypt containers.
• <strong>Messaging</strong>: Signal protocol (end-to-end encryption with forward secrecy and post-compromise security). E2EE means even the provider cannot read messages.
• <strong>VPNs</strong>: WireGuard (modern, small, fast, ChaCha20 + Curve25519), IPsec/IKEv2, OpenVPN.
• <strong>Password managers</strong>: encrypt the vault with a key derived from your master password.
• <strong>Backups</strong>: encrypt before upload, keep keys separate.
• <strong>Databases</strong>: TDE (transparent data encryption), field-level encryption for sensitive columns, tokenization.
• <strong>Cloud</strong>: KMS-managed keys, customer-managed keys for control.
• <strong>Email</strong>: TLS in transit, S/MIME or PGP for E2E (usability is hard).
• <strong>Code and updates</strong>: signed packages, signed commits, reproducible builds.

<strong>IoT and wearable devices (Circuit and Neuro courses)</strong>
• Secure boot and signed firmware. Unique per-device keys in a secure element. Authenticated BLE pairing (LE Secure Connections). TLS/DTLS to the cloud. Minimal data collection, encrypt biosignals on the device when feasible. Plan for key rotation and updates over the device's lifetime. Resource-limited? Look at lightweight standards (NIST's Ascon for constrained devices).

<strong>Encryption does not stop</strong>: phishing, malware on the endpoint (it reads the decrypted data), weak passwords, insider misuse, or metadata analysis (who talks to whom, when).

<strong>Verification habits</strong>: check file hashes and signatures of downloads, verify certificate fingerprints for sensitive links, compare Signal safety numbers for high-risk contacts.

<strong>Learning path</strong>: do the CryptoPals challenges (hands-on, breaks real mistakes), read "Serious Cryptography" (Aumasson), try Cryptohack, and keep watching NIST announcements.

<strong>Closing thought</strong>: use boring, standard crypto, protect the keys, keep software updated, and spend your effort on the human and system weak points.`,
      memory: 'Boring crypto is good crypto. Library defaults, AEAD, TLS 1.3, Argon2id, and keys that never touch the code.',
      examTip: 'If a question describes custom, secret, or homemade encryption, the right answer is almost always "use a standard, reviewed algorithm and library".',
      facts: ["AES-GCM or ChaCha20-Poly1305", "Argon2id for passwords", "TLS 1.3 and SSH keys", "Never skip certificate validation", "E2EE: provider cannot read", "Practice: CryptoPals and CryptoHack"]
    }
  ]
},
{
  id: 'quickref', icon: '⚡', title: 'Quick Reference',
  subtitle: 'Ports, numbers, mnemonics and an exam-day checklist, all in one place.',
  concepts: [
    {
      id: 'ref-ports-protocols', title: 'Cheat Sheet: Ports and Protocols', tags: ['ref', 'net'],
      chain: ["Web", "Email", "Remote access", "Infrastructure", "Databases"],
      blurb: 'The ports you must know cold, grouped by job.',
      detail: `<strong>Web</strong>: HTTP 80, HTTPS 443, HTTP alt 8080/8443.
<strong>Remote access</strong>: SSH 22 (also SFTP, SCP), Telnet 23 (insecure), RDP 3389, VNC 5900.
<strong>File transfer</strong>: FTP 20/21, SFTP 22, FTPS 990, TFTP 69/UDP, SMB 445, NFS 2049.
<strong>Email</strong>: SMTP 25, SMTP submission 587 (STARTTLS), SMTPS 465, POP3 110, POP3S 995, IMAP 143, IMAPS 993.
<strong>Infrastructure</strong>: DNS 53 (UDP/TCP), DHCP 67/68 (UDP), NTP 123 (UDP), SNMP 161/162 (UDP), Syslog 514 (UDP), LDAP 389, LDAPS 636, Kerberos 88, RADIUS 1812/1813, TACACS+ 49, SIP 5060/5061, NetBIOS 137-139, IKE 500 and 4500 (UDP), BGP 179, RPC 135.
<strong>Databases</strong>: MS SQL 1433, MySQL 3306, PostgreSQL 5432, Oracle 1521, MongoDB 27017, Redis 6379.
<strong>Other</strong>: ICMP (protocol 1, no ports), ESP (protocol 50), AH (protocol 51), GRE (47).

<strong>Secure replacements</strong>: Telnet to SSH, FTP to SFTP/FTPS, HTTP to HTTPS, SNMPv1/2 to v3, LDAP to LDAPS, POP3/IMAP/SMTP to their TLS versions.

<strong>Port ranges</strong>: well-known 0 to 1023, registered 1024 to 49151, dynamic 49152 to 65535.

<strong>TCP vs UDP</strong>: TCP for reliability (web, email, SSH). UDP for speed and simple queries (DNS, DHCP, VoIP, NTP, SNMP, syslog, TFTP).

<strong>Security notes</strong>: do not expose RDP (3389), SMB (445), databases or SSH to the whole internet. Restrict by VPN, allow-lists and MFA.

<strong>OSI memory</strong>: Layers 1 to 7: Physical, Data link, Network, Transport, Session, Presentation, Application. PDUs: bits, frames, packets, segments, data.

<strong>Private IPv4 ranges</strong>: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. APIPA 169.254.0.0/16. Loopback 127.0.0.0/8.

<strong>Wi-Fi channels</strong> (2.4 GHz, non-overlapping): 1, 6, 11.`,
      memory: 'First dozen: 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 123 NTP, 143 IMAP, 161 SNMP, 389 LDAP, 443 HTTPS, 445 SMB, 3389 RDP.',
      examTip: 'Learn them in pairs (insecure and secure): 23 and 22, 80 and 443, 21 and 22, 389 and 636, 110 and 995, 143 and 993.',
      facts: ["22 SSH, 23 Telnet", "25 SMTP, 53 DNS", "80 HTTP, 443 HTTPS", "389 LDAP, 636 LDAPS", "445 SMB, 3389 RDP", "UDP: DNS, DHCP, NTP, SNMP, syslog"]
    },
    {
      id: 'ref-numbers-formulas', title: 'Cheat Sheet: Numbers and Formulas', tags: ['ref'],
      chain: ["Subnetting", "Risk", "Availability", "Crypto sizes", "Scoring"],
      blurb: 'The numbers that keep showing up in exams and real work.',
      detail: `<strong>Subnetting</strong>
• Hosts = 2^(host bits) - 2. /24 = 254, /25 = 126, /26 = 62, /27 = 30, /28 = 14, /29 = 6, /30 = 2.
• Block size = 256 - mask byte. /26 mask 192 gives 64. /27 mask 224 gives 32.
• Masks: /8 255.0.0.0, /16 255.255.0.0, /24 255.255.255.0, /25 .128, /26 .192, /27 .224, /28 .240, /29 .248, /30 .252.

<strong>Risk</strong>
• Risk = likelihood x impact. SLE = asset value x exposure factor. ALE = SLE x ARO.
• RTO: how fast to restore. RPO: how much data to lose. MTTR repair, MTBF between failures.

<strong>Availability</strong>
• 99% = 3.65 days/year. 99.9% = 8.76 hours. 99.99% = 52.6 minutes. 99.999% = 5.26 minutes.

<strong>Crypto sizes</strong>
• AES: 128-bit block, key 128/192/256. SHA-256: 256-bit (64 hex characters). MD5 128-bit (32 hex), SHA-1 160-bit (40 hex).
• RSA 2048 about 112-bit strength. RSA 3072 about 128. ECC 256 about 128.
• Collision bound about 2^(n/2). Brute force 2^n. +10 bits = about 1000x work.
• Password entropy = length x log2(alphabet): 26 letters 4.7 bits, 62 alphanumeric 5.95, 94 printable 6.55.

<strong>Scores and ratings</strong>
• CVSS: 0.1-3.9 low, 4.0-6.9 medium, 7.0-8.9 high, 9.0-10.0 critical.
• Wi-Fi RSSI: -50 dBm great, -70 okay, -80 poor.
• GDPR: breach notification 72 hours, fines up to 4% of turnover or 20 million euros.
• Cat6a: 10 Gbit/s to 100 m. Copper max segment: 100 m.
• PoE: 802.3af 15.4 W, at 30 W, bt up to 90 W.

<strong>ML metrics</strong>
• Precision = TP/(TP+FP). Recall = TP/(TP+FN). F1 = 2PR/(P+R). AUC 0.5 random, 1.0 perfect.

<strong>Linux permissions</strong>: r=4, w=2, x=1. 755 = rwxr-xr-x. 644 = rw-r--r--. 600 = rw-------.

<strong>Time</strong>: Kerberos clock skew limit about 5 minutes. Let's Encrypt certificates 90 days. NIST incident phases: prepare, detect and analyze, contain, eradicate and recover, post-incident.`,
      memory: 'Block size = 256 minus the mask byte. Each extra 9 of availability cuts downtime 10x. Each extra 10 bits of key multiplies work by about 1,000.',
      examTip: 'When a subnetting question appears, write the block size first, then list the network addresses in steps of that size.',
      facts: ["Hosts = 2^h - 2", "ALE = SLE x ARO", "99.9% = 8.76 h/year", "CVSS critical = 9.0 to 10.0", "SHA-256 = 64 hex characters", "755 = rwxr-xr-x"]
    },
    {
      id: 'ref-acronyms-mnemonics', title: 'Cheat Sheet: Acronyms and Mnemonics', tags: ['ref', 'sec'],
      chain: ["Concepts", "Network", "Attacks", "Operations", "Crypto"],
      blurb: 'Alphabet soup, decoded. The acronyms that show up everywhere.',
      detail: `<strong>Core concepts</strong>: CIA (Confidentiality, Integrity, Availability), AAA (Authentication, Authorization, Accounting), MFA, SSO, RBAC/ABAC/MAC/DAC, PKI, ZTNA.

<strong>Network</strong>: OSI, TCP/IP, VLAN, STP, NAT/PAT, DHCP, DNS, ARP, ICMP, OSPF, BGP, VPN, IPsec, SD-WAN, SDN, QoS, PoE, SSID, WPA3, RADIUS.

<strong>Security operations</strong>: SIEM, SOAR, EDR/XDR, IDS/IPS, WAF, NGFW, DLP, CASB, CSPM, UEBA, SOC, NOC, IoC, TTP, MTTD/MTTR, IR (PICERL).

<strong>Risk and governance</strong>: GRC, BIA, BCP, DRP, RTO, RPO, SLE/ARO/ALE, SLA, MOU, NDA, AUP, DPO, PII/PHI, GDPR, HIPAA, PCI DSS, SOC 2, ISO 27001, NIST CSF.

<strong>Attacks</strong>: DoS/DDoS, MITM/on-path, XSS, CSRF, SQLi, RCE, SSRF, BEC, APT, C2, RAT, ARP/DNS spoofing, VLAN hopping, zero-day.

<strong>Vulnerabilities</strong>: CVE, CVSS, CWE, CPE, KEV, EPSS, SBOM, SAST/DAST/SCA.

<strong>Crypto</strong>: AES, RSA, ECC, DH/ECDH, SHA, HMAC, MAC, AEAD, GCM, KDF, PKI, CA, CSR, CRL, OCSP, TLS, HSTS, HSM, KMS, PQC.

<strong>Frameworks</strong>: NIST CSF/RMF/800-53, CIS Controls, MITRE ATT&CK, OWASP Top 10, STRIDE, PASTA, Kill Chain.

<strong>AI</strong>: LLM, RAG, MCP, RLHF, ML, DL, CNN, RNN, NLP, ROC/AUC, MLOps.

<strong>Memory tricks</strong>
• OSI bottom-up: "Please Do Not Throw Sausage Pizza Away".
• DORA: Discover, Offer, Request, Acknowledge.
• PICERL: Prepare, Identify, Contain, Eradicate, Recover, Lessons learned.
• STRIDE: Spoofing, Tampering, Repudiation, Information disclosure, DoS, Elevation.
• TCP handshake: SYN, SYN-ACK, ACK.
• MFA factors: know, have, are, (somewhere you are).
• Risk responses: mitigate, transfer, avoid, accept.
• Backups: 3-2-1.
• NIST CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover.
• Order of volatility: registers/cache, RAM, network state, disk, remote logs, backups.
• Controls: technical, managerial, operational, physical.
• Types: preventive, deterrent, detective, corrective, compensating, directive.`,
      memory: 'Make flashcards for any acronym that trips you three times. The brain remembers what it is made to recall.',
      examTip: 'On the exam, expand each acronym in your head. Half the answers are hidden in the words themselves.',
      facts: ["CIA and AAA", "SIEM, SOAR, EDR", "PICERL", "STRIDE", "OSI mnemonic", "3-2-1 backups"]
    },
    {
      id: 'ref-exam-checklist', title: 'Cheat Sheet: Study Plan and Exam-Day Checklist', tags: ['ref'],
      chain: ["Pick the exam", "Study in blocks", "Practice questions", "Hands-on labs", "Exam-day tactics"],
      blurb: 'A simple plan for Network+ (N10-009) and Security+ (SY0-701), plus the tactics that save points. Always confirm current exam details on the official CompTIA site.',
      detail: `<strong>Network+ N10-009 domains</strong> (approximate weights): Networking Concepts 23%, Network Implementation 20%, Network Operations 19%, Network Security 14%, Network Troubleshooting 24%.

<strong>Security+ SY0-701 domains</strong>: General Security Concepts 12%, Threats, Vulnerabilities and Mitigations 22%, Security Architecture 18%, Security Operations 28%, Security Program Management and Oversight 20%.

<strong>Format (check CompTIA for current)</strong>: up to about 90 questions in 90 minutes: multiple choice plus performance-based questions (PBQs). Network+ passing score 720 (100 to 900 scale), Security+ 750.

<strong>8-week plan (example, 8 to 10 hours/week)</strong>
• Weeks 1-2: foundations and networking concepts (this course: Foundations, Network+).
• Weeks 3-5: Security+ domains in order, with notes and flashcards.
• Week 6: weak areas and hands-on labs (Packet Tracer, Wireshark, a SIEM demo, TryHackMe paths).
• Week 7: full practice exams under timed conditions, review every wrong answer.
• Week 8: light review, acronyms, ports, subnetting drills, rest.

<strong>Study methods that work</strong>
• <strong>Active recall</strong>: use the Today quiz and mark concepts only when you can explain them in your own words.
• <strong>Spaced repetition</strong>: revisit after 1 day, 1 week, 1 month.
• <strong>Teach it</strong>: explain a concept like gossip to a friend.
• <strong>Hands-on</strong>: build a small lab, capture packets, set up firewall rules, read logs.
• <strong>Practice exams</strong> from reputable sources. Aim for consistent 85%+ before booking.
• Do not rely on "brain dumps". They are unethical, against exam rules, and also often wrong.

<strong>Exam-day tactics</strong>
• Read the whole question and every option. Watch for FIRST, BEST, MOST, LEAST, NOT.
• Eliminate obviously wrong answers, then choose between the remaining ones.
• Think like a security manager, not a hacker: the "best" answer is often the most comprehensive, policy-aligned, least-privilege, or cheapest effective one.
• <strong>Flag and skip</strong> hard questions, return later.
• PBQs are at the start: skip them, do them after the multiple choice if time is short.
• Keep an eye on time: about 1 minute per question.
• Write down port numbers, subnet tables and mnemonics on the provided whiteboard when the test starts.
• Stay calm. If stuck, return to the principle: confidentiality, integrity, availability, least privilege, defense in depth.

<strong>After passing</strong>: add it to your profile, keep learning (CySA+, PenTest+, cloud certs, CISSP later), build projects, and keep your certification current (continuing education).

<strong>Remember the bigger picture</strong>: the goal is not a badge, it is the ability to protect systems and people. Keep building labs and writing up what you learn.

<strong>Suite tip</strong>: use the Connections graph to see how topics link (networking to attacks to defenses to crypto), and track your progress in the pill at the top.`,
      memory: 'Learn, lab, quiz, repeat. And on exam day: slow down on the first read, because the answer is often in one small word like NOT.',
      examTip: 'Skip PBQs at first. Bank the multiple-choice points, then spend the remaining time on simulations with a clear head.',
      facts: ["Network+ N10-009: 5 domains", "Security+ SY0-701: 5 domains", "About 90 questions in 90 minutes", "Skip PBQs first", "Aim for 85%+ on practice exams", "Verify current details with CompTIA"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);
