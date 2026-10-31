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
      blurb: 'Okay, so every hack, leak and meltdown in the news is really one of three dramas. Name which one is under attack and you are already thinking like a defender.',
      detail: `Okay, so here is the tea: every single security problem boils down to three questions. Three. That is the whole soap opera.
• <strong>Confidentiality</strong>: can only the right people <em>see</em> this? The nosy neighbor of the triad. Broken by data leaks, snooping, stolen laptops. Protected by encryption and access control (the bouncer with the clipboard).
• <strong>Integrity</strong>: can I trust that this has not been <em>changed</em>? The "somebody edited my homework" drama. Broken by tampering, malware that rewrites files, a rogue admin. Protected by hashes (a fingerprint for data), digital signatures, change control.
• <strong>Availability</strong>: can people <em>use</em> it when they need it? The "the shop is closed and you are starving" drama. Broken by DDoS (a mob of fake customers clogging the door), ransomware, power cuts. Protected by backups, redundancy, DDoS protection.

Juicy examples:
• A hospital's patient records get posted online: confidentiality took the hit.
• Someone quietly changes a drug dosage in a database: integrity. Scarier than a leak, honestly, because nobody notices.
• Ransomware locks every computer: availability.

Companion ideas (the exam loves these, so keep them in your pocket):
• <strong>Authenticity</strong>: is it really from who it says? Or is it a catfish?
• <strong>Non-repudiation</strong>: the sender cannot say "wasn't me". Digital signatures are the receipts that shut that down.
• <strong>AAA</strong>: authentication, authorization, accounting. Coming up in its own gossip session soon.

Plot twist: the three fight each other. More of one costs you another. A vault with no door is perfectly confidential and totally unavailable. Congrats, nobody can steal it, nobody can use it either. Real security is <strong>balance for the risk</strong>, not maximum locks on everything.

Link to the suite: the BCI and EEG data from the Neuro course is deeply personal. Who gets to see your brain data (confidentiality) and whether the recording was secretly altered (integrity) both matter a lot.`,
      memory: 'CIA = Can I Access it? (Availability), Is it Accurate? (Integrity), Is it Concealed from the nosy neighbors? (Confidentiality).',
      examTip: 'Exam trick, the detective question: "what got harmed?" Data exposed means confidentiality, data altered means integrity, service down means availability. Easy points, do not overthink it.',
      facts: ["Confidentiality, Integrity, Availability", "Encryption protects confidentiality", "Hashes protect integrity", "Backups protect availability", "Non-repudiation = cannot deny", "Balance the three for the risk"]
    },
    {
      id: 'threat-actors', title: 'Threat Actors and Motives', tags: ['basics', 'sec'],
      chain: ["Who is attacking?", "Why do they do it?", "What resources do they have?", "How sophisticated?", "Defend based on who you face"],
      blurb: 'Okay, so not every attacker is a hoodie-wearing genius in a dark room. Knowing who is coming for you, and why, decides which defenses are actually worth paying for.',
      detail: `Meet the rogues gallery. Types of <strong>threat actors</strong> (the people or groups who might attack you):
• <strong>Script kiddies</strong> (unskilled): download ready-made tools and press the big red button. Low skill, but a toddler with a flamethrower can still do damage.
• <strong>Hacktivists</strong>: ideology drives them. Defacing websites, DDoS, leaking documents. They are loud because they want attention.
• <strong>Organized crime</strong>: money, money, money. Ransomware, fraud, stolen card data. Plot twist: they run like real companies, with help desks and everything.
• <strong>Nation-state / APT</strong> (advanced persistent threat): spies and saboteurs with government budgets. High skill, patient, well-funded. They will wait months in your network.
• <strong>Insiders</strong>: employees or contractors, malicious or just careless. The juiciest one, because they already have the keys.
• <strong>Competitors</strong>: industrial espionage. Your rival wants your recipe.
• <strong>Shadow IT</strong>: staff using unapproved tools behind IT's back. Not a villain, but a risk source nobody can see.

<strong>Motivations</strong>: financial gain, espionage, disruption, ideology or revenge, fun and challenge, war.

<strong>Attributes</strong> (exam favorites): internal vs external, resources and funding, level of sophistication.

<strong>Hat colors</strong> (yes, it is a Western movie):
• <strong>White hat</strong>: authorized and ethical. The pentesters (people paid to break in, legally).
• <strong>Black hat</strong>: malicious. The villain.
• <strong>Gray hat</strong>: no permission but no malice. Still often illegal, "I was just curious" does not impress a judge.
• <strong>Blue/red/purple teams</strong>: blue defends, red attacks (with permission), purple gets them to actually talk to each other.

<strong>Threat intelligence</strong>: the gossip network of security. Information about attackers' tactics and indicators (IoCs, the footprints they leave), shared via feeds, ISACs (industry sharing clubs), and frameworks like MITRE ATT&CK.

The tea nobody tells you: the most common real-world story is boring. Criminals looking for easy money via phishing, weak passwords and unpatched systems. You rarely need to be safe from a nation-state to beat most attacks. You just need to not be the easiest target on the street.`,
      memory: 'Money, Spies, Rage, Fun: criminals, nation-states, hacktivists and script kiddies map to the four biggest motives.',
      examTip: 'Insiders are the special drama queen: they walk right past the perimeter defenses because they already live inside. Least privilege and monitoring are the controls that matter most against them.',
      facts: ["Script kiddie: low skill", "Organized crime: money", "APT: nation-state, patient", "Insider: already has access", "White, black, gray hat", "Red attacks, blue defends"]
    },
    {
      id: 'risk-basics', title: 'Risk: Likelihood Times Impact', tags: ['basics', 'sec'],
      chain: ["Threat meets vulnerability", "Likelihood and impact", "Risk = likelihood x impact", "Decide: accept, avoid, transfer, mitigate", "Residual risk remains"],
      blurb: 'Okay, so you cannot fix everything. Nobody can. Risk is the gossip-sorted list that tells you which fire to put out first.',
      detail: `First, the cast of characters (<strong>terms</strong>):
• <strong>Asset</strong>: something of value (data, server, reputation). The thing everyone is fighting over.
• <strong>Threat</strong>: something that could cause harm (attacker, fire, flood). The troublemaker.
• <strong>Vulnerability</strong>: a weakness (unpatched software, weak password). The unlocked window.
• <strong>Risk</strong>: the chance a threat exploits a vulnerability, and the damage if it does. The troublemaker finds the unlocked window.

The golden formula: <strong>Risk = likelihood x impact</strong>. Likely and brutal? Panic. Unlikely and tiny? Go have lunch.

<strong>Quantitative formulas</strong> (exam classics, the juicy math):
• <strong>SLE</strong> (single loss expectancy) = asset value x exposure factor. How much one bad day costs.
• <strong>ARO</strong> (annualized rate of occurrence): how often that bad day shows up per year.
• <strong>ALE = SLE x ARO</strong>. The yearly bill for bad days.
Example with real numbers: a server worth 100,000 would lose 40% in a breach (SLE = 40,000). Expected once every 4 years (ARO = 0.25). ALE = 10,000 per year. A control that costs 2,000 per year and cuts risk by 80% saves 8,000. Worth it, easy yes.

<strong>Qualitative</strong>: no math, just rate low, medium or high on a risk matrix (the heat map with the scary red corner).

<strong>Risk responses</strong> (what you do about the drama):
• <strong>Mitigate</strong>: reduce it (patch, firewall).
• <strong>Transfer</strong>: shift it to someone else (insurance, outsourcing). Make it their problem, for a fee.
• <strong>Avoid</strong>: stop the risky activity entirely.
• <strong>Accept</strong>: live with it, documented and signed (when the fix costs more than the risk).
• <strong>Residual risk</strong>: what is left after controls. It never hits zero, sorry. <strong>Risk appetite</strong>: how much the organization is willing to stomach.

<strong>Rule of thumb</strong>: never spend more on a control than the asset or loss it protects. Do not buy a 5,000 safe for a 50 watch.

Link to the Math course: expected value and probability. Same math, different uniform.`,
      memory: 'Four Ms: Mitigate, Move (transfer), Maintain (accept), Make it go away (avoid).',
      examTip: 'Keyword spotting wins here. Insurance in the story means "transfer". Someone signs off and moves on means "accept".',
      facts: ["Risk = likelihood x impact", "ALE = SLE x ARO", "SLE = asset value x exposure factor", "Mitigate, transfer, avoid, accept", "Residual risk remains", "Control cost should be below the loss"]
    },
    {
      id: 'defense-in-depth', title: 'Defense in Depth', tags: ['basics', 'arch'],
      chain: ["No single lock is enough", "Layer many controls", "Physical, network, host, app, data", "Attackers must beat all", "Failure of one is survivable"],
      blurb: 'Okay, so a castle has a moat, walls, gates, guards and an inner keep. Nobody trusts just one wall. Security works the same: assume each layer will eventually flop.',
      detail: `The idea: <strong>layer</strong> independent controls so one failure does not mean total disaster. Every layer is a gatekeeper with a different personality.

Layers (outside in):
1. <strong>Policies and training</strong> (people). The humans, who are always the plot twist.
2. <strong>Physical</strong>: fences, badges, locks, cameras.
3. <strong>Perimeter</strong>: firewalls, DDoS protection. The loud bouncer at the front.
4. <strong>Network</strong>: segmentation (splitting the network into rooms), IDS/IPS (the alarm system that watches traffic), VPN.
5. <strong>Host / endpoint</strong>: patching, EDR (a security guard living on each computer), hardening, disk encryption.
6. <strong>Application</strong>: input validation, authentication, WAF (a firewall that understands web apps).
7. <strong>Data</strong>: encryption, backups, DLP (stops data walking out the door), access control.

Properties of a good layered defense:
• <strong>Diversity</strong>: different vendors and technologies, so one bug does not break everything. Do not hire the same type of guard twice.
• <strong>Independence</strong>: one layer failing does not drag the others down with it.
• <strong>Detection plus prevention</strong>: assume somebody gets in, so also notice and respond.

Examples, a phishing email versus a stack of layers:
• Email filter (layer 1) misses it. User training (2) hopefully spots it. If not, MFA stops the stolen password (3). EDR catches the malware (4). Segmentation limits the spread (5). Backups save the day (6). Six chances to stop one bad email.
• Home version: lock, alarm, camera, safe.

Related tea: <strong>security through obscurity</strong> (hiding things as your only defense) is NOT a layer to rely on. "Nobody will find my secret URL" is not a plan. It might add a sliver, but it is not a real control.

Also called "layered security". Pair it with <strong>least privilege</strong> and <strong>zero trust</strong>, which is the very next gossip.`,
      memory: 'Onion, not eggshell. Many thin layers beat one thick shell, and an onion makes the attacker cry.',
      examTip: 'Defense in depth means different types of controls at different layers (technical, physical, administrative). Three firewalls in a row is not depth, it is just one layer wearing three hats.',
      facts: ["Layered controls", "Assume each layer can fail", "Diversity of controls", "Prevention and detection", "Obscurity is not a control", "Pair with least privilege"]
    },
    {
      id: 'least-privilege-zero-trust', title: 'Least Privilege and Zero Trust', tags: ['basics', 'arch'],
      chain: ["Give only the access needed", "For only the time needed", "Never trust by location", "Verify every request", "Assume breach"],
      blurb: 'Okay, so two quiet principles stop most disasters: do not hand out keys nobody needs, and do not trust someone just because they are standing inside the building.',
      detail: `<strong>Least privilege</strong>: users, apps and services get the <strong>minimum</strong> access to do the job. Not a drop more. Stingy on purpose.
• A receptionist does not need database admin rights. Why would she?
• A web server process should not run as root (the all-powerful account). If it gets hacked, the attacker inherits a crown.
• Related cousins: <strong>need to know</strong>, <strong>separation of duties</strong> (no one person can complete a critical action alone, like approving AND paying invoices, otherwise hello fraud), and <strong>job rotation</strong> (someone else eventually sees what you were up to).
• Techniques: role-based access (RBAC), just-in-time admin access (powers that expire), regular access reviews, removing accounts when people leave. Ex-employees with live accounts are a classic.

<strong>Why it matters</strong>: when an account gets hacked, the damage equals whatever that account could do. Smaller privileges, smaller blast radius.

<strong>Zero trust</strong>: the old model was "hard shell, soft inside". Trust anything on the corporate network, like a party where nobody checks the guest list after the front door. Attackers who got in could roam freely. Zero trust says no way:
• <strong>Never trust, always verify</strong>, even from inside.
• Authenticate and authorize each request using identity, device health, location, behavior.
• <strong>Microsegmentation</strong>: tiny network zones, so access is per application, not "you are in, enjoy everything".
• <strong>Assume breach</strong>: monitor and limit movement. Act like the bad guy is already here, because statistically he might be.
• Policy engine and policy enforcement points (NIST SP 800-207 describes this).

Why now: remote work, cloud, and phones erased the old perimeter. There is no "inside" anymore.

Putting them together: zero trust decides <em>whether</em> a request is allowed. Least privilege decides <em>how much</em>. Bouncer and wallet limit.

Practical steps: turn on MFA, remove standing admin rights, segment networks, log everything.

Home analogy: a visitor in your house should not get the key to your safe just because they came through the front door.`,
      memory: 'Least privilege: only the keys you need. Zero trust: even with a badge, show it again at every single door.',
      examTip: 'Zero trust is a strategy, not a product. If a vendor says "buy our zero trust box", side-eye them hard.',
      facts: ["Minimum access needed", "Separation of duties", "Zero trust: never trust, always verify", "Assume breach", "Microsegmentation", "NIST SP 800-207"]
    },
    {
      id: 'aaa-identity', title: 'AAA: Authentication, Authorization, Accounting', tags: ['basics', 'sec'],
      chain: ["Who are you? (authentication)", "What may you do? (authorization)", "What did you do? (accounting)", "Factors: know, have, are", "Together they control access"],
      blurb: 'Okay, so every login is a three-act play: prove who you are, get only what you are allowed, and leave a trail the gossips can read later.',
      detail: `<strong>Authentication (AuthN)</strong>: proving identity. "Prove you are really you."
Factors (the ways to prove it):
• <strong>Something you know</strong>: password, PIN. Can be guessed or stolen.
• <strong>Something you have</strong>: phone, hardware key, smart card. Can be lost.
• <strong>Something you are</strong>: fingerprint, face, iris (biometrics). Cannot be changed if leaked, awkward.
• <strong>Somewhere you are</strong>: location/IP. <strong>Something you do</strong>: behavior, like how you type.
<strong>MFA</strong> = two or more DIFFERENT factors. Plot twist: two passwords is not MFA. It is the same factor twice, wearing a fake mustache.

<strong>Authorization (AuthZ)</strong>: after login, decide what you are allowed to touch (permissions, roles, policies). The guest list inside the club.
• <strong>DAC</strong> (discretionary): the owner decides (file permissions). Generous host.
• <strong>MAC</strong> (mandatory): the system enforces labels (classified data). Strict, no negotiating.
• <strong>RBAC</strong> (role-based): by job role. <strong>ABAC</strong> (attribute-based): rules over attributes (department, time, device). Fancy and flexible.

<strong>Accounting (auditing)</strong>: record who did what, when. This is the security camera footage. Logs enable detection, forensics and non-repudiation (no more "wasn't me").

Protocols you will meet:
• <strong>RADIUS</strong> and <strong>TACACS+</strong>: central AAA for network devices and Wi-Fi.
• <strong>Kerberos</strong>: ticket-based authentication in Windows domains. Think concert wristband.
• <strong>LDAP</strong>: directory lookups, the company phone book. <strong>SAML, OAuth 2.0, OpenID Connect</strong>: web single sign-on, "log in with Google" and friends.

<strong>Biometric terms</strong>: <strong>FAR</strong> (false accept rate: an imposter walks in) and <strong>FRR</strong> (false reject rate: the real you gets blocked). Tighten one and the other gets worse. The point where they are equal is the <strong>CER/EER</strong>.

Common mistake: mixing up authentication and authorization. Logging in correctly does not mean you can open every file. Getting into the building is not the same as getting into the CEO's office.`,
      memory: 'Authentication = ID at the club door. Authorization = which rooms you may enter. Accounting = the camera logging you all night.',
      examTip: 'MFA needs different CATEGORIES of factors. A password plus a PIN is two "know" factors, so it is still single-factor. Classic trap.',
      facts: ["Know, have, are", "MFA = different factors", "RBAC and ABAC", "RADIUS and TACACS+", "Kerberos uses tickets", "FAR vs FRR"]
    },
    {
      id: 'internet-basics', title: 'How the Internet Works (Fast Tour)', tags: ['basics', 'net'],
      chain: ["Devices have IP addresses", "DNS turns names into IPs", "Packets hop across routers", "TCP makes it reliable", "HTTP carries web pages"],
      blurb: 'Okay, so you type a web address and a page appears in under a second. Behind the scenes it is a six-step relay race with a lot of gossiping. Here is the whole thing in one go.',
      detail: `What happens when you open <code>example.com</code>, step by step:
1. <strong>DNS lookup</strong>: your computer asks a DNS server (the internet's phone book) "what is the IP address of example.com?" and gets back something like 93.184.216.34. Names are for humans, numbers are for machines.
2. <strong>Routing</strong>: your data gets chopped into <strong>packets</strong> (little envelopes). Each is passed from router to router across the internet toward that IP, like a note passed around a classroom.
3. <strong>TCP connection</strong>: a three-way handshake (SYN, SYN-ACK, ACK) sets up a reliable channel. "Hey, you there?" "Yep, you there?" "Yep." Polite.
4. <strong>TLS</strong>: client and server agree on encryption keys so nobody in the middle can read the traffic. That is the padlock, HTTPS.
5. <strong>HTTP request</strong>: "GET /index.html". The server replies with the page.
6. Your browser draws the page, possibly asking for more files (images, scripts).

Real numbers:
• A round trip across a continent takes about 50 to 150 ms.
• The speed of light in fiber is about 200,000 km/s, so New York to London (5,600 km) has a minimum one-way delay of about 28 ms. Physics is the one rival you cannot beat.
• Home broadband: 100 Mbit/s to 1 Gbit/s.

The players:
• <strong>ISPs</strong> carry traffic. <strong>BGP</strong> is how networks announce which IP ranges they hold. It is basically networks gossiping "I know the way to that address!" and mostly believing each other.
• <strong>CDNs</strong> keep copies of content near users, so you do not wait on a server across the planet.
• <strong>Certificate authorities</strong> vouch for website identities. The notaries of the web.

Where attacks fit in: DNS can be spoofed (a fake phone book entry), packets can be sniffed on open Wi-Fi, fake sites can imitate real ones, servers can be overloaded. Each step has a matching defense (DNSSEC, TLS, certificates, rate limiting).

This overview gets expanded in the Network+ section. Keep it as your map.`,
      memory: 'Name, route, connect, encrypt, ask. DNS, IP, TCP, TLS, HTTP: the five stops of every web page.',
      examTip: 'When something "cannot reach a site", play detective and ask which stop failed: name resolution (DNS), reachability (IP/routing), port (TCP), or the application (HTTP).',
      facts: ["DNS: name to IP", "TCP: SYN, SYN-ACK, ACK", "TLS gives the padlock", "HTTP carries pages", "BGP routes between networks", "Light in fiber: 200,000 km/s"]
    },
    {
      id: 'os-basics', title: 'Operating System Basics: Linux and Windows', tags: ['basics'],
      chain: ["Kernel manages hardware", "Users and permissions", "Files and processes", "Logs record events", "Hardening reduces risk"],
      blurb: 'Okay, so you cannot defend a system you do not understand. Time to learn how files, users and processes gossip with each other on Linux and Windows.',
      detail: `<strong>Linux basics</strong>
• Everything is a file. Yes, everything. Key paths: <code>/etc</code> (config), <code>/var/log</code> (logs, the diary), <code>/home</code> (users), <code>/tmp</code>.
• Users: <strong>root</strong> (UID 0) can do anything, the king of the castle. Regular users use <code>sudo</code> to borrow the crown for admin tasks.
• <strong>Permissions</strong>: read (4), write (2), execute (1) for owner, group, others. <code>chmod 755 file</code> = owner rwx (7), group r-x (5), others r-x (5). <code>chmod 600</code> = only owner reads and writes (perfect for private keys).
• Commands: <code>ls, cd, cat, grep, find, ps, top, chmod, chown, sudo, ssh, systemctl, journalctl</code>.

<strong>Windows basics</strong>
• <strong>Registry</strong> (the giant settings database), <strong>services</strong>, <strong>Active Directory</strong> (central user and computer management in companies, the HR department of the network).
• Users and groups (Administrators). <strong>UAC</strong> is the nagging pop-up that asks before admin actions.
• NTFS permissions (ACLs, lists of who can do what). Event Viewer shows logs. PowerShell is the modern shell.
• Key built-ins: Defender, BitLocker (disk encryption), Group Policy.

<strong>Concepts for both</strong>
• <strong>Processes</strong>: running programs. Look for unknown or high-CPU ones. The suspicious guest at the party.
• <strong>Services/daemons</strong>: background programs. Disable the ones you do not need, every extra one is another door.
• <strong>Updates</strong>: patch regularly. Unpatched systems are the number one gift to attackers.
• <strong>Logs</strong>: login attempts, errors, changes. The system tattles on everybody.
• <strong>Hardening</strong>: remove unused software, close unused ports, strong passwords/MFA, least privilege, encrypt disks, enable a firewall.

<strong>File integrity</strong>: hashes (<code>sha256sum</code>) reveal sneaky changes. One flipped bit, totally different hash.

Practice: install a Linux VM (Ubuntu), explore with the terminal, read <code>/var/log/auth.log</code> to see who has been logging in. Great for understanding what attackers leave behind and what defenders see.`,
      memory: 'Linux permissions: r=4, w=2, x=1. Add them per group: 7 = rwx, 6 = rw-, 5 = r-x, 4 = r--.',
      examTip: 'chmod 777 means "anyone can do anything". It fixes your problem and creates ten bigger ones. Prefer 750 or 640.',
      tryTip: 'Install Ubuntu in a VM. Run <code>ls -l /etc/passwd /etc/shadow</code> and notice which one regular users cannot read. Ask yourself why the passwords file is the shy one.',
      facts: ["root = UID 0", "chmod 755 = rwxr-xr-x", "Logs live in /var/log", "Windows: Active Directory", "BitLocker encrypts disks", "Disable unused services"]
    },
    {
      id: 'command-line-essentials', title: 'Command-Line Essentials', tags: ['basics'],
      chain: ["Terminal is a text conversation", "Navigate and read files", "Pipe commands together", "Network tools", "Script repeated tasks"],
      blurb: 'Okay, so the terminal looks scary until you realize it is just very fast typing with a few dozen words you need. It is a text chat with your computer, and the computer never ghosts you.',
      detail: `<strong>Navigation and files (Linux/macOS, and similar in PowerShell)</strong>
• <code>pwd</code> where am I. <code>ls -la</code> list with details. <code>cd dir</code> move.
• <code>cat file</code> show. <code>less file</code> scroll. <code>head/tail</code> start/end of a file. <code>tail -f</code> follow a log live, like watching gossip arrive in real time.
• <code>grep "word" file</code> find lines. <code>find / -name file</code> search.
• <code>cp, mv, rm, mkdir</code>. Careful with <code>rm -r</code>, there is no recycle bin. Gone means gone.

<strong>Pipes</strong>: send the output of one command into another. Each command is a gossip passing the story along.
<code>cat access.log | grep "404" | sort | uniq -c | sort -rn | head</code>
This counts the most common 404 errors (the "page not found" ones). Pipes are a log analyst's best friend.

<strong>Network tools</strong>
• <code>ping host</code> reachable? <code>traceroute host</code> (Windows: <code>tracert</code>) the path it takes.
• <code>nslookup / dig name</code> DNS. <code>ip addr</code> (Windows: <code>ipconfig</code>) your addresses.
• <code>ss -tuln</code> or <code>netstat -an</code> open ports and connections. Who is talking to whom.
• <code>curl url</code> fetch a web page. <code>ssh user@host</code> remote shell.

<strong>Text tools</strong>: <code>sort, uniq, wc, cut, awk, sed</code>. The slicing and dicing crew.

<strong>Help</strong>: <code>man command</code>, <code>command --help</code>. When in doubt, ask the manual.

<strong>Scripting</strong>: put commands in a file with <code>#!/bin/bash</code>, <code>chmod +x</code>, run. Python is the other popular choice for security automation.

<strong>Habits</strong> (the juicy survival tips)
• Read a command before pasting it from the internet. Never run something you do not understand, especially with <code>sudo</code>. Random strangers online are not your friends.
• Use tab completion and history (up arrow, Ctrl+R). Lazy typing is smart typing.
• Try destructive commands in a VM first.

On Windows: PowerShell (<code>Get-Process, Get-Service, Get-EventLog</code>), and the classic <code>cmd</code> tools.`,
      memory: 'Pipe = a conveyor belt of text: each command does one small job and hands the result to the next.',
      examTip: 'Learn grep, pipes, and tail -f. They turn a thousand-line log into the three lines that matter.',
      tryTip: 'Run <code>history | awk \'{print $2}\' | sort | uniq -c | sort -rn | head</code> to see your most-used commands. Your terminal habits, exposed.',
      facts: ["ls, cd, cat, grep", "Pipes chain commands", "tail -f follows logs", "ping, traceroute, dig", "ss shows open ports", "Read commands before running"]
    },
    {
      id: 'ethics-law', title: 'Ethics, Law and Responsible Practice', tags: ['basics', 'off'],
      chain: ["Authorization is everything", "Written permission", "Scope and rules", "Report responsibly", "Unauthorized access is a crime"],
      blurb: 'Okay, so the line between a security professional and a criminal is permission. Not skill, not intent. Permission. Remember that one.',
      detail: `<strong>The golden rule</strong>: only test systems you <strong>own</strong> or have <strong>explicit written permission</strong> to test. Port-scanning, probing or "just looking" at someone else's system without permission can be illegal, even with good intentions. The law does not care that you were being nice.

Laws (examples, varies by country):
• <strong>USA</strong>: Computer Fraud and Abuse Act (CFAA). <strong>UK</strong>: Computer Misuse Act. <strong>EU</strong>: national laws plus directives. Many countries have similar laws.
• <strong>Privacy and data protection</strong>: GDPR (EU), CCPA (California), HIPAA (US health data).
This is general education, not legal advice.

<strong>Professional practice</strong> (how the good guys do it)
• <strong>Scope and rules of engagement (RoE)</strong>: exactly which systems, which times, which techniques are allowed. Color inside the lines.
• <strong>Authorization letter</strong>: the famous "get out of jail free" card. Carry it.
• <strong>Confidentiality</strong>: never share what you find outside the engagement. What happens in the audit stays in the audit.
• <strong>Do no harm</strong>: avoid outages and data loss. Stop if you hit something critical or out of scope.
• <strong>Report</strong> findings clearly, so the owner can actually fix things.

<strong>Responsible disclosure</strong>: if you stumble on a bug in someone else's system, report privately to the owner (security.txt, a security@ address, or a bug bounty program) and give them time (often 90 days) to fix it before going public. Do not exploit it, copy data or demand money. That last one is extortion, not a business model.

<strong>Bug bounties</strong>: HackerOne, Bugcrowd and company programs give you legal permission within their rules. Read the scope carefully, because out of scope means out of luck.

<strong>Safe places to practice</strong>: your own lab VMs, Hack The Box, TryHackMe, OverTheWire, PortSwigger Academy, DVWA. All built for exactly this.

<strong>Codes of ethics</strong>: (ISC)2 and ISACA codes: protect society, act honorably, provide diligent service, advance the profession.

Ethics in this course: everything offensive is taught as <em>concepts to understand and defend against</em>, not as instructions to attack real targets. Authorized lab use only, always.`,
      memory: 'Permission slip first, scan second. "I was just curious" is not a legal defense.',
      examTip: 'Before any test: scope, written authorization, contact for emergencies, and a plan to stop. Missing any one of these means the test is not ready to go.',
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
      blurb: 'Okay, so a network is a stack of layers, and each layer minds its own business and gossips only with the neighbors above and below. Plot twist: this one model is the shared slang of every network person alive, and a big chunk of the exam.',
      detail: `Okay, so the <strong>OSI model</strong> is 7 layers, and every layer has exactly one small job. Think of it as a office building where nobody does anyone else's work. Top to bottom:
7. <strong>Application</strong>: the user-facing drama. HTTP, DNS, SMTP live here.
6. <strong>Presentation</strong>: the translator and bodyguard. Encoding, encryption, compression (TLS usually gets parked here).
5. <strong>Session</strong>: the host who opens, manages and closes conversations.
4. <strong>Transport</strong>: end-to-end delivery. <strong>TCP</strong> is the reliable, needy friend and <strong>UDP</strong> is the fast one who never texts back. PDU (the name for a chunk of data at that layer): <strong>segment</strong> (TCP) or datagram (UDP). This is also where ports live.
3. <strong>Network</strong>: logical addressing and routing. <strong>IP</strong> and routers. PDU: <strong>packet</strong>.
2. <strong>Data Link</strong>: local delivery with MAC addresses, aka switch territory. PDU: <strong>frame</strong>.
1. <strong>Physical</strong>: cables, radio, raw bits. Not glamorous, always blamed.

The <strong>TCP/IP model</strong> is the busy real-world cousin with only 4 layers: Application (OSI 5 to 7 squashed together), Transport, Internet, Network Access (OSI 1 and 2).

<strong>Encapsulation</strong> is the juicy part. Your data goes down the stack and every layer slaps its own header on it, like passing a note through five nosy friends who each add a sticky label. Data, then Segment (adds ports), then Packet (adds IPs), then Frame (adds MACs), then Bits.

<strong>Which device gossips at which layer</strong>: hub (1), switch (2), router (3), firewall (3 to 7), load balancer (4 to 7).

<strong>Troubleshooting by layer</strong>, a.k.a. who to blame:
• Cable unplugged or link light off: layer 1.
• Wrong VLAN, MAC, duplex: layer 2.
• Wrong IP, gateway, routing: layer 3.
• Port blocked, service down: layer 4.
• App bug or credentials: layer 7.

Mnemonic top-down: "All People Seem To Need Data Processing". Bottom-up: "Please Do Not Throw Sausage Pizza Away".`,
      memory: 'Layers 1 to 7 are a gossip chain: Physical, Data link, Network, Transport, Session, Presentation, Application. "Please Do Not Throw Sausage Pizza Away", and yes, the pizza is the whole reason you will remember it.',
      examTip: 'The tea on PDUs by layer: bits (1), frames (2), packets (3), segments (4). If a question drops MAC addresses, think layer 2. IP addresses, layer 3. Ports, layer 4. Easy points.',
      facts: ["7 OSI layers", "L2 frame, L3 packet, L4 segment", "Switch = layer 2", "Router = layer 3", "Encapsulation adds headers", "TCP/IP has 4 layers"]
    },
    {
      id: 'ipv4-subnetting', title: 'IPv4 Addressing and Subnetting', tags: ['net'],
      chain: ["32-bit address", "Network part + host part", "Mask or /prefix divides them", "Hosts = 2^h - 2", "Private ranges stay local"],
      blurb: 'Okay, so subnetting looks like black magic until you spot the tea: it is just powers of two wearing a trench coat. Learn the trick once and it becomes embarrassingly fast.',
      detail: `Okay, so an <strong>IPv4 address</strong> is 32 bits, written as four decimal bytes: <code>192.168.1.10</code>. That is your house number on the internet street.

The <strong>subnet mask</strong> (or <strong>CIDR prefix</strong>, the slash number) says how many of those bits are the network part, aka the neighborhood. The rest is the house.
• /24 = 255.255.255.0: 24 network bits, 8 host bits.
• /16 = 255.255.0.0. /8 = 255.0.0.0.

<strong>Hosts per subnet = 2^(host bits) - 2</strong>. Why minus 2? Because two addresses are already taken: the network address and the broadcast. Drama.
• /24: 2^8 - 2 = <strong>254</strong> hosts.
• /26: 6 host bits: 2^6 - 2 = <strong>62</strong> hosts. Block size 64.
• /27: 30 hosts (block 32). /28: 14 (block 16). /30: 2 hosts (point-to-point links, the tiny couples-only subnet).

<strong>Subnetting example</strong>: split 192.168.1.0/24 into /26 subnets (block size 64):
• 192.168.1.0 to .63 (network .0, broadcast .63, usable .1 to .62)
• 192.168.1.64 to .127
• 192.168.1.128 to .191
• 192.168.1.192 to .255

Quick method, the juicy shortcut: block size = 256 - mask value in the interesting octet. /26 mask octet 192, so 256 - 192 = 64. Done. No wizard needed.

<strong>Private ranges (RFC 1918)</strong>, the addresses that never leave the house: <strong>10.0.0.0/8</strong>, <strong>172.16.0.0/12</strong> (172.16 to 172.31), <strong>192.168.0.0/16</strong>. Not routed on the internet, so they need NAT to go out.
• <strong>APIPA</strong> 169.254.0.0/16: the self-assigned panic address when DHCP ghosts you. <strong>Loopback</strong> 127.0.0.1 (talking to yourself). <strong>Multicast</strong> 224.0.0.0/4.

<strong>Special addresses</strong>: network address (all host bits 0), broadcast (all 1s, shouts to everyone), default gateway (the router on your subnet, your door to the outside world).

<strong>Classes</strong> (historic, the old money): A 1-126, B 128-191, C 192-223. Modern networks use CIDR.

<strong>NAT/PAT</strong>: many private hosts share one public IP, using different ports. One roof, many roommates.

Why security cares: segmentation by subnet limits how far an attacker can wander, and firewall rules use CIDR ranges.`,
      memory: 'Block size = 256 minus the mask byte. /26 mask 192, block 64. Powers of two are the whole secret: 2, 4, 8, 16, 32, 64, 128, 256. Memorize them like phone numbers of your exes.',
      examTip: 'Usable hosts = total minus 2. A /30 has 4 addresses but only 2 hosts. Everybody forgets the network and broadcast addresses, and the exam knows it.',
      tryTip: 'Write down 10 subnets by hand: for 10.1.0.0/20, list the block size (16 in the third octet) and the first three ranges. Then check yourself with an online calculator and enjoy being right.',
      facts: ["IPv4 = 32 bits", "/24 = 254 hosts", "/26 = 62 hosts", "Private: 10/8, 172.16/12, 192.168/16", "APIPA: 169.254.x.x", "Block size = 256 - mask byte"]
    },
    {
      id: 'ipv6', title: 'IPv6', tags: ['net'],
      chain: ["128-bit addresses", "Hex, with :: shortcut", "Built-in autoconfiguration", "No need for NAT", "Link-local, global, unique-local"],
      blurb: 'Okay, so IPv4 ran out of addresses. Plot twist: IPv6 has so many that every grain of sand on Earth could get its own, and then some.',
      detail: `Okay, so <strong>IPv6</strong> addresses are <strong>128 bits</strong>, written as eight groups of four hex digits: <code>2001:0db8:0000:0000:0000:0000:0000:0001</code>. Yes, it is a mouthful. There is a shortcut.

<strong>Shortening</strong>, the gossip-friendly version:
1. Drop leading zeros in each group.
2. Replace ONE run of all-zero groups with <code>::</code>.
So the example becomes <code>2001:db8::1</code>. Much nicer.

Size: 2^128 = about 3.4 x 10^38 addresses. IPv4 is basically a studio apartment next to this.

<strong>Address types</strong>, meet the cast:
• <strong>Global unicast</strong> (public): 2000::/3. Example 2001:db8::/32 is the documentation range.
• <strong>Link-local</strong>: <strong>fe80::/10</strong>. Automatic on every interface, only works on the local link, like talking to your next-door neighbor over the fence.
• <strong>Unique local</strong> (private-ish): fc00::/7 (usually fd00::/8).
• <strong>Loopback</strong>: <strong>::1</strong>. <strong>Unspecified</strong>: ::.
• <strong>Multicast</strong>: ff00::/8. (No broadcast in IPv6. The group chat replaced the megaphone.)
• <strong>Anycast</strong>: one address, answered by the nearest of many servers.

<strong>Autoconfiguration</strong>, hosts that do their own paperwork:
• <strong>SLAAC</strong>: the router advertises a prefix (/64) and the host builds its own address. DHCPv6 is optional.
• <strong>NDP</strong> (Neighbor Discovery Protocol) replaces ARP.

<strong>Standard subnet</strong>: /64 (64 bits for the host part).

<strong>Transition methods</strong> (IPv4 and IPv6 awkwardly sharing a house): <strong>dual stack</strong> (run IPv4 and IPv6 together), tunneling (6to4, Teredo), NAT64.

<strong>Security notes</strong>, the actual tea
• IPv6 does not remove the need for a firewall. NAT was never real security anyway.
• Many networks forget to secure IPv6 while it is enabled by default. Attackers absolutely use it.
• Rogue Router Advertisements can redirect traffic (RA Guard on switches stops the impostor).
• IPsec was designed in, but is optional in practice.

Exam favorites: shortening addresses, link-local fe80::, the loopback ::1, and the fact that there is no broadcast.`,
      memory: 'IPv6: 128 bits, 8 groups of hex, one "::" allowed per address, fe80 means link-local, ::1 means "me, myself and I".',
      examTip: 'You can use "::" only ONCE in an address. Use it twice and nobody can tell how many zeros each one swallowed. Classic trick question.',
      facts: ["128-bit addresses", "fe80::/10 = link-local", "::1 = loopback", "No broadcast", "SLAAC autoconfig", "Standard subnet is /64"]
    },
    {
      id: 'tcp-udp-ports', title: 'TCP, UDP and Common Ports', tags: ['net', 'sec'],
      chain: ["TCP: reliable, connection-oriented", "Three-way handshake", "UDP: fast, no guarantees", "Ports pick the service", "Memorize the common ones"],
      blurb: 'Okay, so data travels two ways: the clingy reliable way (TCP) and the fire-and-forget way (UDP). Ports are the phone extensions of the internet, and you need the common ones in your head.',
      detail: `<strong>TCP</strong> is the reliable, slightly needy one. Handshake, ordered delivery, retransmission, flow control. Used for web, email, file transfer.
<strong>Three-way handshake</strong>, the awkward hello: client SYN ("hey?"), server SYN-ACK ("hey, you?"), client ACK ("yep"). Teardown uses FIN (polite goodbye) or RST (slamming the door).

<strong>UDP</strong> is the carefree one: no handshake, no guarantee, low delay. It yells the message and walks away. Used for DNS queries, streaming, VoIP, gaming, DHCP.

<strong>Ports</strong>: 16-bit numbers (0 to 65,535). The IP gets you to the building, the port gets you to the right desk. Well-known: 0 to 1023. Registered: 1024 to 49151. Dynamic/ephemeral: 49152 to 65535.

<strong>Must-know ports</strong>, the VIP list
• <strong>20/21</strong> FTP (data/control, unencrypted). <strong>22</strong> SSH, SFTP. <strong>23</strong> Telnet (unencrypted, a gossip leak).
• <strong>25</strong> SMTP. <strong>110</strong> POP3. <strong>143</strong> IMAP. (Secure: 465/587 SMTP, 995 POP3S, 993 IMAPS.)
• <strong>53</strong> DNS (UDP, TCP for big replies). <strong>67/68</strong> DHCP (UDP).
• <strong>80</strong> HTTP. <strong>443</strong> HTTPS. <strong>123</strong> NTP (UDP).
• <strong>161/162</strong> SNMP (UDP). <strong>389</strong> LDAP. <strong>636</strong> LDAPS.
• <strong>445</strong> SMB. <strong>3389</strong> RDP. <strong>514</strong> Syslog (UDP). <strong>69</strong> TFTP (UDP).
• <strong>1433</strong> MS SQL. <strong>3306</strong> MySQL. <strong>5432</strong> PostgreSQL.

<strong>Socket</strong> = IP + port. A connection is identified by source IP, source port, destination IP, destination port, and protocol. That is its full government name.

<strong>Stateful vs stateless</strong>: stateful firewalls remember connections and allow return traffic automatically, like a bouncer who remembers who went out for a smoke. Stateless filters check each packet alone, with zero memory.

<strong>Security notes</strong>
• Prefer encrypted versions: SSH over Telnet, SFTP/FTPS over FTP, HTTPS over HTTP.
• Close ports you do not use. Open ports are the attack surface, aka unlocked doors.
• SYN flood: an attacker sends a pile of SYNs and never finishes the handshake, so the server wastes resources waiting for ghosts. Mitigated by SYN cookies and rate limiting.`,
      memory: 'Secure pairs: 22 (SSH) replaces 23 (Telnet), 443 replaces 80, 993/995 replace 143/110. Nail 22, 25, 53, 80, 443 first and you are already ahead.',
      examTip: 'The tea: DNS uses UDP 53 for normal queries and TCP 53 for zone transfers and big replies. Exams love this detail.',
      facts: ["TCP: SYN, SYN-ACK, ACK", "UDP: no handshake", "22 SSH, 23 Telnet", "53 DNS, 67/68 DHCP", "80 HTTP, 443 HTTPS", "3389 RDP, 445 SMB"]
    },
    {
      id: 'dns-dhcp', title: 'DNS and DHCP', tags: ['net'],
      chain: ["DHCP gives you an address", "DORA: discover, offer, request, ack", "DNS turns names to IPs", "Records: A, AAAA, MX, CNAME", "Both are attack targets"],
      blurb: 'Okay, so two quiet services make everything else work. DHCP tells you who you are, DNS tells you where everybody lives. Nobody thanks them until they break.',
      detail: `<strong>DHCP</strong> (UDP 67/68) is the hotel front desk. It hands out IP settings automatically: address, mask, gateway, DNS servers, lease time.
<strong>DORA</strong>, the check-in script: <strong>D</strong>iscover (you shout "anyone got a room?" in a broadcast), <strong>O</strong>ffer, <strong>R</strong>equest, <strong>A</strong>cknowledge.
• <strong>Lease</strong>: renews at 50% of the time. <strong>Reservation</strong>: fixed address by MAC. <strong>Scope</strong>: the pool. <strong>Relay</strong> (helper): forwards across routers.
• Fails? You get 169.254.x.x (APIPA), the sad "nobody answered" address.

<strong>DNS</strong> (UDP/TCP 53) is the phone book of the internet.
Common <strong>records</strong>, the contacts:
• <strong>A</strong>: name to IPv4. <strong>AAAA</strong>: name to IPv6.
• <strong>CNAME</strong>: alias to another name (a nickname).
• <strong>MX</strong>: mail servers. <strong>TXT</strong>: text (SPF, DKIM, DMARC for email authentication).
• <strong>NS</strong>: name servers. <strong>SOA</strong>: zone authority info. <strong>PTR</strong>: IP to name (reverse lookup). <strong>SRV</strong>: service location.

<strong>Resolution path</strong>, how the rumor travels: your device's cache, the recursive resolver (ISP or 8.8.8.8, 1.1.1.1), root servers, TLD servers (.com), the domain's authoritative server. Answers are cached for the <strong>TTL</strong>, so the gossip stays fresh only so long.

<strong>Tools</strong>: <code>nslookup</code>, <code>dig</code>, <code>host</code>.

<strong>Security</strong>, where it gets spicy
• <strong>DNS spoofing/cache poisoning</strong>: fake answers send users to fake sites. <strong>DNSSEC</strong> signs records so you can check the source.
• <strong>DNS over HTTPS/TLS</strong> encrypts queries so nobody reads your lookups.
• <strong>Rogue DHCP server</strong>: an impostor hands out a malicious gateway or DNS. <strong>DHCP snooping</strong> on switches trusts only legit ports.
• <strong>DHCP starvation</strong>: exhausting the pool until real guests get no room.
• <strong>DNS tunneling</strong>: hiding data in DNS queries to sneak out. Detect with unusual query lengths or volumes.
• <strong>Zone transfer</strong> (AXFR) should be restricted, otherwise you are handing out the whole phone book.

When "the internet is down" but pinging 8.8.8.8 works, it is DNS. It is always DNS.`,
      memory: 'DORA the Explorer finds your address. DNS: A = Address, MX = Mail eXchange, CNAME = Canonical alias NAME.',
      examTip: 'Can ping an IP but not the name? DNS, case closed. Got a 169.254 address? DHCP failure, case closed.',
      facts: ["DORA: Discover, Offer, Request, Ack", "A, AAAA, MX, CNAME, TXT, PTR", "APIPA 169.254", "DNSSEC signs records", "DHCP snooping stops rogue servers", "TTL controls caching"]
    },
    {
      id: 'switching-vlans', title: 'Switching, VLANs and STP', tags: ['net'],
      chain: ["Switch learns MAC addresses", "Forwards by MAC table", "VLANs split the network", "Trunks carry many VLANs", "STP prevents loops"],
      blurb: 'Okay, so the switch is the post office clerk who knows exactly which mailbox belongs to whom. VLANs let one physical switch pretend to be many, and STP stops the whole thing from spiraling into a loop.',
      detail: `<strong>Switch</strong> (layer 2): forwards <strong>frames</strong> using a <strong>MAC address table</strong>. It learns which MAC lives on which port by eavesdropping on source addresses. Unknown destination? It floods to all ports, like yelling the name across the office. Each port is its own <strong>collision domain</strong>, and the switch itself is one <strong>broadcast domain</strong> (unless VLANs).

<strong>MAC address</strong>: 48 bits, written <code>AA:BB:CC:11:22:33</code>. First half is the vendor (OUI), the maker's label.
<strong>ARP</strong>: finds the MAC for a known IP on the local network ("who has 192.168.1.1?"). Pure gossip, and it believes everything it hears.

<strong>VLANs</strong> (802.1Q): logical networks on shared switches. Separate broadcast domains: finance, guests, IoT, servers. 12-bit ID: 1 to 4094.
• <strong>Access port</strong>: one VLAN, for end devices.
• <strong>Trunk port</strong>: carries many VLANs with 802.1Q tags between switches and routers. <strong>Native VLAN</strong> = untagged traffic.
• Traffic between VLANs needs a <strong>router</strong> (or layer 3 switch): "router on a stick" or SVIs.

<strong>STP (Spanning Tree Protocol, 802.1D)</strong>: blocks redundant links to prevent <strong>loops</strong> (which cause broadcast storms, a packet screaming match that never ends). Faster versions: RSTP (802.1w).

<strong>Other switch features</strong>: link aggregation (LACP, combine ports), PoE (power for phones, APs), port mirroring (SPAN, for monitoring), QoS, duplex and speed settings (mismatch causes errors).

<strong>Security</strong>, the dirt
• <strong>Port security</strong>: limit MAC addresses per port.
• <strong>DHCP snooping, Dynamic ARP Inspection</strong>: stop spoofing.
• <strong>802.1X</strong>: authenticate devices before they join, a guest list at the door.
• <strong>VLAN hopping</strong> and <strong>MAC flooding</strong> attacks: avoid default VLAN 1, disable unused ports, set trunk modes explicitly.
• <strong>ARP spoofing</strong>: an attacker claims the gateway's IP to intercept traffic. Total catfish.

Best practice: separate user, server, management, guest and IoT networks with VLANs and firewall rules between them.`,
      memory: 'Switch = learns "who lives on which port". VLAN = invisible walls inside one building. Trunk = the corridor that carries all of them.',
      examTip: 'A VLAN is a broadcast domain. Hosts in different VLANs cannot talk without a router, even if they are plugged into the same switch. Same building, different universes.',
      facts: ["Switch uses a MAC table", "VLAN IDs 1 to 4094", "802.1Q tags trunks", "STP stops loops", "ARP: IP to MAC", "802.1X port authentication"]
    },
    {
      id: 'routing-nat', title: 'Routing and NAT', tags: ['net'],
      chain: ["Router reads the destination IP", "Looks up the routing table", "Longest prefix wins", "Static or dynamic routes", "NAT lets private hosts share a public IP"],
      blurb: 'Okay, so routers are the road signs of the internet. NAT is the plot twist that kept IPv4 alive for 20 extra years.',
      detail: `A <strong>router</strong> forwards packets between networks using a <strong>routing table</strong>: destination network, next hop, interface, metric. Think of a GPS that gossips with other GPSes.
• <strong>Longest prefix match</strong>: the most specific route wins (/24 beats /16). Specific gossip beats vague gossip.
• <strong>Default route</strong> 0.0.0.0/0: "everything else goes this way" (to the ISP).
• <strong>Default gateway</strong>: the router address hosts use to leave their subnet.

<strong>Static vs dynamic</strong>
• <strong>Static</strong>: manually set. Simple, predictable, no overhead, does not adapt.
• <strong>Dynamic protocols</strong> let routers swap rumors about routes:
  • <strong>RIP</strong> (distance-vector, hop count, max 15, old).
  • <strong>OSPF</strong> (link-state, cost, fast convergence, inside a company).
  • <strong>EIGRP</strong> (Cisco, hybrid).
  • <strong>BGP</strong> (path-vector, between organizations, the internet's routing glue).
• <strong>Administrative distance</strong>: how much you trust each source of gossip. Lower wins: connected 0, static 1, OSPF 110, RIP 120, eBGP 20.

<strong>NAT (Network Address Translation)</strong>, the identity swap
• <strong>Static NAT</strong>: one private to one public.
• <strong>Dynamic NAT</strong>: pool of public addresses.
• <strong>PAT</strong> (port address translation, "NAT overload"): many private hosts share one public IP, distinguished by source ports. What your home router does all day.
• Side effect: hides internal addressing, but is NOT a firewall.
• Problems: breaks some protocols, hinders inbound connections (port forwarding needed).

<strong>Other concepts</strong>: <strong>TTL</strong> (hop limit, prevents loops, traceroute uses it), <strong>first-hop redundancy</strong> (HSRP/VRRP, a backup router on standby), <strong>route summarization</strong>, <strong>subinterfaces</strong>, <strong>ACLs</strong> (filter by IP/port).

<strong>Security</strong>: route hijacking (BGP hijacks have rerouted the traffic of big companies, wild), routing protocol authentication, anti-spoofing filters (block private source addresses from the internet).`,
      memory: 'Most specific road sign wins (longest prefix). If none matches, take the default road. OSPF is gossip inside the company, BGP is gossip between companies.',
      examTip: 'NAT is not a security feature. It hides addresses, but a stateful firewall is what actually blocks unwanted traffic.',
      facts: ["Longest prefix wins", "Default route 0.0.0.0/0", "OSPF: link-state, inside", "BGP: between organizations", "PAT shares one public IP", "TTL stops loops"]
    },
    {
      id: 'wireless-networks', title: 'Wireless Networking', tags: ['net', 'sec'],
      chain: ["Radio instead of cables", "2.4, 5 and 6 GHz bands", "Wi-Fi standards 802.11", "WPA3 secures it", "Site survey finds dead zones"],
      blurb: 'Okay, so Wi-Fi is just radio with a protocol on top. The band you pick decides range versus speed, and the security setting decides who gets to eavesdrop on your business.',
      detail: `<strong>802.11 standards</strong> (the Wi-Fi family tree):
• 802.11b: 2.4 GHz, 11 Mbit/s. 802.11a: 5 GHz, 54 Mbit/s. 802.11g: 2.4 GHz, 54 Mbit/s.
• <strong>802.11n (Wi-Fi 4)</strong>: 2.4 and 5 GHz, up to 600 Mbit/s, MIMO (many antennas at once).
• <strong>802.11ac (Wi-Fi 5)</strong>: 5 GHz, gigabit speeds, MU-MIMO.
• <strong>802.11ax (Wi-Fi 6/6E)</strong>: 2.4, 5 (and 6 GHz with 6E), OFDMA, efficiency in crowded places.
• <strong>802.11be (Wi-Fi 7)</strong>: the new kid.

<strong>Bands</strong>, pick your fighter
• <strong>2.4 GHz</strong>: longer range, better through walls, slower, crowded (microwaves and Bluetooth are loud neighbors). Non-overlapping channels: <strong>1, 6, 11</strong> (US).
• <strong>5 GHz</strong>: faster, shorter range, more channels.
• <strong>6 GHz</strong>: lots of clean spectrum, shortest range.

<strong>Terms</strong>: SSID (network name), BSSID (AP MAC), AP, controller, mesh, roaming, channel width (20/40/80/160 MHz), RSSI (signal strength, in dBm; around -50 great, -70 okay, -80 poor).

<strong>Security</strong>, who is listening
• <strong>Open</strong>: no encryption. Avoid, or use a captive portal + VPN.
• <strong>WEP</strong>: broken. <strong>WPA</strong>: obsolete. <strong>WPA2</strong>: AES-CCMP, still common. <strong>WPA3</strong>: SAE (stronger password handshake, resists offline guessing), forward secrecy.
• <strong>Personal</strong> (pre-shared key, one password for everyone) vs <strong>Enterprise</strong> (802.1X with RADIUS, per-user credentials).
• <strong>WPS</strong> (PIN setup) is weak. Disable it.
• Hiding the SSID is not security. It is hiding behind a curtain with the lights on.
• Threats: <strong>evil twin</strong> (fake AP with the same name, a total impersonator), <strong>rogue AP</strong>, <strong>deauthentication</strong> attacks, <strong>war driving</strong>, weak passphrases.

<strong>Design</strong>: <strong>site survey</strong> (heat map of coverage), place APs away from metal and microwaves, avoid channel overlap, guest network isolated from the main one, WPA3/WPA2 with a long passphrase (15+ characters).

Other wireless: Bluetooth (2.4 GHz, short range), NFC (a few cm), Zigbee, cellular (4G/5G).

Link to the Circuit course: the BLE and Wi-Fi trade-offs for wearables.`,
      memory: 'Non-overlapping 2.4 GHz channels: 1, 6, 11. Higher GHz means faster but shorter, like a sprinter who gets tired. WPA3 is the one to use.',
      examTip: 'WPA2-Enterprise uses 802.1X and RADIUS for per-user logins. WPA2-Personal uses one shared passphrase for everyone, so one leak and the whole party knows.',
      facts: ["2.4: range, 5: speed, 6: clean", "Channels 1, 6, 11", "Wi-Fi 6 = 802.11ax", "WPA3 uses SAE", "Enterprise = 802.1X + RADIUS", "Evil twin = fake AP"]
    },
    {
      id: 'cabling-physical', title: 'Cabling and the Physical Layer', tags: ['net'],
      chain: ["Copper twisted pair", "Fiber for distance and speed", "Categories set the speed", "Connectors and standards", "PoE carries power"],
      blurb: 'Okay, so sometimes the problem really is a bad cable. Plot twist: half of all network "mysteries" end right here. Know your copper, your fiber and your limits.',
      detail: `<strong>Copper twisted pair (Ethernet)</strong>: 8 wires in 4 twisted pairs. Twisting cancels interference, because the wires gossip about each other's noise and cancel it out. Max segment length: <strong>100 m</strong>. Connector: <strong>RJ-45</strong>. Standards: T568A and T568B wiring.
• <strong>Cat5e</strong>: 1 Gbit/s to 100 m.
• <strong>Cat6</strong>: 1 Gbit/s to 100 m, 10 Gbit/s to about 55 m.
• <strong>Cat6a</strong>: 10 Gbit/s to 100 m.
• <strong>Cat7/8</strong>: shielded, data-center speeds (25/40 Gbit/s on Cat8 at short range).
• <strong>UTP</strong> (unshielded), <strong>STP/FTP</strong> (shielded). <strong>Plenum</strong> rated cable (fire-safe) in air spaces.
• <strong>Straight-through</strong> (different devices), <strong>crossover</strong> (like devices; mostly auto-sensed now).

<strong>Fiber optic</strong>: light in glass. Basically a very fast flashlight.
• <strong>Single-mode (SMF)</strong>: thin core (9 micrometer), laser, long distance (kilometers, tens of km).
• <strong>Multimode (MMF)</strong>: thicker core (50/62.5 micrometer), LED/VCSEL, up to a few hundred meters.
• Connectors: <strong>LC</strong> (small), <strong>SC</strong>, <strong>ST</strong>, MPO (many fibers).
• Immune to electrical interference, harder to tap, higher speeds.

<strong>Ethernet standards</strong>: 10BASE-T, 100BASE-TX (Fast), <strong>1000BASE-T</strong> (Gigabit), <strong>10GBASE-T</strong>, SX/LX (fiber).

<strong>Transceivers</strong>: SFP (1G), SFP+ (10G), QSFP (40/100G). <strong>Media converters</strong> link fiber and copper, the translators of the cable world.

<strong>PoE</strong> (Power over Ethernet): <strong>802.3af</strong> up to 15.4 W per port, <strong>802.3at</strong> (PoE+) 30 W, <strong>802.3bt</strong> (PoE++) 60 to 90 W. Powers IP phones, cameras, APs, so one cable does data and electricity.

<strong>Tools</strong>: crimper, punch-down tool, <strong>cable tester</strong>, <strong>toner probe</strong>, <strong>TDR / OTDR</strong> (find breaks), <strong>loopback plug</strong>, light meter.

<strong>Common cable problems</strong>, the usual suspects: attenuation (signal loss over distance), crosstalk (NEXT), EMI, wrong pinout, split pairs, bent fiber, dirty connectors, exceeding 100 m, duplex mismatch.

<strong>Other terms</strong>: patch panel, demarc (where the provider ends and you begin), MDF/IDF (main and intermediate distribution frames), structured cabling.`,
      memory: 'Copper stops at 100 m, no exceptions. Cat5e, Cat6, Cat6a: 1G, 1G (10G short), 10G. Single-mode = single skinny laser for long hauls.',
      examTip: 'The 100 meter limit applies to the whole copper run, including patch cords. Beyond that, use fiber or a switch/repeater.',
      facts: ["Copper max 100 m", "Cat6a: 10G to 100 m", "SMF for long distance", "LC and SC connectors", "PoE 802.3af: 15.4 W", "TDR finds breaks"]
    },
    {
      id: 'network-devices-topologies', title: 'Network Devices and Topologies', tags: ['net'],
      chain: ["Hub, switch, router", "Firewall and IDS/IPS", "Load balancers and proxies", "Topologies: star, mesh", "Three-tier and spine-leaf"],
      blurb: 'Okay, so here is who does what in a network, and how everybody is wired together. Meet the cast.',
      detail: `<strong>Devices</strong>, the cast list
• <strong>Hub</strong> (L1): repeats everything to all ports. A group chat with no filter. Obsolete.
• <strong>Bridge / Switch</strong> (L2). <strong>Layer 3 switch</strong> does routing between VLANs at wire speed.
• <strong>Router</strong> (L3): between networks.
• <strong>Firewall</strong>: filters by rules, the bouncer. Types: packet filter, <strong>stateful</strong>, <strong>NGFW</strong> (application-aware, IPS, TLS inspection), <strong>WAF</strong> (web apps).
• <strong>IDS</strong> (detects, alerts) vs <strong>IPS</strong> (detects and blocks, sits in line).
• <strong>Load balancer</strong>: spreads traffic across servers (round-robin, least connections), health checks.
• <strong>Proxy</strong>: forward proxy (clients to internet, filtering/caching), <strong>reverse proxy</strong> (in front of servers).
• <strong>Access point</strong>, <strong>wireless controller</strong>, <strong>modem</strong>, <strong>VPN concentrator</strong>, <strong>media converter</strong>.
• <strong>NAS/SAN</strong> storage. <strong>VoIP gear</strong>.

<strong>Topologies</strong>, the seating charts
• <strong>Star</strong>: all devices connect to a central switch. The common LAN design. One cable fails, one device loses connection. The center is a single point of failure, so if the middle goes down, everybody is canceled.
• <strong>Mesh</strong>: many connections between nodes (full or partial). Very redundant, costly. Wi-Fi mesh, WAN backbones.
• <strong>Bus</strong> and <strong>ring</strong>: historical.
• <strong>Hybrid</strong>: mix.
• <strong>Point-to-point</strong> and <strong>hub-and-spoke</strong> (branch offices to HQ).

<strong>Data center designs</strong>
• <strong>Three-tier</strong>: core, distribution, access.
• <strong>Collapsed core</strong>: two tiers for smaller networks.
• <strong>Spine-leaf</strong>: every leaf connects to every spine. Predictable low latency for east-west traffic.

<strong>Traffic flow</strong>: <strong>north-south</strong> (in/out of the data center) vs <strong>east-west</strong> (server to server, the internal gossip).

<strong>Network types</strong>: LAN, WAN, MAN, <strong>WLAN</strong>, <strong>PAN</strong> (personal), <strong>SAN</strong>, <strong>SD-WAN</strong>, <strong>CAN</strong> (campus).

<strong>Reading a network diagram</strong>: internet, edge router, firewall, DMZ, core switch, VLANs. Practice drawing one for your home.`,
      memory: 'IDS = a burglar alarm (it tells you). IPS = a guard who tackles the burglar (it blocks). Star is the one in your house.',
      examTip: 'An IPS sits IN LINE and can block. An IDS sits out of band (often on a mirrored port) and only alerts. One tackles, one just tattles.',
      facts: ["Switch L2, router L3", "Stateful firewall tracks connections", "IDS detects, IPS blocks", "Star: the common LAN", "Spine-leaf for data centers", "East-west = server to server"]
    },
    {
      id: 'network-services', title: 'Network Services and Protocols', tags: ['net', 'sec'],
      chain: ["Time: NTP", "Management: SNMP, syslog", "Remote access: SSH, RDP", "File sharing: SMB, FTP", "Directory: LDAP"],
      blurb: 'Okay, so this is the supporting cast. They never make headlines, but when one breaks, everything else starts behaving very, very strangely.',
      detail: `<strong>NTP</strong> (UDP 123): keeps clocks in sync. Critical for logs, certificates, Kerberos (a 5 minute clock skew breaks it). If two devices disagree on the time, they also disagree on whose story is true.

<strong>SNMP</strong> (UDP 161/162): monitor and manage devices. Versions 1/2c use plaintext "community strings" (public/private are the default and weak, basically a password of "password"). <strong>SNMPv3</strong> adds authentication and encryption. Traps are alerts devices send on their own, like a tattletale. <strong>MIB/OID</strong> describe values.

<strong>Syslog</strong> (UDP 514): centralized logging, the diary of every device. Severity levels 0 (emergency) to 7 (debug). Feed a SIEM.

<strong>Remote access</strong>
• <strong>SSH</strong> (22): encrypted shell, SFTP, tunneling. Use keys, disable root login and passwords.
• <strong>Telnet</strong> (23): plaintext. Do not use.
• <strong>RDP</strong> (3389): Windows desktop. Never expose directly to the internet. Use VPN and MFA.
• <strong>VNC</strong> (5900).
• <strong>VPN</strong>: site-to-site and client-to-site. IPsec (UDP 500/4500), OpenVPN, WireGuard, SSL/TLS VPN. <strong>Split tunnel</strong> vs <strong>full tunnel</strong>.
• <strong>Jump host / bastion</strong>: the one guarded door into the private area.

<strong>File transfer and sharing</strong>: FTP (21, plaintext), <strong>SFTP</strong> (over SSH, 22), <strong>FTPS</strong>, TFTP (69, no auth), <strong>SMB</strong> (445, Windows shares; old SMBv1 is dangerous), NFS (Linux).

<strong>Email</strong>: SMTP (send), POP3 (download), IMAP (sync). <strong>SPF, DKIM, DMARC</strong> (DNS-based) fight spoofing.

<strong>Directory and identity</strong>: <strong>LDAP</strong> (389), <strong>LDAPS</strong> (636), <strong>Active Directory</strong>, <strong>Kerberos</strong> (88), RADIUS (1812/1813), TACACS+ (49).

<strong>Voice and video</strong>: <strong>SIP</strong> (5060/5061), RTP, QoS.

<strong>Web</strong>: HTTP/HTTPS, proxies, <strong>REST</strong> APIs.

<strong>Time and certificates</strong>: wrong time breaks TLS validation. Yes, the clock again.

<strong>Others</strong>: <strong>DHCP</strong>, <strong>DNS</strong> (earlier), <strong>IPAM</strong> (tracks addresses), <strong>NetFlow/IPFIX</strong> (traffic summaries).

Security basics: replace plaintext protocols with encrypted ones, restrict management protocols to a management VLAN, change defaults, and log everything.`,
      memory: 'Encrypted siblings, the glow-up list: Telnet to SSH, FTP to SFTP, HTTP to HTTPS, SNMP v1/2 to v3, LDAP to LDAPS.',
      examTip: 'Time sync matters for security: logs from different devices must line up, and Kerberos and TLS depend on accurate clocks.',
      facts: ["NTP: UDP 123", "SNMPv3 is secure", "Syslog: 514", "SSH keys beat passwords", "Never expose RDP", "SPF, DKIM, DMARC for email"]
    },
    {
      id: 'cloud-virtualization', title: 'Cloud and Virtualization Networking', tags: ['net', 'sec'],
      chain: ["Virtual machines share hardware", "Cloud rents infrastructure", "IaaS, PaaS, SaaS", "Virtual networks and VPCs", "Connect on-prem with VPN or direct link"],
      blurb: 'Okay, so the network now includes things that do not physically exist. Virtual switches, virtual networks, and someone else\'s computers. Plot twist: it is still just networking.',
      detail: `<strong>Virtualization</strong>: a <strong>hypervisor</strong> runs multiple virtual machines (VMs) on one physical host, like roommates splitting one big apartment. Type 1 (bare metal: ESXi, Hyper-V, KVM), Type 2 (on an OS: VirtualBox). <strong>Virtual switches</strong> connect VMs. <strong>Containers</strong> (Docker, Kubernetes) are lighter, more like capsule hotel rooms.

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
• <strong>Software-defined networking (SDN)</strong>: separate the control plane (decisions) from the data plane (forwarding) with central control. The brain moves out of the box. <strong>SD-WAN</strong> for branch connectivity.
• <strong>NFV</strong>: network functions as software (virtual firewalls).

<strong>Terms</strong>: elasticity, scalability, multitenancy, availability zones, regions, <strong>storage area networks</strong> (iSCSI, Fibre Channel), <strong>Infrastructure as Code</strong> (Terraform), <strong>CDN</strong>.

<strong>Security</strong>, the cloud horror stories
• <strong>Shared responsibility</strong>: the provider secures the cloud itself, you secure what you put in it.
• Common failures: public storage buckets, over-broad IAM, open security groups (0.0.0.0/0 to SSH).
• VM sprawl, hypervisor escape (rare), snapshot exposure.
• Use private subnets, least-privilege IAM, logging, encryption, MFA.

Exam tip: be ready to name the service model from a short scenario.`,
      memory: 'Pizza analogy: IaaS = you cook with their kitchen, PaaS = they cook, you add toppings, SaaS = you order delivery.',
      examTip: 'In the shared responsibility model, data and access configuration are ALWAYS the customer\'s job, in every model. The cloud will not babysit your bucket.',
      facts: ["IaaS, PaaS, SaaS", "VPC = private cloud network", "Security groups are stateful", "Site-to-site VPN uses IPsec", "SDN separates control and data planes", "Hypervisor Type 1 = bare metal"]
    },
    {
      id: 'troubleshooting-method', title: 'The Troubleshooting Method and Tools', tags: ['net'],
      chain: ["Identify the problem", "Establish a theory", "Test it", "Plan and implement a fix", "Verify and document"],
      blurb: 'Okay, so the exam has a favorite checklist, and so do the best engineers. Plot twist: calm, ordered troubleshooting beats clever guessing every single time.',
      detail: `<strong>CompTIA troubleshooting methodology</strong>, the detective script:
1. <strong>Identify the problem</strong>: gather information, question users, identify symptoms, determine what changed, duplicate the problem, approach multiple problems individually.
2. <strong>Establish a theory of probable cause</strong> (question the obvious, consider multiple approaches, top-to-bottom or bottom-to-top OSI).
3. <strong>Test the theory</strong>. If confirmed, determine next steps. If not, establish a new theory or escalate.
4. <strong>Establish a plan of action</strong> and identify potential effects.
5. <strong>Implement the solution</strong> or escalate.
6. <strong>Verify full system functionality</strong> and implement preventive measures.
7. <strong>Document</strong> findings, actions and outcomes.

<strong>Tools</strong>, your spy kit
• <code>ping</code>: reachability and latency (ICMP). Knock knock, anyone home?
• <code>traceroute / tracert</code>: path and where it stops.
• <code>ipconfig /all</code>, <code>ip addr</code>: address, mask, gateway, DNS.
• <code>nslookup / dig</code>: DNS.
• <code>arp -a</code>: IP to MAC table.
• <code>netstat / ss</code>: connections and listening ports.
• <code>route print / ip route</code>: routing table.
• <code>nmap</code> (on your own network): open ports.
• <code>tcpdump / Wireshark</code>: packet capture and analysis.
• Hardware: cable tester, toner, multimeter, Wi-Fi analyzer, loopback plug.

<strong>Typical symptom to cause map</strong>, the usual rumors
• Cannot reach anything: cable, switch port, NIC, DHCP (169.254).
• Reach IPs but not names: DNS.
• Reach local but not outside: gateway, routing, NAT, firewall.
• Slow: congestion, duplex mismatch, bad cable, Wi-Fi interference, DNS delays.
• Intermittent: bad cable, flapping port, IP conflict, power/PoE issues.
• One site down: server, port, firewall rule, certificate expiry.
• Wi-Fi drops: channel overlap, signal strength, roaming settings, AP overload.

<strong>Habits</strong>: change one thing at a time, back up configs, keep a change log, use a known-good device to compare.

<strong>Bottom-up</strong> (start at cabling) fits suspected hardware. <strong>Top-down</strong> fits application complaints. <strong>Divide and conquer</strong> picks a middle layer (like ping an IP) and moves up or down.`,
      memory: 'Identify, Theory, Test, Plan, Implement, Verify, Document: "I Take Tea, Please, I Value Delicious" (silly but it works, and yes, tea is on theme).',
      examTip: 'The order matters on the exam. You must establish and test a theory BEFORE making changes, and document at the end. No poking things randomly like a gremlin.',
      facts: ["7 CompTIA steps", "ping, traceroute, nslookup", "169.254 = DHCP failure", "Wireshark captures packets", "Change one thing at a time", "Document at the end"]
    },
    {
      id: 'monitoring-performance', title: 'Network Monitoring and Performance', tags: ['net'],
      chain: ["Measure normal first", "Latency, jitter, loss", "Bandwidth vs throughput", "SNMP, NetFlow, logs", "QoS shapes priority"],
      blurb: 'Okay, so you cannot call something slow until you know what normal looks like. Baselines, metrics and a few acronyms, and suddenly you sound like you run the place.',
      detail: `<strong>Key metrics</strong>, the scoreboard
• <strong>Bandwidth</strong>: maximum capacity (a 1 Gbit/s link).
• <strong>Throughput</strong>: actual data moved (always lower, thanks to overhead and congestion). The brochure versus reality.
• <strong>Latency</strong>: delay for a packet (ms). <strong>Round-trip time (RTT)</strong>.
• <strong>Jitter</strong>: variation in latency (hurts voice and video).
• <strong>Packet loss</strong>: percent of packets that never arrive. Over 1% hurts voice.
• <strong>Utilization</strong>: percent of bandwidth used (over 70 to 80% sustained is trouble).
• <strong>Error counters</strong>: CRC errors, runts, giants, collisions, drops.
• <strong>Availability</strong>: uptime percentage. 99.9% = 8.76 hours of downtime per year. 99.99% = 52.6 minutes. 99.999% = 5.26 minutes.

<strong>Tools and methods</strong>
• <strong>SNMP</strong> polling and traps, with dashboards (Zabbix, PRTG, Nagios, LibreNMS).
• <strong>NetFlow / sFlow / IPFIX</strong>: summaries of who talked to whom, how much. Excellent for finding top talkers and odd traffic. Basically the phone bill of your network.
• <strong>Syslog</strong> and <strong>SIEM</strong>.
• <strong>Packet capture</strong> (SPAN port or tap).
• <strong>Synthetic tests</strong>: scheduled pings or web checks.
• <strong>Speed tests</strong> and iPerf (measure throughput between two hosts).

<strong>Baselines</strong>: record normal levels over days and weeks (peak hours too) so anomalies stand out. Set <strong>thresholds</strong> and alerts, avoiding alarm fatigue (the boy who cried wolf, but with pagers).

<strong>QoS (Quality of Service)</strong>: prioritize important traffic (voice) over bulk traffic, a VIP lane for the calls that cannot lag. Tools: classification and marking (DSCP), queuing, policing and shaping.

<strong>Performance fixes</strong>: upgrade links, load balance, caching/CDN, remove duplex mismatches, tune Wi-Fi channels, reduce broadcast domains, fix chatty applications.

<strong>Security angle</strong>: unusual traffic spikes, strange destinations or ports at night, and DNS volume jumps can signal a compromise or exfiltration. Odd behavior at 3 AM is always suspicious.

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
      blurb: 'Okay, so Security+ is obsessed with this one. It is the sorting hat of security, and once you can sort controls, half the scenario questions answer themselves. The tea: every control wears two name tags at once.',
      detail: `Okay, so here is the gossip. Every security control gets labeled two ways at the same time. One label says what it is made of. The other says what job it does. Mix them up and the exam will happily embarrass you.

<strong>Categories</strong> (what kind of thing it is, the "ingredients" label):
• <strong>Technical</strong>: runs on technology. Firewall, encryption, antivirus, MFA. The nerdy one.
• <strong>Managerial</strong> (also called administrative): paperwork with power. Policies, risk assessments, training plans. The boss in a suit.
• <strong>Operational</strong>: done by actual humans, day to day. Guards, security awareness, incident handling. The ones doing the real work while managers write memos.
• <strong>Physical</strong>: things you can kick. Locks, fences, cameras, bollards.

<strong>Types</strong> (what job it does, the "role" label):
• <strong>Preventive</strong>: the bouncer. Stops it before it happens (firewall, lock, least privilege).
• <strong>Deterrent</strong>: the scary sign. Makes you think twice (warning signs, visible cameras, login banners).
• <strong>Detective</strong>: the nosy neighbor. Spots it while or after it happens (IDS, logs, CCTV, audits).
• <strong>Corrective</strong>: the cleanup crew. Fixes the damage (restore from backup, patching, incident response).
• <strong>Compensating</strong>: the understudy. Steps in when the main control cannot (extra monitoring when you cannot patch that ancient machine).
• <strong>Directive</strong>: the rulebook. Tells people what to do (policies, procedures).

Plot twist: one control can be several things. Let us map some:
• Security guard: physical + preventive/deterrent.
• SIEM alert rules: technical + detective.
• Acceptable use policy: managerial + directive.
• Backup restore: technical + corrective.
• Fence with a sign: physical + preventive + deterrent. Triple threat.

<strong>Gap analysis</strong> is the awkward audit chat. You compare the controls you have with the ones you should have, and the missing ones are the gossip.

How to crack a scenario: ask "what is it made of?" (category) and "what does it do?" (type). Remember, a control can wear more than one hat. It is a drama queen with a wardrobe.`,
      memory: 'Categories: TMOP (Technical, Managerial, Operational, Physical). Types: "Don\'t Prevent Detect Correct Compensate Direct", the order you would panic about them. Think of it as a bouncer, a scary sign, a nosy neighbor and a cleanup crew.',
      examTip: 'The trap: a camera can be BOTH deterrent (people see it and behave) and detective (it records). Read the question for what the control is being used for in THAT scenario. The exam loves to hide the answer in the verb.',
      facts: ["Technical, managerial, operational, physical", "Preventive stops it", "Detective finds it", "Corrective fixes it", "Compensating is a stand-in", "Directive = policy"]
    },
    {
      id: 'malware-types', title: 'Malware Types', tags: ['sec'],
      chain: ["Virus needs a host", "Worm spreads on its own", "Trojan pretends to be useful", "Ransomware locks data", "Rootkit hides"],
      blurb: 'Welcome to the bad-software zoo. Every animal has one signature trick, and the trick tells you how to spot it and how to stop it. Some are clingy, some are lazy, some are in witness protection.',
      detail: `Okay, so malware is just "malicious software", and the zoo is big. Learn each animal by its trick and you will recognize it in any exam question.

<strong>The spreaders</strong> (how they get around)
• <strong>Virus</strong>: the clingy one. Attaches to a file or program and needs a human to run it. No click, no spread.
• <strong>Worm</strong>: the party crasher. Spreads across networks all by itself, no help needed. WannaCry in 2017 used an SMB flaw (SMB is Windows file sharing) and tore through hundreds of thousands of machines.
• <strong>Trojan</strong>: the fake gift. Looks legit, hides the bad stuff inside, like the Greek horse. A <strong>RAT</strong> (remote access trojan) hands the attacker the steering wheel.

<strong>The goal getters</strong> (what they want)
• <strong>Ransomware</strong>: the kidnapper. Encrypts your data, demands payment. Often it also steals a copy first ("double extortion"), so even restoring from backup does not end the drama. Defense: offline backups, patching, segmentation, MFA, EDR.
• <strong>Spyware / keyloggers</strong>: the nosy roommate. Records activity and every keystroke.
• <strong>Adware</strong>: the pushy salesperson. Unwanted ads. <strong>PUP</strong>: potentially unwanted programs, the sketchy freebie bundle.
• <strong>Cryptominers</strong>: the freeloader. Steals your CPU to mine crypto.
• <strong>Botnet</strong>: a zombie army of infected machines, used for DDoS (flooding a target) and spam. <strong>C2</strong> (command and control) servers are the generals shouting orders.
• <strong>Logic bomb</strong>: the sleeper agent. Goes off on a condition (a date, an event), often planted by a bitter insider.
• <strong>Backdoor</strong>: the secret side entrance.
• <strong>Rootkit</strong>: the witness protection program. Hides deep in the OS (or firmware, or bootloader). Hard to detect, hard to remove.
• <strong>Fileless malware</strong>: the ghost. Lives in memory and borrows legit tools (PowerShell, WMI), so there are barely any files to find.
• <strong>Wiper</strong>: pure spite. Destroys data, no ransom note.

<strong>Delivery</strong> (how it shows up at the door): phishing attachments, malicious links, drive-by downloads, USB sticks, infected software updates (supply chain), exposed services, malvertising.

<strong>Indicators of compromise (IoCs)</strong>, the clues it left behind: odd outbound connections, new startup entries, disabled security tools, high CPU, unknown accounts, modified files, DNS lookups to strange domains.

<strong>Defense</strong>, the boring stuff that actually works
• Patch OS and apps. Least privilege (no daily admin use, ever).
• EDR/antivirus, application allow-listing.
• Email filtering and user training.
• Network segmentation, egress filtering.
• Tested backups (3-2-1), kept offline or immutable.
• Disable macros from the internet.

<strong>Analysis</strong>: sandboxes (run it in a safe box and watch the show), static vs dynamic analysis (read it vs run it), hashes checked against threat feeds.

Safety note, no jokes here: never run suspected malware on a real machine. Use isolated VMs with snapshots and no network, if any network at all.`,
      memory: 'Virus needs a Victim to click. Worm Walks by itself. Trojan arrives as a Present. Ransomware Rents your files back to you. Rootkit? Rootkit is the one hiding behind the couch.',
      examTip: 'Virus vs worm is the classic trap, and the difference is self-propagation. If the question says "spreads without user interaction", it is a worm. Every time.',
      facts: ["Worms self-spread", "Trojans disguise themselves", "Ransomware encrypts and extorts", "Botnets use C2", "Rootkits hide in the OS", "Fileless uses legit tools"]
    },
    {
      id: 'social-engineering', title: 'Social Engineering and Phishing', tags: ['sec'],
      chain: ["Attack the human", "Create urgency or trust", "Phishing, vishing, smishing", "Pretexting and impersonation", "Defend with training and process"],
      blurb: 'Why pick a lock when a polite stranger can sweet-talk the guard into opening the door? Humans are the easiest vulnerability to find and the hardest to patch. The tea: you cannot download a software update for trust.',
      detail: `Okay, so <strong>social engineering</strong> is hacking the person, not the computer. It works because humans are wired for trust, authority, urgency, fear, curiosity and being helpful. Scammers did not invent those buttons, they just push them.

<strong>The greatest hits</strong>
• <strong>Phishing</strong>: mass emails pretending to be your bank, a delivery company, or your boss, with a link or attachment. Fishing with a giant net.
• <strong>Spear phishing</strong>: one fish, one custom hook. Targeted at a person using personal details.
• <strong>Whaling</strong>: going after the big fish, the executives.
• <strong>Business email compromise (BEC)</strong>: a fake or hijacked executive or vendor email that triggers a payment. Among the costliest crimes out there, and no malware needed.
• <strong>Smishing</strong> (SMS) and <strong>vishing</strong> (voice calls). Same scam, different phone.
• <strong>Pretexting</strong>: an invented story ("I am from IT, I need your password to fix your account"). Best actor wins.
• <strong>Impersonation</strong>, <strong>tailgating / piggybacking</strong> (following someone through a door they unlocked), <strong>shoulder surfing</strong> (peeking), <strong>dumpster diving</strong> (yes, trash).
• <strong>Baiting</strong>: infected USB sticks left lying around. Curiosity killed the laptop.
• <strong>Watering hole</strong>: poison the site the target already visits. <strong>Typosquatting</strong>: lookalike domains (examp1e.com).
• <strong>Quishing</strong>: malicious QR codes. <strong>Deepfake voice/video</strong>: AI-cloned voices used for fraud. Plot twist: your "boss" on the phone may not be your boss.

<strong>How to smell a phish</strong>
• Urgent or threatening tone. Unexpected requests.
• Mismatched sender domain, odd reply-to.
• Hover over links: does the real URL match?
• Poor grammar (less reliable now that AI writes polished scams).
• Requests for credentials, payments, gift cards. Nobody legit wants gift cards.

<strong>Defenses</strong>
• <strong>Training and phishing simulations</strong> (blameless, regular).
• <strong>Email security</strong>: SPF, DKIM, DMARC (email sender checks); filtering; link and attachment sandboxing.
• <strong>MFA</strong> (preferably phishing-resistant: FIDO2 passkeys).
• <strong>Verification procedures</strong> (call back using a known number before any payment or credential change).
• <strong>Clear reporting channel</strong> (a "report phish" button).
• Physical: badges, escorting visitors, mantraps.

If you clicked: report immediately. Fast reporting beats shame, every single time.`,
      memory: 'Urgency, Authority, Fear, Greed: the four buttons every scammer pushes. If your heart rate jumps at any of them, slow down. The rush is the tell.',
      examTip: 'Learn the prefixes. Whaling = executives. Spear = specific individuals. Vishing = voice. Smishing = SMS. The exam is basically a vocabulary quiz with a costume on.',
      facts: ["Phishing, spear, whaling", "Smishing = SMS, vishing = voice", "BEC = fake payment requests", "Tailgating = following in", "Typosquatting = lookalike domains", "MFA and training reduce risk"]
    },
    {
      id: 'attacks-network-app', title: 'Common Network and Application Attacks', tags: ['sec', 'off'],
      chain: ["Denial of service floods", "On-path intercepts", "Injection tricks the app", "Replay reuses captures", "Each has a standard defense"],
      blurb: 'The greatest hits of attacks, each paired with the countermeasure that ruins its day. Learn them as couples, because the exam loves matchmaking. Defensive framing only: this is so you can spot and stop them.',
      detail: `Okay, so attacks come in gangs, and every gang has a nemesis. Learn them as attack and defense pairs. This is all defensive knowledge, for understanding and for authorized labs only.

<strong>The crowd-blockers: denial of service</strong>
• <strong>DoS/DDoS</strong>: overwhelm a service until real users cannot get in. Like a thousand people crowding a shop doorway so nobody can buy anything. Types: volumetric (clog the bandwidth), protocol (SYN floods, which spam half-open connections), application (HTTP floods). Amplification (DNS, NTP, memcached) is the sneaky trick where a small request triggers a huge reply aimed at the victim, multiplying attacker traffic.
• Defense: DDoS protection/CDN, rate limiting, anycast, scalable infrastructure, SYN cookies.

<strong>The eavesdroppers: interception</strong>
• <strong>On-path (man-in-the-middle)</strong>: the attacker sits between two parties and reads the mail. ARP spoofing, rogue APs, DNS spoofing, SSL stripping.
• Defense: TLS with valid certificates, HSTS, DNSSEC, 802.1X, Dynamic ARP Inspection, VPN on untrusted networks.
• <strong>Replay</strong>: record a valid message, play it back later. Like reusing someone's hotel key card. Defense: nonces (one-time numbers), timestamps, sequence numbers.
• <strong>Session hijacking</strong>: steal a session token and walk in wearing your identity. Defense: secure/HttpOnly cookies, short sessions, TLS.

<strong>The app tricksters (concepts)</strong>
• <strong>Injection</strong> (SQL, command, LDAP): untrusted input gets treated as part of a command. The app thinks the attacker's text is its own instructions. Defense: parameterized queries, input validation, least-privilege accounts.
• <strong>Cross-site scripting (XSS)</strong>: the attacker's script runs in a victim's browser. Defense: output encoding, CSP.
• <strong>CSRF</strong>: tricks a logged-in browser into sending a request you never meant to send. Defense: anti-CSRF tokens, SameSite cookies.
• <strong>Buffer overflow</strong>: writing past the edge of a memory box. Defense: memory-safe languages, bounds checks, ASLR, DEP.
• <strong>Directory traversal</strong>: <code>../</code> to climb out to files you should not see. Defense: sanitize paths.
• <strong>Race conditions</strong> (TOCTOU, time of check to time of use), <strong>privilege escalation</strong>, <strong>SSRF</strong> (the server fetches attacker-chosen URLs, so you borrow its trusted position).

<strong>The credential crew</strong>: brute force, dictionary, password spraying (one password across many accounts), credential stuffing (reused leaked passwords), rainbow tables (defeated by salts), pass-the-hash.

<strong>Wireless drama</strong>: evil twin (fake Wi-Fi with a familiar name), deauth, WPS attacks.

<strong>Crypto drama</strong>: downgrade attacks, collisions (MD5), birthday attacks.

<strong>Clues in the logs</strong>: odd traffic spikes, malformed requests, many failed logins, unexpected certificates, ARP table changes.

Study trick: write each attack on one side of a flashcard and its best defense on the other side.`,
      memory: 'Attack-defense couples: DDoS and CDN, MITM and TLS, SQLi and parameterized queries, XSS and output encoding, CSRF and tokens, stuffing and MFA. Every villain has an ex who ruins their plans.',
      examTip: 'Spraying vs brute force, the favorite trap. Password spraying tries ONE common password across MANY accounts (dodges lockouts). Brute force tries MANY passwords against ONE account.',
      facts: ["DDoS: CDN and rate limits", "On-path: TLS and HSTS", "SQLi: parameterized queries", "XSS: output encoding", "CSRF: tokens and SameSite", "Spraying vs brute force"]
    },
    {
      id: 'vulnerabilities-patching', title: 'Vulnerabilities, CVE, CVSS and Patching', tags: ['sec'],
      chain: ["A flaw exists", "CVE gives it an ID", "CVSS scores severity", "Scan to find it", "Patch by priority"],
      blurb: 'Software has bugs. Some bugs are security holes. And it is a nonstop race between defenders patching and attackers exploiting. The tea: the attackers are often faster.',
      detail: `Okay, so a <strong>vulnerability</strong> is a weakness someone can exploit. Where do they come from? Software bugs, misconfigurations, weak defaults, outdated components, design flaws, human error, and legacy end-of-life systems that nobody has the heart to retire.

<strong>CVE</strong> (Common Vulnerabilities and Exposures) is the birth certificate. Each flaw gets a unique ID like CVE-2021-44228 (that one is Log4Shell, and yes it got famous). <strong>NVD</strong> (National Vulnerability Database) holds the full file on each one.

<strong>CVSS</strong> (Common Vulnerability Scoring System) is the drama rating, 0.0 to 10.0.
• <strong>Low</strong> 0.1 to 3.9. <strong>Medium</strong> 4.0 to 6.9. <strong>High</strong> 7.0 to 8.9. <strong>Critical</strong> 9.0 to 10.0.
• It looks at: attack vector (network vs local), complexity, privileges needed, user interaction, impact on C/I/A (confidentiality, integrity, availability).
• Plot twist: the score is not the whole story. Also ask: is it <strong>exploited in the wild</strong> (the CISA KEV list), is the asset exposed to the internet, what data does it hold? EPSS estimates how likely it is to be exploited soon.

<strong>Vocabulary you will get quizzed on</strong>
• <strong>Zero-day</strong>: the vendor does not know yet, no patch exists. Zero days to prepare.
• <strong>Exploit</strong>: code that uses a vulnerability. <strong>PoC</strong>: proof of concept, the "see, it works" demo.
• <strong>False positive</strong>: scanner cries wolf, you are fine. <strong>False negative</strong>: scanner shrugs and misses a real one. That one is worse.
• <strong>Credentialed scan</strong> (logs in, sees more, more accurate) vs non-credentialed (looks through the window).

<strong>Vulnerability management cycle</strong>: discover assets, scan, prioritize, remediate, verify (rescan), report. Then do it again. Forever. It is a treadmill.

<strong>Patch management</strong>
• Test in a staging environment, schedule maintenance windows, deploy in rings (small group first), keep a rollback plan.
• Emergency patching for flaws being actively exploited.
• Cannot patch (legacy, medical, OT)? Bring the understudies: <strong>compensating controls</strong> like segmentation, virtual patching (WAF/IPS), extra monitoring.
• Track <strong>end-of-life</strong> software. Unsupported means unpatched forever.

<strong>Tools</strong>: Nessus, OpenVAS, Qualys, Nmap scripts (own networks only, authorized use only), dependency scanners (Dependabot, Trivy).

<strong>Other ways to find holes</strong>: penetration tests, bug bounties, threat intelligence, code review, SAST/DAST (static and dynamic code testing).

<strong>Software supply chain</strong>: your code includes other people's code, like Log4j. An <strong>SBOM</strong> (software bill of materials) is the ingredients list that tells you where you are exposed.

Golden rule: asset inventory comes first. You cannot patch what you do not know you have.`,
      memory: 'CVSS bands: 0 to 3.9 low, 4 to 6.9 medium, 7 to 8.9 high, 9 to 10 critical. Ten points total, four buckets, and nobody wants to be in the last one.',
      examTip: 'A false NEGATIVE is the scary one: the scanner said you are fine, and you are not. Confirm scan coverage and prefer credentialed scans.',
      facts: ["CVE = ID, CVSS = score", "Critical: 9.0 to 10.0", "Zero-day: no patch yet", "Credentialed scans are more accurate", "Compensating controls when you cannot patch", "Asset inventory first"]
    },
    {
      id: 'iam-sso-federation', title: 'Identity and Access Management: SSO and Federation', tags: ['sec'],
      chain: ["One identity, many apps", "SSO logs in once", "SAML, OAuth, OIDC", "Kerberos in the domain", "Provision and de-provision"],
      blurb: 'People juggle dozens of accounts and forget half of them. IAM tries to give each person one identity, one login and the right access, then take it all away when they leave. The tea: forgotten accounts are attacker gifts.',
      detail: `Okay, so <strong>IAM</strong> (identity and access management) is the club bouncer's whole guest list system: who gets created, what they can reach, and when they get thrown out.

<strong>The lifecycle</strong>: onboarding (<strong>provisioning</strong>), role changes, and <strong>de-provisioning</strong> when someone leaves. Forgotten (orphaned) accounts are gifts to attackers, a key under the doormat. Do regular <strong>access reviews</strong> (recertification) to catch them.

<strong>Single sign-on (SSO)</strong>: log in once, get into many apps. Benefits: fewer passwords, central control, easy MFA. The catch: if the SSO account falls, everything falls with it. One key, many doors.

<strong>The federation gossip circle</strong>
• <strong>SAML 2.0</strong>: XML-based, the old reliable enterprise web SSO. The identity provider (IdP) vouches for you to the service provider (SP). Think of the IdP as the friend who says "yeah, I know them."
• <strong>OAuth 2.0</strong>: an <em>authorization</em> framework. Lets an app access your data on another service with a limited token, without ever seeing your password ("Sign in with Google to share contacts").
• <strong>OpenID Connect (OIDC)</strong>: the identity layer on top of OAuth 2.0. It adds "who you are" through ID tokens.
• <strong>Kerberos</strong>: ticket-based authentication in Windows domains. Needs synced clocks, or the tickets look expired. Key terms: KDC (the ticket office), TGT (your main ticket), service ticket. Attacks: pass-the-ticket, Kerberoasting (offline cracking of service account tickets).
• <strong>LDAP</strong>: the phone book queries. <strong>Active Directory</strong>: Microsoft's directory service.
• <strong>RADIUS / TACACS+</strong>: network device access.

<strong>Privileged access</strong> (the VIP room)
• <strong>PAM</strong>: vault admin credentials, check them out for a limited time, record the session.
• <strong>Just-in-time (JIT)</strong> access: power only when you need it. <strong>Break-glass</strong> emergency accounts: sealed, monitored, "in case of fire."
• Keep admin accounts separate from daily accounts.

<strong>Access models</strong>: RBAC (by role), ABAC (by attributes), MAC (by labels), DAC (owner decides), <strong>rule-based</strong>, and <strong>least privilege</strong> everywhere.

<strong>Tokens</strong>: JWTs (JSON Web Tokens) carry claims. Protect them, keep them short-lived, validate signatures.

<strong>Service accounts and API keys</strong>: need rotation, scoping, and proper secret storage (never in code, please).

<strong>Account types</strong>: user, admin, guest, service, shared (avoid), default (change or disable).

<strong>Attacks</strong>: credential theft, token theft, consent phishing (tricking you into granting an OAuth app access), over-permissioned roles.

<strong>Good practice</strong>: MFA everywhere, remove standing privileges, watch for sign-in anomalies (impossible travel, like logging in from two continents in ten minutes), and enforce conditional access (device health, location).`,
      memory: 'OAuth = a valet key (limited access for an app). OIDC = adds "who is this?" to the key. SAML = the old reliable enterprise passport. Kerberos = the concert ticket that expires if your clock is wrong.',
      examTip: 'OAuth is about AUTHORIZATION (what an app may do). OIDC adds AUTHENTICATION (who you are). Questions love to hinge on this one difference.',
      facts: ["SSO: one login many apps", "SAML: enterprise SSO", "OAuth 2.0: delegated authorization", "OIDC: identity on OAuth", "Kerberos: tickets, needs clock sync", "Review and remove stale accounts"]
    },
    {
      id: 'passwords-mfa', title: 'Passwords, MFA and Passkeys', tags: ['sec', 'crypto'],
      chain: ["Passwords are weak by habit", "Store only salted slow hashes", "MFA adds a second factor", "Phishing-resistant: FIDO2", "Passkeys replace passwords"],
      blurb: 'The most attacked thing in every system, and also the most reused. Do this one right and most break-ins die before they start. Plot twist: the future of passwords is no passwords.',
      detail: `Okay, so <strong>why passwords fail</strong>: they get reused, they are short, they are guessable, they get phished, they get leaked. Billions of leaked credentials are floating around out there, powering credential stuffing (attackers trying leaked logins on other sites). Your 2014 forum password may be on tour right now.

<strong>Modern guidance (NIST SP 800-63B)</strong>, and it changed a lot
• Favor <strong>length</strong> over complexity. Minimum 8 (many recommend 12 to 15+), and allow long passphrases (64+).
• <strong>No forced periodic rotation</strong> without evidence of compromise. Yes, the "change every 90 days" rule is out. It just made people write Summer2024!, Fall2024!.
• Check against <strong>breached and common password lists</strong>.
• Allow paste and password managers.
• Rate-limit attempts. Offer MFA.

<strong>Storage</strong>: never store plaintext. Ever. Store a <strong>salted, slow hash</strong> (Argon2, bcrypt, scrypt, PBKDF2). A salt is a unique random value per user. It defeats rainbow tables (premade lookup tables) and stops identical passwords from looking identical. Slow is on purpose: it makes every guess expensive for the attacker.

<strong>MFA types, weakest to strongest</strong>
• <strong>SMS codes</strong>: better than nothing, but vulnerable to SIM swapping (a criminal convinces your carrier to move your number) and interception.
• <strong>TOTP apps</strong> (Google Authenticator style): 6-digit codes that change every 30 s, computed from a shared secret plus the time (HMAC). Still phishable in real time, because a fake site can ask for the code and relay it.
• <strong>Push approvals</strong>: vulnerable to "MFA fatigue" (spamming you with prompts at 2 a.m. until you tap yes). Number matching helps.
• <strong>Hardware keys / FIDO2 / WebAuthn</strong> (YubiKey, platform authenticators): a cryptographic challenge tied to the real website domain. A fake site gets nothing. <strong>Phishing-resistant.</strong>
• <strong>Biometrics</strong>: convenient, but you cannot change your fingerprint. Usually used to unlock a local key.

<strong>Passkeys</strong>: FIDO2 credentials synced across devices. Public/private key pair: the site stores the public key, your device holds the private key and signs a challenge. No shared secret to steal. Big win. Growing fast across Apple, Google and Microsoft.

<strong>Password managers</strong>: generate unique random passwords for every site. You remember one strong master password plus MFA. Your brain gets the day off.

<strong>Attacks and defenses</strong>
• Brute force and dictionary: slow hashes, lockouts, rate limits.
• Credential stuffing: unique passwords, breach checks, MFA.
• Phishing: FIDO2, training.
• Shoulder surfing, keyloggers: MFA, endpoint protection.
• Password spraying: monitor many accounts failing once.

<strong>Password entropy</strong> (how unpredictable it is, see the Math course): 4 random words is about 44 bits. A random 12-character password from 94 symbols is about 79 bits.

<strong>Recovery flows</strong> are often weaker than login. Secure them (skip the easy security questions, "mother's maiden name" is on Facebook).`,
      memory: 'Long beats clever. Unique beats long. MFA beats unique. Phishing-resistant MFA (passkeys) beats MFA. It is a ladder, and you want the top rung.',
      examTip: 'SMS MFA is the weakest MFA, not useless. For the exam, FIDO2/hardware keys and passkeys are the "phishing-resistant" answers.',
      facts: ["Length over complexity", "Salt + slow hash (Argon2, bcrypt)", "TOTP: 30 s codes", "FIDO2 is phishing-resistant", "Passkeys use public-key crypto", "SMS MFA: SIM-swap risk"]
    },
    {
      id: 'secure-network-architecture', title: 'Secure Network Architecture', tags: ['sec', 'arch'],
      chain: ["Segment the network", "DMZ for public servers", "Firewalls filter", "IDS/IPS watch", "VPN protects remote access"],
      blurb: 'How to arrange the pieces so that one broken-into machine does not mean the whole kingdom falls. Think castle design, with gossipy guards at every gate.',
      detail: `Okay, so the big idea: assume something will get breached, and make sure the damage stays in one room.

<strong>Segmentation</strong>: split networks into zones (VLANs/subnets) with firewall rules between them. It limits lateral movement, which is the attacker hopping from machine to machine like a party guest working the room.
• Typical zones: user, server, management, guest, IoT, DMZ, OT/industrial.
• <strong>Microsegmentation</strong> goes down to the single workload (a zero trust favorite).

<strong>DMZ (screened subnet)</strong>: the lobby for public-facing servers (web, mail). The internet can reach the DMZ, but the DMZ cannot freely wander into the internal network. Visitors stay in the lobby.

<strong>Firewalls</strong>, the gate guards
• <strong>Stateless</strong> packet filters (fast, simple, forgetful). <strong>Stateful</strong> (tracks sessions, remembers who you came in with). <strong>NGFW</strong> (app awareness, IPS, URL filtering, TLS inspection). <strong>WAF</strong> (guards web apps from injection and XSS).
• Rules run top-down, first match wins, with an <strong>implicit deny</strong> at the end ("deny all else"). Allow only what is needed.

<strong>IDS / IPS</strong>: the security cameras. Signature-based (known bad patterns) or anomaly-based (deviation from baseline). Tuning reduces false positives.

<strong>Secure access</strong>
• <strong>VPN</strong>: IPsec, TLS/SSL, WireGuard. Full vs split tunnel. <strong>Always-on VPN</strong>.
• <strong>ZTNA</strong>: per-app zero-trust access, no network-wide VPN. You get the room key, not the building key.
• <strong>Bastion/jump hosts</strong> (one hardened door for admin access), <strong>NAC</strong> (network access control, 802.1X, posture checks).
• <strong>Proxy</strong>, <strong>reverse proxy</strong>, <strong>SASE</strong> (cloud-delivered networking and security).

<strong>Other protections</strong>: DNS filtering, email gateways, <strong>honeypots</strong> (decoys that lure and expose attackers), <strong>port security</strong>, <strong>802.1X</strong>, <strong>MAC filtering</strong> (weak, addresses can be faked), unused port shutdown.

<strong>Fail modes</strong>: fail-open (stays available if the device fails) vs fail-closed (blocks if it fails). Choose by risk. Safety systems often fail open (doors unlock in a fire). Security gates fail closed.

<strong>Secure protocols</strong>: HTTPS, SSH, SFTP, IPsec, DNSSEC, SNMPv3, LDAPS, SRTP.

<strong>Air gap</strong>: physical isolation. Sounds bulletproof, is not (USB sticks, Stuxnet).

<strong>Design checklist</strong>: deny by default, separate management plane, log all firewall decisions, avoid any-any rules, review rules regularly (rule bloat is real), segment before you need to.`,
      memory: 'Castle plan: outer wall (firewall), courtyard (DMZ), inner walls (segments), guards watching (IDS/IPS), and a secret tunnel only for trusted people (VPN).',
      examTip: 'Firewall rule order matters: first match wins, and the last rule should be an implicit "deny all". A permissive rule placed too high can override later denies. Drama queen rules go at the bottom.',
      facts: ["DMZ for public servers", "Implicit deny", "Stateful vs stateless", "WAF protects web apps", "IPS blocks, IDS alerts", "Fail-open vs fail-closed"]
    },
    {
      id: 'endpoint-hardening', title: 'Endpoint Security and Hardening', tags: ['sec'],
      chain: ["Start from a secure baseline", "Remove what you do not need", "Patch and encrypt", "EDR watches behavior", "Manage devices centrally"],
      blurb: 'Laptops, phones and servers are where attacks actually land. A hardened, monitored endpoint makes the attacker\'s whole day miserable. The tea: fewer doors means fewer break-ins.',
      detail: `Okay, so an <strong>endpoint</strong> is any device a human or a system uses: laptop, phone, server. It is where the punch lands. <strong>Hardening</strong> is shrinking the attack surface (the number of ways in):
• Use a <strong>secure baseline/gold image</strong> (CIS Benchmarks, DISA STIGs). Start every machine from a known good copy.
• <strong>Remove or disable</strong> unneeded software, services, accounts, ports. If it does not need to exist, it should not.
• <strong>Change default passwords</strong> and settings. "admin/admin" is not a security plan.
• <strong>Patch</strong> OS and applications on a schedule.
• <strong>Least privilege</strong>: standard user for daily work, no local admin.
• <strong>Host firewall</strong>, antimalware/EDR.
• <strong>Application allow-listing</strong> (only approved programs run, the guest list approach).
• <strong>Disable macros and removable media</strong> where possible.

<strong>Encryption</strong>: full-disk encryption (BitLocker, FileVault, LUKS) protects lost or stolen devices. <strong>TPM</strong> (trusted platform module) is the little vault chip that stores keys. <strong>Secure Boot</strong> (UEFI) checks the bootloader is signed, so no impostors at startup. <strong>Measured boot</strong> records what booted. <strong>HSM</strong> protects server keys.

<strong>EDR / XDR</strong>: endpoint detection and response is the nosy security guard who watches behavior (process trees, weird PowerShell), records telemetry, and can isolate or roll back a machine remotely. It goes way beyond signature antivirus. Related: <strong>host-based IPS</strong>, <strong>file integrity monitoring (FIM)</strong>.

<strong>Mobile</strong>: <strong>MDM/UEM</strong> (enforce PIN, encryption, remote wipe, app control), <strong>BYOD vs COPE vs CYOD</strong> (bring your own, company owned personally enabled, choose your own device), containerization (work/personal split), geofencing. Risks: jailbreaking/rooting, sideloading, malicious apps, public Wi-Fi.

<strong>IoT/embedded/OT</strong>: often cannot be patched, ships with weak defaults, lives for decades. Isolate on their own VLAN, change credentials, restrict outbound traffic, monitor. (Link: the Circuit and Neuro course devices need update paths and secure defaults.)

<strong>Servers</strong>: minimal installs, SSH keys, no direct root login, logging to a central server.

<strong>Configuration management</strong>: configuration as code, drift detection (catching settings that quietly wandered off), change control.

<strong>Decommissioning</strong>: wipe or destroy drives (NIST 800-88: clear, purge, destroy). <strong>Cryptographic erase</strong> for encrypted drives: throw away the key and the data is noise.

<strong>Baselines and metrics</strong>: percent of devices patched, encrypted, with EDR active. If you cannot measure it, you cannot trust it.`,
      memory: 'Harden = shrink and lock. Fewer doors (services), stronger locks (patches, encryption), a guard dog (EDR), and a map of everything (inventory).',
      examTip: 'A stolen laptop is not a breach if its disk is encrypted. That is why full-disk encryption keeps showing up as the answer to "lost device" scenarios.',
      facts: ["CIS Benchmarks for baselines", "Full-disk encryption", "TPM and Secure Boot", "EDR watches behavior", "MDM for mobile", "NIST 800-88 for media sanitization"]
    },
    {
      id: 'cloud-security-shared', title: 'Cloud Security and Shared Responsibility', tags: ['sec', 'arch'],
      chain: ["Provider secures the cloud", "You secure what is in it", "Misconfigurations cause most breaches", "IAM is the new perimeter", "Log and encrypt everything"],
      blurb: 'Moving to the cloud does not move the blame. The provider locks the building. You still have to lock your own office. Plot twist: most cloud disasters are the customer leaving the door open.',
      detail: `Okay, so the <strong>shared responsibility</strong> model is the landlord-tenant argument of the internet.
• Provider: physical data centers, hardware, hypervisor, core services. The building.
• Customer: <strong>data, identities, access configuration, network rules, guest OS and apps</strong> (depending on IaaS/PaaS/SaaS). Your office.
• The more managed the service, the more the provider handles. But data and access are always yours. Always.

<strong>The top real-world causes of cloud incidents</strong> (the juicy ones)
• <strong>Misconfiguration</strong>: public storage buckets, open security groups, exposed databases, default credentials.
• <strong>Excessive IAM permissions</strong> and leaked access keys (in code repos! People really do this).
• Unpatched workloads, weak secrets management, missing logging.

<strong>Controls</strong>
• <strong>IAM</strong>: least privilege roles, MFA on every human, short-lived credentials, no root account use, service accounts scoped.
• <strong>Network</strong>: private subnets, security groups with minimal rules, no 0.0.0.0/0 (the whole internet) for admin ports, private endpoints.
• <strong>Data</strong>: encryption at rest (KMS, customer-managed keys) and in transit, backups, versioning.
• <strong>Logging</strong>: CloudTrail/Activity logs, flow logs, centralized SIEM.
• <strong>CSPM</strong> (cloud security posture management) scans for misconfigurations. <strong>CWPP</strong> protects workloads. <strong>CASB</strong> is the bouncer for SaaS usage and data movement.
• <strong>Secrets management</strong> (Vault, Key Vault, Secrets Manager). Never commit secrets.
• <strong>IaC scanning</strong> (Terraform, CloudFormation, infrastructure described as code) catches issues before deployment.
• <strong>Container security</strong>: scan images, minimal base images, non-root, network policies, runtime protection.

<strong>Data residency and sovereignty</strong>: where your data physically lives legally matters (GDPR).

<strong>Multi-tenancy</strong>: many customers share the same hardware, so isolation between them matters. <strong>Shadow IT</strong>: departments quietly buying cloud services IT never heard of.

<strong>Vendor risk</strong>: outages and lock-in. Design for <strong>availability zones</strong>, backups, exit plans.

<strong>Serverless</strong>: no servers to patch, sure, but code, permissions and event inputs are still yours.

<strong>Questions to ask</strong>: Who can reach it? Who can change it? What is logged? Where are the keys? What happens if it is deleted?`,
      memory: 'Provider locks the building, you lock your office, your desk and your safe. Data, identity and config are always on your side.',
      examTip: 'Most cloud breaches are customer misconfigurations, not provider failures. When in doubt, pick the answer about config, IAM and monitoring.',
      facts: ["Data and identity are always yours", "Misconfig is the top cause", "CSPM finds misconfigurations", "CASB governs SaaS", "Keys in code are a disaster", "Use KMS and secrets managers"]
    },
    {
      id: 'data-protection', title: 'Data Protection and Classification', tags: ['sec', 'crypto'],
      chain: ["Know what data you have", "Classify it", "Protect at rest, in transit, in use", "Limit and monitor access", "Retain and dispose properly"],
      blurb: 'Not all data is equal. Guard the crown jewels harder than the lunch menu. The tea: the safest data is the data you never collected.',
      detail: `Okay, so first rule of data protection: you cannot protect what you have not labeled.

<strong>Data states</strong> (three moods, three locks)
• <strong>At rest</strong> (parked on disks, in databases): encrypt (AES-256), control access.
• <strong>In transit</strong> (moving across networks): TLS, VPN, SSH.
• <strong>In use</strong> (in memory, being processed): the hard one. Secure enclaves/confidential computing, memory protections.

<strong>Classification examples</strong>: public, internal/private, confidential, restricted/secret (government: unclassified, confidential, secret, top secret). Cast list: the data owner, the custodian, and controller vs processor (GDPR).

<strong>Data types</strong>: <strong>PII</strong> (personal info), <strong>PHI</strong> (health info), financial/PCI, intellectual property, credentials. Neural/biometric data is extremely sensitive (see the Neuro course).

<strong>The toolbox</strong>
• <strong>Encryption</strong>, <strong>hashing</strong>.
• <strong>Masking</strong> (hide part: ****1234), <strong>tokenization</strong> (swap in a meaningless token, the real value sits in a vault), <strong>anonymization</strong>/<strong>pseudonymization</strong>.
• <strong>DLP</strong> (data loss prevention): the border guard that detects and blocks sensitive data leaving (email, USB, cloud uploads).
• <strong>Access controls</strong>, <strong>rights management</strong> (documents carry their own permissions, even after they leave).
• <strong>Geofencing</strong>, <strong>segmentation</strong>.
• <strong>Data minimization</strong>: collect only what you need. Plot twist: data you never stored cannot leak.

<strong>Lifecycle</strong>: create, store, use, share, archive, destroy. <strong>Retention policies</strong> say how long to keep it, and <strong>legal hold</strong> says "do not delete, lawyers are watching." <strong>Secure disposal</strong>: shredding, degaussing, cryptographic erase (NIST 800-88).

<strong>Regulation</strong>, the people who can fine you
• <strong>GDPR</strong> (EU): consent, rights to access/erasure, breach notification within 72 hours, fines up to 4% of global turnover or 20 million euros.
• <strong>HIPAA</strong> (US health), <strong>PCI DSS</strong> (card data), <strong>CCPA/CPRA</strong> (California), SOX (financial reporting), FERPA (student records).

<strong>Data sovereignty</strong>: legal rules based on where data is stored.

<strong>Breach basics</strong>: know what you hold, who can reach it, and how fast you can tell regulators and users.

<strong>Backups hold data too</strong>: encrypt and control them, or they are the side door.`,
      memory: 'Three states: at rest (parked), in transit (moving), in use (working). Each needs a different lock.',
      examTip: 'Tokenization replaces data with a meaningless token (original stored elsewhere). Masking just hides part of the value. Encryption is reversible with a key. Three cousins, three different jobs.',
      facts: ["At rest, in transit, in use", "Mask, tokenize, encrypt", "DLP blocks data leaks", "GDPR breach notice: 72 hours", "Classify, then protect", "Minimize what you collect"]
    },
    {
      id: 'resilience-backup', title: 'Resilience, Backups and Disaster Recovery', tags: ['sec'],
      chain: ["Things fail", "Redundancy keeps it running", "Backups bring it back", "RTO and RPO set the targets", "Test the recovery"],
      blurb: 'A backup you never tested is a hope, not a plan. The tea: plenty of companies found out their backups were empty on the worst day possible.',
      detail: `Okay, so everything fails eventually. Disks die, power drops, ransomware shows up. Resilience is about being boring when it happens.

<strong>Availability tools</strong>
• <strong>Redundancy</strong>: duplicate the parts (dual power supplies, multiple ISPs). A spare tire for everything.
• <strong>RAID</strong>: RAID 0 (speed, zero protection, yikes), 1 (mirror), 5 (striping + parity, survives 1 disk), 6 (survives 2), 10 (mirror + stripe). Plot twist: RAID is NOT a backup. Delete a file and RAID happily deletes it everywhere.
• <strong>Clustering and load balancing</strong>, <strong>failover</strong>, <strong>geographic dispersal</strong>, <strong>UPS and generators</strong>, <strong>high availability</strong>.

<strong>Backups</strong>
• <strong>Full</strong> (everything), <strong>incremental</strong> (changes since the last backup of any type: small, but slower to restore), <strong>differential</strong> (changes since the last full: bigger, but faster to restore).
• <strong>3-2-1 rule</strong>: <strong>3</strong> copies, on <strong>2</strong> different media, <strong>1</strong> offsite. Modern add-on: an <strong>immutable/offline</strong> copy against ransomware (3-2-1-1-0: plus 1 offline, 0 errors after verification).
• <strong>Snapshots</strong>, replication (sync/async), cloud backups. Encrypt your backups.

<strong>The targets</strong> (the numbers everyone argues about)
• <strong>RTO</strong> (recovery time objective): how fast must it be back? (e.g. 4 hours).
• <strong>RPO</strong> (recovery point objective): how much data can we afford to lose? (e.g. 15 minutes of data).
• <strong>MTTR</strong> (mean time to repair), <strong>MTBF</strong> (mean time between failures), <strong>MTD</strong> (max tolerable downtime).
• <strong>BIA</strong> (business impact analysis): which systems matter most and what an outage costs.

<strong>Recovery sites</strong>
• <strong>Hot</strong>: fully equipped, ready in minutes to hours, expensive. The fully furnished apartment.
• <strong>Warm</strong>: some equipment, hours to days.
• <strong>Cold</strong>: empty space, days to weeks, cheap. Bring your own everything.

<strong>The plans</strong>: <strong>BCP</strong> (business continuity), <strong>DRP</strong> (disaster recovery), <strong>IRP</strong> (incident response). Keep paper copies, contact lists, runbooks. The internet may be the thing that is down.

<strong>Testing</strong>: tabletop exercises (talk it through), walkthroughs, simulations, parallel and full failover tests, restore tests. Verify backups actually restore.

<strong>Ransomware resilience</strong>: offline/immutable backups, segmentation, tested restores, practiced response.

<strong>Single point of failure (SPOF)</strong>: the one thing that takes everything down with it. Find it and remove it.

Quick math: if RPO is 1 hour, back up (or replicate) at least hourly.`,
      memory: 'RTO = how long to get back up (Time). RPO = how much data can you lose (Point in time). 3-2-1: three copies, two media, one offsite.',
      examTip: 'Differential restores need the last full + the latest differential. Incremental restores need the last full + ALL incrementals since. Know the trade-off, because the exam will ask.',
      facts: ["3-2-1 backups", "RTO: time to restore", "RPO: data loss window", "Hot, warm, cold sites", "RAID is not a backup", "Test your restores"]
    },
    {
      id: 'monitoring-siem', title: 'Security Monitoring, Logs and SIEM', tags: ['sec'],
      chain: ["Collect logs", "Normalize and correlate", "Alert on suspicious patterns", "Triage and investigate", "Automate the boring bits"],
      blurb: 'Logs are the security camera footage of IT. A SIEM is the one person watching thousands of cameras at once, and spotting that the same guy walked past four of them. The tea: nobody reads logs until something burns.',
      detail: `Okay, so every system gossips constantly. It writes down who logged in, what failed, what connected where. Monitoring is collecting all that chatter and noticing the juicy bits.

<strong>Where the gossip comes from</strong>: firewalls, IDS/IPS, servers, endpoints (EDR), authentication (AD, SSO), VPN, DNS, proxies, email gateways, cloud audit logs, applications, databases.

<strong>SIEM</strong> (security information and event management), the head gossip:
• <strong>Collects</strong> logs centrally, <strong>normalizes</strong> formats (makes everyone speak the same language), <strong>correlates</strong> events (failed logins from one IP, then a success, then a big data download: that is a story), <strong>alerts</strong>, <strong>stores</strong> for retention and forensics, and gives <strong>dashboards</strong> and reports.
• Examples: Splunk, Microsoft Sentinel, Elastic, QRadar, Wazuh (open source).

<strong>The sidekicks</strong>: <strong>SOAR</strong> automates response playbooks (disable account, block IP, open ticket). <strong>UEBA</strong> is user and entity behavior analytics (learn what normal looks like, flag the weird). <strong>XDR</strong> is extended detection across endpoint, network, cloud, email.

<strong>Useful logs</strong>: Windows Security events (4624 successful logon, 4625 failed logon, 4672 special privileges), Linux auth.log, firewall deny logs, DNS queries, web server access logs.

<strong>Detection ideas</strong> (what a suspicious story looks like)
• Many failed logins then one success.
• Logins from impossible locations (travel across the world in 5 minutes).
• New admin accounts, privilege changes.
• Large outbound transfers at night.
• Process oddities (Word starting PowerShell, that is not normal).
• Disabled security tools, cleared logs. Someone is covering tracks.
• Unusual DNS or beaconing (regular small connections to one host, like malware checking in with its boss).

<strong>Good logging practice</strong>
• <strong>Synchronize time</strong> (NTP). Protect logs from tampering (write-once, remote storage).
• Log enough (authentication, admin actions, data access), not everything (cost and noise).
• Define retention (e.g. 90 days hot, 1 year archive, or by regulation).
• Tune rules: too many false positives cause <strong>alert fatigue</strong>, which is analysts ignoring the smoke alarm because it always beeps.

<strong>Analyst workflow</strong>: alert, triage (true or false positive, severity), investigate (context, related events), contain, document, improve the rule.

<strong>Other tools</strong>: <strong>NetFlow</strong> (who talked to whom), packet capture, <strong>threat intel feeds</strong> (IoCs), <strong>vulnerability scanners</strong>, <strong>honeypots</strong>, <strong>file integrity monitoring</strong>.

<strong>Metrics</strong>: MTTD (mean time to detect), MTTR (to respond). Fewer minutes between breach and detection means less damage.

Tie to the Math course: base rates matter. If real attacks are rare, even a 1% false positive rate buries the real ones under mountains of fakes, so tune carefully.`,
      memory: 'Collect, correlate, alert, act. A SIEM is a smart inbox for logs, and SOAR is the assistant that answers the routine ones.',
      examTip: 'Time synchronization is essential for correlating logs. If clocks disagree, the attack timeline turns into nonsense and the witnesses all contradict each other.',
      facts: ["SIEM collects and correlates", "SOAR automates playbooks", "UEBA baselines behavior", "4624 success, 4625 failed (Windows)", "Sync time with NTP", "Alert fatigue is real"]
    },
    {
      id: 'incident-response', title: 'Incident Response and Digital Forensics', tags: ['sec'],
      chain: ["Prepare", "Identify", "Contain", "Eradicate and recover", "Lessons learned"],
      blurb: 'When something bad happens, the team with a practiced plan stays calm. The team without one improvises, and improvising during a breach is how evidence gets stomped. The tea: the plan matters more than the hero.',
      detail: `Okay, so an incident just hit. Phones are ringing. Who does what? That is exactly why you write the plan before the fire.

<strong>NIST incident response phases</strong> (commonly taught as PICERL):
1. <strong>Preparation</strong>: plan, team, tools, contacts, training, backups, playbooks. The only phase you do before the emergency.
2. <strong>Identification (detection and analysis)</strong>: is it a real incident or a false alarm? Scope, severity, affected systems.
3. <strong>Containment</strong>: short-term (isolate the host, disable the account, block the IP) and long-term (patch, segment). Preserve evidence while you do it.
4. <strong>Eradication</strong>: remove the malware, close the hole, reset credentials.
5. <strong>Recovery</strong>: restore from clean backups, monitor closely, because attackers love a comeback.
6. <strong>Lessons learned</strong>: blameless review, update the plan and controls.

<strong>Team roles</strong>: incident commander, analysts, communications, legal, HR, management, public relations. Decide in advance who can make the big calls (like pulling the plug).

<strong>Communication</strong>: need-to-know only, out-of-band channels (the attacker may be reading your email!), legal and regulatory notifications (GDPR 72 hours), customers.

<strong>Evidence handling (forensics)</strong>, where it gets CSI
• <strong>Chain of custody</strong>: a documented trail of who handled the evidence and when. Break it and the evidence is gossip a court will not hear.
• <strong>Order of volatility</strong> (collect the most fleeting first): CPU registers/cache, RAM, network state, running processes, disk, remote logs, backups, archives. Memory is the ice cream on a hot day.
• <strong>Disk images</strong>: a bit-for-bit copy, and you work on the copy. <strong>Hash</strong> (SHA-256) it to prove nothing changed.
• <strong>Write blockers</strong> physically prevent modification.
• <strong>Legal hold</strong> and <strong>e-discovery</strong>.
• <strong>Timelines</strong> built from logs and file metadata.

<strong>Common mistakes</strong>: rebooting (memory evidence gone), wiping too soon, no logs, no backups, unclear authority, tipping off the attacker that you know, forgetting persistence (the way back in they left behind).

<strong>Playbooks</strong> for common incidents: phishing, ransomware, lost device, DDoS, insider, data leak. <strong>Tabletop exercises</strong> practice these as a talk-through without touching production.

<strong>Metrics</strong>: time to detect, contain, recover; number of incidents by type.

<strong>Threat hunting</strong>: do not wait for the alarm, go looking for hidden attackers using hypotheses and ATT&CK.

If you ever suspect a breach at home or work: disconnect from the network (do not power off if you want memory evidence), tell the right people, and do not try to be a hero.`,
      memory: 'PICERL: Prepare, Identify, Contain, Eradicate, Recover, Lessons learned. Evidence order: most volatile first, memory before disk.',
      examTip: 'Containment before eradication. Stop the bleeding first, then remove the cause. And preserve evidence before wiping anything.',
      facts: ["PICERL phases", "Chain of custody", "Order of volatility: RAM before disk", "Hash images", "Tabletop exercises", "GDPR: notify in 72 hours"]
    },
    {
      id: 'grc-compliance', title: 'Governance, Risk and Compliance', tags: ['sec', 'arch'],
      chain: ["Policies set direction", "Standards and procedures detail it", "Risk assessments prioritize", "Compliance proves it", "Audits check it"],
      blurb: 'The paperwork that decides how a security program runs. Boring until the day an auditor, regulator or lawyer walks in. The tea: that is the day everybody suddenly loves documentation.',
      detail: `Okay, so GRC is the grown-up table of security. Less hacking, more "who approved this and where is the proof?" Do not skip it, because it is where careers (and fines) are made.

<strong>Governance documents</strong> (broad to specific, like zooming in on a map):
• <strong>Policy</strong>: management's rule ("all laptops must be encrypted"). The what and why.
• <strong>Standard</strong>: the specific required settings (AES-256, 14+ character passwords).
• <strong>Guideline</strong>: friendly advice, not mandatory.
• <strong>Procedure</strong>: the step by step how-to.
Common policies: acceptable use (AUP), password, data classification, incident response, BYOD, remote access, change management, vendor management.

<strong>The cast</strong>: board/executives, <strong>CISO</strong> (chief information security officer), data owner, data custodian, data controller/processor (GDPR), DPO (data protection officer).

<strong>Risk management</strong>: identify, assess (qualitative, with words like "high", or quantitative, with dollar numbers), treat (mitigate, transfer, avoid, accept), monitor. A <strong>risk register</strong> is the list of risks, owners and status. <strong>Risk appetite/tolerance</strong> is how much heat the company can stand. <strong>Third-party risk</strong>: vendors and supply chain (questionnaires, SOC 2 reports, contract clauses, right to audit). Your vendor's mess becomes your mess.

<strong>Compliance and frameworks</strong>
• <strong>Legal/regulatory</strong>: GDPR, HIPAA, SOX, GLBA, PCI DSS (industry), CCPA/CPRA, NIS2 (EU), national laws.
• <strong>Frameworks</strong>: <strong>NIST CSF 2.0</strong> (Govern, Identify, Protect, Detect, Respond, Recover), <strong>NIST SP 800-53</strong>, <strong>ISO/IEC 27001</strong>, <strong>CIS Controls</strong>, <strong>SOC 2</strong>, COBIT.
• <strong>Penalties</strong>: fines, loss of license, reputation damage. The last one stings longest.

<strong>Audits and assessments</strong>: internal vs external, <strong>attestation</strong> (a signed "yes, this is true"), <strong>penetration tests</strong>, <strong>vulnerability assessments</strong>, <strong>gap analysis</strong>, continuous monitoring. Evidence matters: screenshots, logs, tickets. If it is not written down, it did not happen.

<strong>Change management</strong>: request, approval, testing, rollback plan, documentation. Many outages and breaches follow an unmanaged change.

<strong>Business continuity</strong> and <strong>security awareness training</strong> are part of the program too.

Plot twist, key idea: compliance is not the same as security. You can pass an audit and still get breached. Use compliance as a floor, not a ceiling.

<strong>Privacy</strong>: privacy impact assessments (DPIA), data subject rights (access, rectify, erase), consent, lawful basis.

<strong>Ethics and acceptable behavior</strong>: conflicts of interest, whistleblowing, due care and due diligence.`,
      memory: 'Policy says WHAT and WHY. Standard says exactly HOW MUCH. Procedure says the step-by-step. Guideline is the "nice to follow" advice.',
      examTip: 'Compliance does not equal security. If asked what a framework is for, think "common language and checklist", not "guarantee".',
      facts: ["Policy, standard, procedure, guideline", "NIST CSF 2.0 has 6 functions", "ISO 27001: ISMS", "SOC 2 for service providers", "Third-party risk matters", "Compliance is a floor"]
    },
    {
      id: 'physical-awareness', title: 'Physical Security and Security Awareness', tags: ['sec'],
      chain: ["Control who enters", "Layered physical barriers", "Detect and record", "Train every person", "Culture beats tools"],
      blurb: 'If someone can walk in and plug into your network, your firewall is decorative. And the weakest part of any wall is a friendly employee holding the door. The tea: kindness is a vulnerability.',
      detail: `Okay, so all the fancy cyber stuff means nothing if a stranger in a hi-vis vest strolls into the server room. Physical security is the first layer, and awareness training is how you turn every employee into a sensor.

<strong>Physical controls</strong>
• <strong>Barriers</strong>: fences, gates, <strong>bollards</strong> (short posts that stop vehicles from ramming in), walls.
• <strong>Access</strong>: badges/RFID, PIN pads, biometrics, <strong>mantraps/access vestibules</strong> (two doors, one at a time, which stops tailgating cold), turnstiles, locks (deadbolts, smart locks, cable locks for laptops), key control.
• <strong>Detection</strong>: <strong>CCTV</strong> (records and deters), motion and door sensors, alarms, security guards, visitor logs.
• <strong>Environment</strong>: <strong>fire suppression</strong> (clean agent systems in server rooms, because water and servers are enemies), HVAC, temperature and humidity, <strong>UPS</strong> and generators, flood protection, <strong>raised floors</strong>.
• <strong>Lighting</strong> and landscaping (bushes are great hiding spots).
• <strong>Faraday cages</strong> block radio signals.
• <strong>Secure areas</strong>: data centers and wiring closets locked, with access logs. <strong>Clean desk policy</strong>, <strong>screen locks</strong>, <strong>privacy screens</strong>, shredders.
• <strong>Equipment disposal</strong>: wipe, degauss or shred.

<strong>Physical threats</strong>: theft, tailgating, shoulder surfing, rogue devices (a hidden Wi-Fi pineapple, USB drops, keyloggers, a malicious device plugged into a spare network port), dumpster diving, lock picking, cloning badges, insider access.

<strong>Security awareness</strong>
• <strong>Onboarding and regular training</strong>: phishing, passwords, reporting, safe browsing, data handling, remote work.
• <strong>Phishing simulations</strong> with supportive follow-up (not punishment, nobody reports when they fear getting yelled at).
• <strong>Role-based training</strong> (developers: secure coding, executives: BEC, admins: privileged access).
• <strong>Insider threat programs</strong>: separation of duties, monitoring, offboarding, anonymous reporting.
• <strong>Culture</strong>: make reporting easy and safe. Celebrate catches.

<strong>Measuring</strong>: simulation click rate and report rate, incidents, time to report.

<strong>Exam strategy for Security+ (SY0-701)</strong>
• About 90 questions, 90 minutes, includes performance-based questions (PBQs): do them last if short on time.
• Passing score 750 on a 100 to 900 scale (check CompTIA for current details).
• Domains: General Security Concepts (12%), Threats, Vulnerabilities and Mitigations (22%), Security Architecture (18%), Security Operations (28%), Program Management and Oversight (20%).
• Read the whole question: look for words like FIRST, BEST, MOST, LEAST. Eliminate two options, then choose.
• Learn the acronyms. Yes, all of them. The alphabet soup is the test.`,
      memory: 'Layers for buildings too: fence, gate, guard, door, lock, camera. A mantrap is a one-person-at-a-time airlock.',
      examTip: 'For PBQs, skip and return. Do all the multiple choice first so you bank points, then spend leftover time on the simulations.',
      facts: ["Mantrap stops tailgating", "Bollards stop vehicles", "Clean agent fire suppression in server rooms", "Phishing sims with supportive training", "SY0-701: 90 questions, 90 minutes", "Passing score 750 (verify current)"]
    }
  ]
},
{
  id: 'handson', icon: '🧰', title: 'Hands-On Lab Skills',
  subtitle: 'The practical toolkit: Python, regex, Bash and PowerShell, HTTP, DevTools, SQL, APIs, Windows and Active Directory, packet capture. Authorized lab use only.',
  concepts: [
    {
      id: 'python-for-security', title: 'Python for Security Work', tags: ['basics', 'off'],
      chain: ['Script a boring task', 'Loops and functions repeat it', 'Sockets and libraries talk to the network', 'Parse and filter the results', 'Report what matters'],
      blurb: 'Okay so every security person eventually writes scripts, because nobody wants to check 500 servers by hand. Python is the favorite since it reads almost like English. Plot twist: your first useful tool is about ten lines long.',
      detail: `<strong>Why Python</strong>: quick to write, readable, and it has libraries for everything: networking, web requests, parsing, crypto. Most security tools you will ever meet are written in it, and so are most one-off scripts that save analysts hours.

<strong>The building blocks you actually need</strong>
• <strong>Variables and strings</strong>: <code>host = "10.0.0.5"</code> puts a value in a labeled box.
• <strong>Loops</strong>: <code>for port in range(20, 25):</code> repeats a block. Boring work, automated.
• <strong>Conditions</strong>: <code>if len(password) < 8:</code> makes decisions.
• <strong>Lists and dictionaries</strong>: collections, and lookup tables (great for counting failed logins per IP).
• <strong>Functions</strong>: named recipes with <code>def</code> so you can reuse and test one piece at a time.
• <strong>Files</strong>: read a log, process each line, write a report.

<strong>Sockets in one breath</strong>: a socket is one end of a network connection. A tiny port checker simply tries to connect to host and port, and if it succeeds the port is open. Real scanners like Nmap are far smarter (and faster), but writing your own once teaches you what a scan really is. <strong>Authorized lab targets only</strong>: your own VM or a scope you were given in writing.

<strong>Libraries worth knowing</strong>: <code>socket</code> (connections), <code>requests</code> (talk to web servers and APIs), <code>re</code> (pattern matching), <code>hashlib</code> (hashes), <code>subprocess</code> (run other tools), <code>argparse</code> (give your script command-line options).

<strong>Defender use cases</strong>: parse auth logs and flag brute force, check certificates for expiry, hash files and compare against known-good lists, call a vulnerability database API, auto-open tickets. Many "hacking" skills are actually automation skills.

<strong>Good habits</strong>: add timeouts so scripts do not hang, never hardcode passwords or API keys (use environment variables), handle errors, and comment why, not just what. A script that scans without permission is still an illegal scan, no matter how short the code.`,
      memory: 'Boring task, loop it, talk to the network, filter the output, report. Python is the glue that turns an afternoon of clicking into ten seconds of running.',
      examTip: 'Scripting questions on Security+ are conceptual: know that automation reduces human error and response time (SOAR, scripting, APIs). Know that Python and PowerShell are the common scripting languages, and that secrets do not belong inside scripts.',
      facts: ['Python is readable and has libraries for networking, web and crypto', 'A socket is one end of a network connection', 'A connect succeeding on a port means it is open', 'Never hardcode secrets in scripts, use environment variables or a vault', 'Add timeouts and error handling', 'Scripts that scan need authorization too'],
      tryTip: 'Play the WHITE HAT game in the games page: you write real Python (it runs in the page, offline) to check passwords, parse a log and decode a flag.'
    },
    {
      id: 'regex-data-extraction', title: 'Regex and Data Extraction', tags: ['basics', 'off'],
      chain: ['Logs are walls of text', 'A pattern describes the shape you want', 'The engine finds every match', 'Groups capture the useful parts', 'Counts and lists become findings'],
      blurb: 'Okay so a log file can have a million lines and you only care about the ten that matter. Regular expressions (regex) are a tiny language for describing text patterns, like "four numbers, a dot, four numbers". They look like cat walking on a keyboard, and they are insanely useful.',
      detail: `<strong>What regex is</strong>: a pattern you write once and the computer applies to huge amounts of text. Instead of searching for one exact word, you search for a <em>shape</em>: any IP address, any email, any line that starts with FAILED.

<strong>The core pieces (learn these and you can read most patterns)</strong>
• <code>.</code> any one character
• <code>\\d</code> a digit, <code>\\w</code> a letter, digit or underscore, <code>\\s</code> whitespace
• <code>*</code> zero or more, <code>+</code> one or more, <code>?</code> optional, <code>{3}</code> exactly three
• <code>[abc]</code> any one of a, b, c. <code>[0-9]</code> a range
• <code>^</code> start of line, <code>$</code> end of line
• <code>( )</code> a group you can capture, <code>|</code> either-or

<strong>Example</strong>: a simple pattern for an IPv4-looking string is <code>\\d{1,3}(\\.\\d{1,3}){3}</code>: one to three digits, then three more groups of dot plus one to three digits. It also matches 999.999.999.999 (not a valid address), a reminder that regex checks the shape, not the meaning.

<strong>Where you use it</strong>: <code>grep -E</code> on the command line, the <code>re</code> module in Python, SIEM search boxes (Splunk, Elastic), IDS rules, web application firewalls, and data loss prevention (finding credit card number shapes in outgoing traffic).

<strong>Defender examples</strong>: extract every failed-login IP from an auth log and count them, find API keys accidentally committed to code, spot suspicious user agents, pull domains out of phishing emails.

<strong>Gotchas</strong>
• Greedy matching grabs too much by default. Add <code>?</code> to make it lazy.
• Very complicated patterns can be slow or even used for denial of service (ReDoS, regex denial of service). Keep them simple.
• Regex is great for flat text, not for nested formats like HTML or JSON. Use a real parser there.
• Test your patterns on sample lines before trusting them on a real incident.`,
      memory: 'Regex is a shape detector: dots for anything, plus and star for repeats, brackets for choices, parentheses to catch the good bits. Write it small, test it on three lines, then unleash it.',
      examTip: 'Exams rarely ask you to write regex, but they do expect you to know that pattern matching powers log analysis, IDS signatures and DLP. If a scenario says "find all credit card numbers in outbound traffic", think pattern matching.',
      facts: ['Regex describes the shape of text, not exact words', 'Digit = \\d, whitespace = \\s, any character = .', 'Star = zero or more, plus = one or more', 'Used in grep, Python, SIEM searches and DLP', 'Greedy matches can grab too much', 'Complicated patterns can cause ReDoS'],
      tryTip: 'Try it: grep -E "FAILED.*from [0-9.]+" auth.log in the WHITE HAT terminal pulls the failed-login lines with their IP.'
    },
    {
      id: 'bash-powershell-automation', title: 'Bash and PowerShell Automation', tags: ['basics', 'sec'],
      chain: ['Command line does one thing', 'Pipes chain commands together', 'Scripts save the chain in a file', 'Loops and conditions add logic', 'Scheduled jobs run it for you'],
      blurb: 'Okay so the command line is where admins and attackers both live. Bash rules Linux and macOS, PowerShell rules Windows (and now runs on Linux too). Learn to chain small commands and you can answer in one line what a spreadsheet would take an hour for.',
      detail: `<strong>Bash (Linux/macOS)</strong> treats everything as text. Small commands do one job each, and the pipe <code>|</code> feeds one command output into the next.
• <code>cat auth.log | grep FAILED | wc -l</code> counts failed logins.
• <code>sort | uniq -c | sort -nr</code> counts duplicates and ranks them. The classic "who is hammering us" one-liner.
• <code>for f in *.log; do echo $f; done</code> loops over files. <code>if [ -f file ]; then ...; fi</code> decides.
• <code>chmod</code>, <code>chown</code> change permissions. <code>find / -perm -4000</code> finds files with the SUID bit (defenders audit these).

<strong>PowerShell (Windows)</strong> is different: it passes <em>objects</em>, not plain text, so you filter by properties.
• <code>Get-Process | Where-Object CPU -gt 100</code> lists busy processes.
• <code>Get-EventLog Security -Newest 100</code> reads the Windows security log. <code>Get-LocalUser</code> lists accounts.
• Verbs and nouns: <code>Get-</code>, <code>Set-</code>, <code>New-</code>, <code>Remove-</code> plus a thing. Very guessable.
• Execution policy and script signing are guardrails, not real security, but they do reduce accidental damage.

<strong>Why defenders care</strong>: logs, audits, patch checks and incident triage are all faster with a script. Attackers love the same tools ("living off the land") because built-in tools look normal. That is why defenders enable <strong>PowerShell logging</strong> (script block logging and transcription), constrain language modes, and alert on suspicious encoded commands.

<strong>Safety habits</strong>
• Read a script before running it. Never paste a one-liner from a forum into an admin shell.
• Test on a copy or in a lab. A <code>rm -rf</code> typo has ruined many Mondays.
• Use least privilege: do not run everything as root or Administrator.
• Quote your variables, check exit codes, and log what the script does.`,
      memory: 'Bash passes text, PowerShell passes objects, and both love a pipe. Chain tiny commands, test in a lab, and turn on logging because attackers use the same tools.',
      examTip: 'Know that PowerShell is a common attacker tool because it is built in, so scripting logging and constrained language are the answers. Know that scripting and automation reduce human error and speed up response.',
      facts: ['Bash pipes text, PowerShell pipes objects', 'grep, sort, uniq -c are the log-analysis trio', 'PowerShell uses Verb-Noun commands', 'Enable PowerShell script block logging', 'find / -perm -4000 lists SUID files', 'Never run a script you have not read'],
      tryTip: 'In the WHITE HAT game terminal try: cat auth.log | grep FAILED | sort | uniq -c to see which lines repeat.'
    },
    {
      id: 'http-deep-dive', title: 'HTTP Deep Dive: Methods, Headers and Cookies', tags: ['basics', 'net', 'off'],
      chain: ['Browser sends a request', 'Method says what to do', 'Headers carry extra info', 'Server replies with a status and body', 'Cookies keep you logged in'],
      blurb: 'Okay so every web page, API call and login is just a text conversation: a request goes out, a response comes back. Learn to read raw HTTP and the web stops being magic. Plot twist: most web attacks are people being clever with that plain text.',
      detail: `<strong>A request has three parts</strong>: a <em>request line</em> (<code>GET /login HTTP/1.1</code>), <em>headers</em> (key-value lines like <code>Host</code>, <code>User-Agent</code>, <code>Cookie</code>), and an optional <em>body</em> (form data, JSON).

<strong>Methods (the verb)</strong>
• <strong>GET</strong>: fetch something. Should not change anything.
• <strong>POST</strong>: send data (logins, forms). <strong>PUT/PATCH</strong>: update. <strong>DELETE</strong>: remove.
• <strong>OPTIONS/HEAD</strong>: ask what is allowed, or fetch only headers.
Defender note: servers should only allow the methods they need, and never let GET change state (it makes CSRF easier).

<strong>Status codes (the mood of the response)</strong>
• 2xx success (200 OK). 3xx redirect (301, 302). 4xx your fault (400 bad request, 401 not authenticated, 403 forbidden, 404 not found). 5xx the server fault (500, 503).
• A 401 vs 403 vs 404 difference can leak information, so some apps return the same message for all.

<strong>Headers that matter for security</strong>
• <code>Cookie</code> / <code>Set-Cookie</code>: session handling. Flags: <strong>HttpOnly</strong> (JavaScript cannot read it), <strong>Secure</strong> (HTTPS only), <strong>SameSite</strong> (limits cross-site sending).
• <code>Authorization</code>: tokens and credentials.
• <code>Content-Security-Policy</code>: limits where scripts can load from (XSS defense). <code>Strict-Transport-Security</code> (HSTS): always use HTTPS. <code>X-Frame-Options</code>: stop clickjacking.
• <code>User-Agent</code> and <code>Referer</code> are easily faked, so never trust them for security.

<strong>Cookies in plain words</strong>: HTTP is stateless (the server forgets you each request), so after login the server hands your browser a session ID cookie and your browser shows it on every request. Steal the cookie and you can impersonate the user, which is why the flags above exist.

<strong>HTTPS</strong> is the same conversation wrapped in TLS encryption. It hides the content in transit, but it does not make the site itself safe.

<strong>Authorized practice</strong>: read requests with your browser developer tools (Network tab) or a proxy on your own lab app. Never intercept other people's traffic.`,
      memory: 'Verb, path, headers, body out. Status, headers, body back. Cookies are the wristband that proves you already got in, so guard them with HttpOnly, Secure and SameSite.',
      examTip: 'Match the status code families (2xx, 3xx, 4xx, 5xx). Know the cookie flags and what each prevents. Know that HSTS forces HTTPS and CSP restricts scripts. Know that HTTP is stateless, which is why sessions exist.',
      facts: ['GET fetches, POST sends data, PUT updates, DELETE removes', '401 means not authenticated, 403 forbidden, 404 not found', 'HttpOnly blocks JavaScript from reading a cookie', 'Secure sends a cookie only over HTTPS', 'HSTS forces browsers to use HTTPS', 'HTTP is stateless, so cookies carry the session'],
      tryTip: 'Open any site, press F12, pick the Network tab and click a request: you can read the method, status code, request headers and the Set-Cookie flags yourself.'
    },
    {
      id: 'browser-devtools-javascript', title: 'Browser DevTools and JavaScript Basics', tags: ['basics', 'off'],
      chain: ['Browser downloads page and scripts', 'DevTools shows what it received', 'JavaScript runs on your machine', 'Console lets you test ideas', 'Client-side checks are never real security'],
      blurb: 'Okay so your browser ships with a free security lab: press F12. You can see every request, every script and every cookie. Plot twist for developers: anything running in the browser belongs to the user, which means hiding stuff there protects nothing.',
      detail: `<strong>Opening DevTools</strong>: F12 or right-click, Inspect. The tabs that matter:
• <strong>Elements</strong>: the live page structure (HTML) and styles. You can edit it locally, which changes only YOUR copy.
• <strong>Console</strong>: run JavaScript and read errors. Great for testing small ideas.
• <strong>Network</strong>: every request and response, with headers, cookies and timing.
• <strong>Sources</strong>: the JavaScript files, with a debugger (breakpoints, step through).
• <strong>Application</strong>: cookies, local storage, session storage.

<strong>JavaScript in ten lines of understanding</strong>
• It runs in the browser: variables (<code>let x = 5</code>), functions, events (click, submit), and it can change the page.
• It can call servers in the background (<code>fetch</code>), which is how modern apps load data without reloading.
• Security-relevant: JavaScript reads cookies (unless HttpOnly) and local storage, so an injected script (XSS) can steal them.

<strong>The golden rule</strong>: <em>never trust the client</em>. A "disabled" button, a hidden field, a price in a form, or a check written in JavaScript can be changed by the user in seconds. Real validation and authorization must happen on the <strong>server</strong>. Client-side checks only exist to be friendly.

<strong>What defenders learn here</strong>
• Spot secrets leaked in front-end code (API keys in a JS file are public the second you publish).
• Understand how XSS works: untrusted input gets inserted into the page as code. Defenses: output encoding, CSP, HttpOnly cookies, sanitizing.
• Check what third-party scripts load. Each one is trust you handed to a stranger (supply chain).

<strong>Authorized practice</strong>: use DevTools on your own pages or on intentionally vulnerable practice apps (like OWASP Juice Shop run locally). Reading a public page is fine. Tampering with a real site beyond normal use is not.`,
      memory: 'F12 is a free microscope. The browser belongs to the user, so any rule enforced only in JavaScript is a polite suggestion. Enforce it on the server.',
      examTip: 'The big idea is "client-side validation is not security". Know that XSS is stopped by output encoding, CSP and HttpOnly cookies, and that secrets must never ship in front-end code.',
      facts: ['F12 opens browser DevTools', 'Network tab shows requests, headers and cookies', 'Console runs JavaScript', 'Client-side checks can always be bypassed', 'Never put API secrets in front-end JavaScript', 'XSS defense: output encoding, CSP, HttpOnly cookies'],
      tryTip: 'Press F12 on this page, open Application, then Local Storage: you will see the progress saved by the guide itself.'
    },
    {
      id: 'sql-fundamentals', title: 'SQL and Database Fundamentals', tags: ['basics', 'sec', 'off'],
      chain: ['Data lives in tables', 'SELECT asks questions', 'WHERE filters, JOIN connects', 'Apps build queries from input', 'Parameters keep input as data'],
      blurb: 'Okay so most apps are a pretty face on top of a database. If you do not understand how a database question is asked, SQL injection will feel like black magic. It is not magic, it is a mislaid quote mark.',
      detail: `<strong>Tables, rows, columns</strong>: a table is like a spreadsheet. Columns are fields (id, name, email, password_hash), rows are records. A <strong>primary key</strong> uniquely identifies a row. A <strong>foreign key</strong> points to a row in another table (an order points to a customer).

<strong>The four everyday commands (CRUD)</strong>
• <code>SELECT name, email FROM users WHERE id = 7;</code> read.
• <code>INSERT INTO users (name) VALUES ('Ada');</code> create.
• <code>UPDATE users SET email = 'x@y.com' WHERE id = 7;</code> change. Forget the WHERE and you update everyone.
• <code>DELETE FROM users WHERE id = 7;</code> remove. Forget the WHERE and, well, goodbye table.

<strong>Filtering and joining</strong>: <code>WHERE</code> filters rows, <code>ORDER BY</code> sorts, <code>LIMIT</code> caps results, <code>COUNT(*)</code> and <code>GROUP BY</code> summarize, <code>JOIN</code> combines tables on a shared key. Example: <code>SELECT u.name, o.total FROM users u JOIN orders o ON o.user_id = u.id;</code>

<strong>Where it meets security</strong>
• An application builds queries from user input. If it glues strings together, the input can change the query itself (SQL injection). The fix is <strong>parameterized queries</strong> (prepared statements): the query shape is sent first and the values separately, so input can never become code.
• <strong>Least privilege</strong>: the app database account should only have the rights it needs (often just SELECT, INSERT and UPDATE on specific tables), never admin.
• <strong>Never store plain passwords</strong>: store a salted, slow hash (bcrypt, Argon2). Encrypt sensitive columns where needed, and encrypt backups.
• <strong>Do not expose database ports</strong> (3306 MySQL, 5432 PostgreSQL, 1433 SQL Server) to the internet. Put them behind the app tier.
• Watch for verbose error messages: they leak table names and structure.

<strong>NoSQL note</strong>: databases like MongoDB have their own injection style (injecting query operators). The principle is the same: keep untrusted input as data.

<strong>Practice safely</strong>: install SQLite (no server needed) and run queries on your own data. Then try injection only on deliberately vulnerable local labs.`,
      memory: 'Tables, SELECT to ask, WHERE to filter, JOIN to connect. Injection happens when input becomes part of the question, so send the question and the values separately.',
      examTip: 'Remember: parameterized queries stop SQL injection, least privilege limits the damage, and database ports should never face the internet. Know CRUD maps to SELECT, INSERT, UPDATE, DELETE.',
      facts: ['Tables hold rows and columns', 'Primary key identifies a row, foreign key links tables', 'CRUD = SELECT, INSERT, UPDATE, DELETE', 'UPDATE or DELETE without WHERE hits every row', 'Parameterized queries prevent SQL injection', 'Database ports should not be exposed to the internet', 'Store passwords as salted slow hashes'],
      tryTip: 'Play the fake login in the WHITE HAT game to see exactly how the query text changes when input is glued in, then switch on parameterized queries.'
    },
    {
      id: 'apis-sessions-tokens', title: 'APIs, Sessions and Tokens (JWT, OAuth)', tags: ['basics', 'sec', 'off'],
      chain: ['Apps talk through APIs', 'Login creates a session or token', 'The client sends it with every request', 'Server checks signature and permissions', 'Expiry and scope limit the damage'],
      blurb: 'Okay so modern apps are mostly APIs: little web endpoints that return data (usually JSON). After you log in, the app hands you a token, a little proof of identity that you wave at every request. Steal the token and you are the user. That is the whole game.',
      detail: `<strong>What an API is</strong>: a set of URLs you can call to read or change data. REST APIs use HTTP methods on resources (<code>GET /users/7</code>, <code>POST /orders</code>). Data usually travels as <strong>JSON</strong>.

<strong>Sessions vs tokens</strong>
• <strong>Session cookie</strong>: server remembers you. You carry a random ID. Simple and easy to revoke (delete it on the server).
• <strong>Token (like JWT)</strong>: the token itself holds claims (who you are, when it expires), signed so it cannot be altered. The server stays stateless but revoking is harder.

<strong>JWT (JSON Web Token)</strong>: three parts separated by dots: header, payload, signature. The payload is just Base64 text, <em>readable by anyone</em>, so never put secrets in it. The signature proves it was not tampered with. Classic mistakes: accepting the "none" algorithm, using a weak signing secret, not checking expiry, trusting claims the client can edit.

<strong>OAuth 2.0 and OpenID Connect in plain words</strong>
• OAuth lets an app act on your behalf <em>without getting your password</em> ("Sign in with Google" or "let this app read my calendar"). You approve specific <strong>scopes</strong> and the app receives an <strong>access token</strong>.
• OpenID Connect adds identity (who you are) on top.
• Common flaws: loose redirect URIs, missing state parameter (CSRF), overly broad scopes, tokens in URLs.

<strong>API security checklist (what defenders enforce)</strong>
• Authenticate every request, and <strong>authorize every object</strong>. The number one API bug is Broken Object Level Authorization: changing <code>/orders/101</code> to <code>/orders/102</code> and seeing someone else's order.
• Short token lifetimes plus refresh tokens. Revocation lists for emergencies.
• Rate limiting to slow abuse and brute force. Input validation on every field.
• Use HTTPS everywhere. Never put tokens in URLs or logs.
• Return only the fields needed (excessive data exposure is a real leak).
• Inventory your APIs. Forgotten old versions ("shadow APIs") are a favorite way in.

<strong>Authorized practice</strong>: test only your own lab APIs or intentionally vulnerable ones. Poking at a real company API without permission is unauthorized access.`,
      memory: 'API = web endpoint, token = wristband. Check the wristband AND check that this wristband is allowed into THIS room. Signed does not mean secret: a JWT payload is readable by anyone.',
      examTip: 'Know the difference between authentication (who are you) and authorization (what may you do), that OAuth is for delegated access and OIDC for identity, and that JWT payloads are encoded, not encrypted. Broken object level authorization tops the API risks list.',
      facts: ['JWT has header, payload and signature', 'JWT payload is Base64 encoded, not encrypted', 'OAuth gives delegated access using scopes and tokens', 'OpenID Connect adds identity to OAuth', 'BOLA means missing per-object authorization checks', 'Use short-lived tokens and rate limiting', 'Never put tokens in URLs'],
      tryTip: 'Paste any JWT into a decoder (offline is best) and read the payload: you will see how much is visible without any key.'
    },
    {
      id: 'windows-active-directory', title: 'Windows and Active Directory Essentials', tags: ['basics', 'sec'],
      chain: ['Windows machines join a domain', 'Domain controller holds identities', 'Users and groups define access', 'Group Policy pushes settings', 'Kerberos and NTLM prove identity'],
      blurb: 'Okay so in most companies the real kingdom is not one computer, it is Active Directory (AD): the central phone book of every user, computer and permission. Own AD and you own the company. That is why attackers love it and defenders guard it like crown jewels.',
      detail: `<strong>The cast</strong>
• <strong>Domain</strong>: a managed group of computers and users. <strong>Domain controller (DC)</strong>: the server holding the directory and checking logins.
• <strong>Active Directory</strong>: Microsoft's directory service. Objects: users, computers, groups, organizational units (OUs, folders).
• <strong>Groups</strong>: give permissions to groups, then add people. Sensitive ones: Domain Admins, Enterprise Admins.
• <strong>Group Policy (GPO)</strong>: central rules pushed to machines (password rules, firewall, disabled USB, software restrictions).

<strong>Authentication in AD</strong>
• <strong>Kerberos</strong>: ticket-based. You get a ticket-granting ticket after login, then request service tickets. Very efficient, but weak service account passwords can be attacked offline (a technique known as Kerberoasting, which defenders counter with long random service account passwords or managed service accounts).
• <strong>NTLM</strong>: older challenge-response. Still around. Disable it where you can because it enables relay and pass-the-hash style attacks.

<strong>Local vs domain</strong>: every Windows PC has local accounts (like the built-in Administrator) plus domain accounts. Reusing the same local admin password everywhere is a classic mistake. <strong>LAPS</strong> (Local Administrator Password Solution) gives every machine a unique rotating password.

<strong>Tools you will see</strong>: <strong>Event Viewer</strong> and the Security log (logon events like 4624 success, 4625 failure, 4672 special privileges). <strong>PowerShell</strong>. <strong>Task Manager</strong>. <strong>Services</strong> and <strong>Registry</strong>.

<strong>Defender hardening checklist</strong>
• Tiered admin model: admin accounts for DCs never log into normal workstations.
• MFA on privileged accounts, and protect admins with Privileged Access Workstations.
• Patch the DCs first. Enable logging and send logs off the box. Monitor group changes to privileged groups.
• Remove old protocols (NTLM, SMBv1), enforce SMB signing, restrict who can create computer accounts.
• Back up AD regularly and test restore. A destroyed AD is a company-wide outage.

<strong>Practice safely</strong>: build a small AD lab in virtual machines (Windows Server evaluation edition plus a client), on an isolated network. Break and fix it there.`,
      memory: 'AD is the company phone book and the bouncer in one. Kerberos is the ticket system, GPO is the rulebook, and Domain Admins is the crown. Guard the crown, log everything, tier your admins.',
      examTip: 'Know the roles (DC, domain, OU, GPO), that Kerberos uses tickets and NTLM is legacy, that LAPS randomizes local admin passwords, and that privileged accounts need MFA and separation. Logon event IDs 4624 and 4625 show up in log questions.',
      facts: ['Domain controller stores AD and authenticates users', 'Group Policy pushes settings to machines', 'Kerberos is ticket-based, NTLM is legacy challenge-response', 'LAPS gives each machine a unique local admin password', 'Event 4624 is success, 4625 is failed logon', 'Admins of DCs should not log into workstations', 'Back up AD and test restores'],
      tryTip: 'Build a tiny lab: one Windows Server evaluation VM as a DC and one Windows client joined to the domain, on an isolated virtual network.'
    },
    {
      id: 'packet-capture-wireshark', title: 'Packet Capture with Wireshark', tags: ['net', 'sec', 'off'],
      chain: ['Network card sees frames', 'Capture tool records them', 'Filters cut the noise', 'Follow a stream to read the conversation', 'Spot cleartext and odd behavior'],
      blurb: 'Okay so a packet capture is the network security camera footage. Wireshark lets you replay it frame by frame. Plot twist: the reason HTTPS exists is how embarrassingly readable plain HTTP looks in a capture.',
      detail: `<strong>What it does</strong>: Wireshark (GUI) and tcpdump (command line) record packets crossing a network interface and decode them layer by layer: Ethernet, IP, TCP/UDP, then the app protocol (DNS, HTTP, TLS...).

<strong>Capture vs display filters</strong>
• <strong>Capture filter</strong> (set before recording): <code>host 10.0.0.5</code> or <code>port 53</code>. Keeps files small.
• <strong>Display filter</strong> (after): <code>ip.addr == 10.0.0.5</code>, <code>tcp.port == 80</code>, <code>dns</code>, <code>http.request.method == "POST"</code>. Very powerful.

<strong>Useful moves</strong>
• <strong>Follow TCP stream</strong>: shows one whole conversation in readable order.
• <strong>Statistics</strong>: conversations, protocol hierarchy, endpoints, I/O graph (spot floods).
• Look at the <strong>TCP three-way handshake</strong> (SYN, SYN-ACK, ACK) and teardown. Many SYN with no ACK can mean a scan or a SYN flood.
• Use <strong>Expert Info</strong> for retransmissions and errors (network troubleshooting).

<strong>What you learn</strong>
• Plain HTTP, FTP, Telnet and unencrypted protocols expose content, including credentials, to anyone who can capture. That is the whole argument for HTTPS, SFTP and SSH.
• TLS traffic shows only metadata (who talks to whom, sizes, timing, the SNI server name in many cases), not content.
• DNS lookups reveal what a machine is trying to reach, which helps find malware callbacks.

<strong>Where you can capture (and where you cannot)</strong>: on your own machine, on a switch port mirror (SPAN) for monitoring, or on a lab network. On a switched network you do not see other people's traffic by default. <strong>Capturing traffic you are not authorized to capture is illegal wiretapping in many places.</strong> Public Wi-Fi and a stranger's network are off limits.

<strong>Defender uses</strong>: confirm an incident, extract malware indicators (domains, IPs), prove what data left, debug weird network behavior. <strong>Tip</strong>: sample captures from the Wireshark wiki and malware-traffic-analysis sites are made for practice.`,
      memory: 'Capture, filter, follow the stream, read. Cleartext protocols are an open book, TLS is a sealed envelope you can still see the address on. Only capture what you are authorized to capture.',
      examTip: 'Know the tools (Wireshark, tcpdump), the difference between capture and display filters, the TCP handshake, and that port mirroring (SPAN) is how monitoring gets traffic on a switched network.',
      facts: ['Wireshark is a GUI, tcpdump is command line', 'Capture filters limit recording, display filters limit viewing', 'Follow TCP stream reads one conversation', 'TCP handshake is SYN, SYN-ACK, ACK', 'Cleartext protocols expose credentials', 'SPAN port mirrors traffic for monitoring', 'Capture only networks you are authorized to monitor'],
      tryTip: 'Download a sample capture from the Wireshark wiki, open it, apply the display filter http and follow a stream to see how readable plain HTTP is.'
    },
    {
      id: 'url-journey', title: 'What Happens When You Type a URL (End to End)', tags: ['basics', 'net'],
      chain: ['Browser checks caches', 'DNS turns the name into an IP', 'TCP handshake opens the connection', 'TLS builds an encrypted tunnel', 'HTTP request and response, then the page renders'],
      blurb: 'Okay so this is the favorite interview question in security, because the answer touches almost everything: DNS, TCP, TLS, HTTP, cookies, caches. If you can narrate this trip out loud, you can find where an attack or a failure lives.',
      detail: `<strong>The journey for https://example.com/login</strong>
1. <strong>Browser cache and HSTS</strong>: does the browser already know this site, or that it must use HTTPS?
2. <strong>DNS resolution</strong>: the name becomes an IP. Browser cache, then OS cache, then the resolver (your router or ISP), which asks root, TLD (.com) and authoritative servers if it does not know. Records you meet: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), TXT (verification, SPF).
3. <strong>Routing</strong>: your machine sends packets to its gateway (ARP finds the gateway MAC on the local network), NAT rewrites addresses at the edge, and routers forward hop by hop.
4. <strong>TCP three-way handshake</strong>: SYN, SYN-ACK, ACK. Reliable connection to port 443.
5. <strong>TLS handshake</strong>: the server shows its certificate, the browser checks it chains to a trusted authority and matches the name, then both sides agree on session keys. From here the traffic is encrypted.
6. <strong>HTTP request</strong>: <code>GET /login</code> with headers (Host, Cookie, User-Agent). A load balancer or CDN may answer, a web application firewall may inspect it.
7. <strong>Server side</strong>: the app checks the session, maybe queries a database, builds the response.
8. <strong>HTTP response</strong>: status code, headers (Set-Cookie, CSP, HSTS) and the body.
9. <strong>Rendering</strong>: the browser parses HTML, fetches CSS, JavaScript, images (more requests), and runs scripts.

<strong>Where attacks and defenses live</strong>
• DNS: spoofing and poisoning (defense: DNSSEC, secure resolvers). 
• ARP: spoofing on the local network (defense: dynamic ARP inspection, segmentation).
• TCP: SYN floods (defense: SYN cookies, rate limiting).
• TLS: fake or expired certificates, downgrade attempts (defense: HSTS, certificate validation, modern TLS).
• HTTP: injection, broken access control, cookie theft (defense: validation, secure cookie flags, WAF).

<strong>Great milestone</strong>: explain this trip to a friend in two minutes, and name one thing that can go wrong at each step. In Wireshark you can watch steps 2 to 6 on your own machine.`,
      memory: 'Name, number, connect, encrypt, ask, answer, draw. DNS, TCP, TLS, HTTP, render. Every layer is a place to break things or to defend them.',
      examTip: 'Be ready to order the steps: DNS resolution, TCP handshake, TLS handshake, HTTP request, response. Know ARP resolves IP to MAC on the local network, and that TLS validates the certificate chain and server name.',
      facts: ['DNS turns names into IPs (A, AAAA, CNAME, MX, TXT records)', 'TCP handshake is SYN, SYN-ACK, ACK', 'TLS checks the certificate chain and server name, then sets session keys', 'HTTP request has method, path, headers and optional body', 'ARP maps IP to MAC on the local network', 'HSTS tells browsers to always use HTTPS'],
      tryTip: 'Play "What happens when you type a URL" in the WHITE HAT game, then watch the same steps in a real Wireshark capture.'
    },
    {
      id: 'linux-permissions-users', title: 'Linux Users, Permissions and Services', tags: ['basics', 'sec'],
      chain: ['Everything is a file with an owner', 'Read, write, execute bits per role', 'Users and groups decide access', 'sudo lends power temporarily', 'Services and logs show what is running'],
      blurb: 'Okay so Linux security starts with one question: who owns this file and who may touch it? Get permissions right and half of privilege escalation disappears. Get them wrong and a boring script becomes a root key.',
      detail: `<strong>Reading a permission string</strong>: <code>-rwxr-x---</code> means: file type (<code>-</code> file, <code>d</code> directory), then three groups of three: <strong>owner</strong>, <strong>group</strong>, <strong>others</strong>. Each has read (r=4), write (w=2), execute (x=1). So rwx = 7, r-x = 5, --- = 0, and that file is <code>750</code>.

<strong>Commands to know</strong>
• <code>ls -l</code> show permissions and owners. <code>whoami</code>, <code>id</code> who am I and which groups.
• <code>chmod 640 notes.txt</code> set permissions. <code>chown alice:staff file</code> change owner and group.
• <code>sudo command</code> run one command as root (if allowed in sudoers). <code>su - user</code> switch user.
• <code>ps aux</code> processes, <code>ss -tulpn</code> listening ports, <code>systemctl status ssh</code> services.
• Logs: <code>/var/log/auth.log</code> (logins), <code>/var/log/syslog</code>, <code>journalctl -u ssh</code>.

<strong>Special bits (audit them!)</strong>
• <strong>SUID</strong> (shown as <code>s</code>): the program runs with its owner's rights, often root. Powerful and risky.
• <strong>SGID</strong> and the <strong>sticky bit</strong> (on /tmp, stops users deleting each other's files).
• World-writable files and directories are a classic weakness.

<strong>Key files</strong>: <code>/etc/passwd</code> (users), <code>/etc/shadow</code> (password hashes, readable only by root), <code>/etc/sudoers</code> (who may sudo), <code>~/.ssh/authorized_keys</code> (keys allowed to log in).

<strong>Hardening checklist</strong>
• Least privilege: no daily use of root, tight sudo rules. Strong permissions on secrets (<code>chmod 600</code> private keys).
• SSH: keys instead of passwords, disable root login, restrict users.
• Remove unneeded services and packages, patch regularly, enable a firewall (ufw, nftables), watch auth logs.
• Know your umask (default permissions for new files).

<strong>Practice</strong>: use the WHITE HAT permissions mission, then your own Linux VM. Break something, read the log, fix it.`,
      memory: 'Owner, group, others, times read, write, execute. 7 is everything, 5 is read and run, 0 is nothing. SUID is a loaded gun: audit it. Least privilege is the safety.',
      examTip: 'Decode numeric permissions (755, 644, 600), know that SUID runs as the file owner, that /etc/shadow holds hashes, and that disabling password and root SSH logins is a standard hardening step.',
      facts: ['r=4, w=2, x=1, so 7 is rwx and 5 is r-x', 'chmod changes permissions, chown changes owner', 'SUID makes a program run as its owner', '/etc/shadow holds password hashes', 'sudo grants temporary elevated rights', 'Use SSH keys and disable root login', 'auth.log records logins'],
      tryTip: 'Run ls -l in your home folder and decode each permission string into numbers, then check with stat.'
    },
    {
      id: 'git-docker-workflow', title: 'Git, Docker and Notes: Your Lab Workflow', tags: ['basics'],
      chain: ['Notes capture what you tried', 'Git tracks your scripts', 'Docker runs vulnerable labs safely', 'Snapshots let you undo mistakes', 'Write-ups prove you understood'],
      blurb: 'Okay so the people who get hired are not the ones who ran the most tools, they are the ones who can show a tidy trail of what they learned. A note system, a Git repo and a disposable lab are the unglamorous trio behind every good tester.',
      detail: `<strong>Notes</strong>: use anything searchable (Obsidian, Notion, plain Markdown, CherryTree). Per lab note: goal, commands used, what worked, what failed, how to fix it. Future you will thank present you.

<strong>Git in five commands</strong>
• <code>git init</code> start tracking a folder. <code>git add .</code> stage changes. <code>git commit -m "message"</code> save a snapshot.
• <code>git log</code> history. <code>git diff</code> what changed. <code>git push</code> publish to a remote (GitHub).
• Keep your scripts and write-ups in a repo. <strong>Never commit secrets</strong> (API keys, passwords, private keys). Use a <code>.gitignore</code> and secret scanners, because bots scrape public repos within minutes.
• Your GitHub history is a portfolio. Employers read it.

<strong>Docker for labs</strong>
• A <strong>container</strong> is a lightweight isolated process bundle, an <strong>image</strong> is its blueprint.
• <code>docker run -p 3000:3000 bkimminich/juice-shop</code> launches OWASP Juice Shop, a deliberately vulnerable app, in seconds. <code>docker ps</code>, <code>docker stop</code>, <code>docker rm</code> manage it.
• Bind labs to <code>127.0.0.1</code> or an isolated network so a vulnerable app is not reachable by others. Containers share the host kernel, so they are not a perfect security boundary.

<strong>Virtual machines and snapshots</strong>: VirtualBox or VMware with a <strong>host-only network</strong> for vulnerable VMs (Metasploitable, DVWA). Take a snapshot before experiments, restore after.

<strong>Write-ups</strong>: after each lab or CTF, write what the weakness was, how you found it and how to fix it. Teaching it is the fastest way to remember it, and it is also your reporting practice.

<strong>Safety rules</strong>: isolate vulnerable machines, never expose them to the internet, keep your real data off the lab, and only test what you own or have permission for.`,
      memory: 'Notes remember, Git tracks, Docker spawns disposable labs, snapshots undo. No secrets in repos, no vulnerable boxes on the real network.',
      examTip: 'Know that containers share the host kernel (weaker isolation than VMs), that secrets must not be committed to repositories, and that isolated lab networks keep vulnerable systems contained.',
      facts: ['Git tracks changes: init, add, commit, push', 'Never commit secrets to a repository', 'A container is a running isolated process, an image is its blueprint', 'Containers share the host kernel', 'Use a host-only network for vulnerable VMs', 'Snapshots let you roll back a lab', 'Write-ups turn labs into skill'],
      tryTip: 'Install Docker, run Juice Shop bound to localhost only, solve one challenge, and write a three-line note about it in a Git repo.'
    },
    {
      id: 'vuln-assessment-methodology', title: 'Vulnerability Assessment Method: Scope, Validate, Prioritize, Retest', tags: ['basics', 'sec', 'off'],
      chain: ['Agree the scope in writing', 'Map assets and attack surface', 'Scan, then validate by hand', 'Rate risk with context', 'Report fixes and retest'],
      blurb: 'Okay so running a scanner is not an assessment, it is pressing a button. The real job is deciding what is real, what matters and what to fix first. Plot twist: a scanner will happily scream CRITICAL about something harmless, and stay silent about something that sinks you.',
      detail: `<strong>The loop</strong>
1. <strong>Scope and rules of engagement</strong>: what, when, how hard, who to call if something breaks. In writing.
2. <strong>Asset discovery and attack surface</strong>: what exists, what faces the internet, what is forgotten (shadow IT).
3. <strong>Scan</strong>: Nessus, OpenVAS, Nikto, Nmap scripts. Authenticated scans see far more than unauthenticated ones.
4. <strong>Validate manually</strong>: confirm each finding. Scanners produce <strong>false positives</strong> (reports a flaw that is not there) and <strong>false negatives</strong> (miss a real one).
5. <strong>Prioritize with context</strong>: CVSS gives a base severity, but real risk = likelihood x impact for THIS business. Is it internet-facing? Is a public exploit available (check EPSS or the KEV list)? What data sits behind it? A medium bug on the payments server can beat a critical on a test box.
6. <strong>Report</strong>: clear evidence, impact, a specific fix, and a deadline suggestion.
7. <strong>Remediate and retest</strong>: confirm the fix really worked. Many "fixed" bugs are not.

<strong>Scanner limits</strong>: they are noisy (can slow fragile systems), cannot understand business logic (like skipping a payment step), and miss chained issues. Humans find those.

<strong>Reading a finding</strong>: ID (CVE), affected host and service, version evidence, severity, exploit availability, recommended fix (patch, config, compensating control).

<strong>Good habits</strong>: keep a findings table (ID, host, evidence, status), test scanner settings on a lab first, scan in agreed windows, and treat scan results as sensitive data (they are a map of your weak spots).

<strong>Common mistakes</strong>: reporting raw scanner output, ignoring context, scanning without authorization, not retesting.`,
      memory: 'Scope, discover, scan, validate, prioritize, report, retest. The scanner finds candidates, your brain decides what is true and what matters.',
      examTip: 'Know false positive vs false negative, authenticated vs unauthenticated scans, that CVSS is a base score and must be adjusted by context and exploitability, and that retesting confirms remediation.',
      facts: ['Scope and rules of engagement come first', 'False positive reports a flaw that is not real', 'Authenticated scans find more', 'CVSS is a starting point, not the whole risk decision', 'Check exploit availability (KEV, EPSS)', 'Always retest after remediation', 'Scan results are sensitive data'],
      tryTip: 'Play the "Scanner says critical" mission in the WHITE HAT game to practice validating and ranking findings.'
    },
    {
      id: 'pentest-reporting-practice', title: 'Writing a Report That Gets Fixed', tags: ['basics', 'off'],
      chain: ['Executive summary for leaders', 'Scope and method for context', 'Findings with evidence', 'Impact and fix per finding', 'Retest results close the loop'],
      blurb: 'Okay so clients do not pay for your cool exploit, they pay for the document that makes their problem go away. A brilliant finding with a terrible report fixes nothing. This is the skill that separates hobbyists from professionals.',
      detail: `<strong>Structure that works</strong>
1. <strong>Executive summary</strong> (one page, no jargon): what was tested, the overall risk, the top three things to fix, in business language.
2. <strong>Scope and methodology</strong>: what was included and excluded, dates, tools, standards followed (OWASP, PTES).
3. <strong>Findings</strong>, each with the same template:
   • <strong>Title</strong> and ID
   • <strong>Severity</strong> and why (impact and likelihood)
   • <strong>Affected assets</strong>
   • <strong>Description</strong>: what is wrong, in plain words
   • <strong>Evidence and reproduction steps</strong>: screenshots, requests and responses, exact steps so a developer can see it
   • <strong>Business impact</strong>: what could an attacker do with this
   • <strong>Remediation</strong>: specific fix, with a code or config example
   • <strong>References</strong>: CVE, CWE, OWASP page
4. <strong>Positive observations</strong>: what they did well (builds trust).
5. <strong>Appendices</strong>: raw output, tool versions.
6. <strong>Retest results</strong>: fixed, partially fixed, not fixed.

<strong>Writing tips</strong>
• Write for two readers: a manager (what and why it matters) and an engineer (how to reproduce and fix).
• Be precise, neutral and calm. No blame, no hype, no "easily hacked".
• One finding, one problem. Group by root cause if many are the same.
• Redact real credentials and personal data in evidence. Handle the report as confidential.

<strong>Severity words</strong>: critical, high, medium, low, informational. Define them in the report so everyone agrees.

<strong>Responsible disclosure</strong>: if you find a bug outside a contract (for example while doing bug bounty), follow the program rules or a coordinated disclosure policy. Give the owner time to fix, do not publish exploit details early, and never access more data than needed to prove the issue.

<strong>Practice</strong>: after every CTF or lab, write a mini report. It is the best portfolio piece you can have.`,
      memory: 'Exec summary for the boss, evidence for the engineer, fix for everyone. If they cannot reproduce it, they will not fix it. Calm, precise, no drama.',
      examTip: 'Know the sections of a pentest report, that severity combines impact and likelihood, that reproduction steps let developers fix the issue, and that sensitive data in evidence must be protected.',
      facts: ['Executive summary is for non-technical leaders', 'Each finding needs evidence, impact and remediation', 'Reproduction steps let developers verify and fix', 'Define severity levels in the report', 'Redact credentials and personal data', 'Include retest results', 'Follow coordinated disclosure rules'],
      tryTip: 'Pick any lab bug you solved and write a one-page report using the finding template above, then ask a friend to reproduce it from your steps.'
    },
    {
      id: 'zeek-suricata-detection', title: 'Network Detection with Zeek and Suricata', tags: ['sec', 'net'],
      chain: ['Sensor watches a copy of the traffic', 'Suricata matches signatures', 'Zeek writes rich logs of behavior', 'Alerts and logs flow to the SIEM', 'Analysts tune and investigate'],
      blurb: 'Okay so an intrusion detection system is the security camera with a brain. Suricata and Snort shout when a packet matches a known bad pattern. Zeek does not shout, it takes meticulous notes of everything, so you can investigate later. Smart teams run both.',
      detail: `<strong>IDS vs IPS</strong>: an <strong>IDS</strong> (detection) watches and alerts. An <strong>IPS</strong> (prevention) sits inline and can also block. Placement: usually on a <strong>SPAN/mirror port</strong> or network tap so it sees a copy of the traffic.

<strong>Suricata and Snort (signature-based)</strong>: rules describe what to look for. A simplified rule:
<code>alert tcp any any -> $HOME_NET 22 (msg:"SSH brute force"; flags:S; threshold: type both, track by_src, count 5, seconds 60; sid:1000001;)</code>
Parts: action, protocol, source and destination, then options in parentheses (message, content to match, thresholds, unique id). Suricata is multi-threaded and also logs protocol metadata. Signature sets: Emerging Threats and others.

<strong>Zeek (behavior and logs)</strong>: instead of rules, it turns traffic into structured logs: <code>conn.log</code> (every connection), <code>dns.log</code>, <code>http.log</code>, <code>ssl.log</code>, <code>files.log</code>. Perfect for hunting: "which hosts talked to this IP?", "any DNS names with weird length?". Scripts can add custom detection.

<strong>Detection styles</strong>
• <strong>Signature</strong>: fast, precise for known threats, blind to new ones.
• <strong>Anomaly/behavior</strong>: finds the unusual, but noisy.
• Best practice: combine both and feed alerts to a SIEM.

<strong>Tuning is the real work</strong>: a default rule set drowns you in false positives. Disable noisy rules, add allow-lists, and measure alert quality. An alert nobody trusts is the same as no alert.

<strong>Limits</strong>: encrypted traffic hides payloads (so use metadata, TLS fingerprints, DNS logs and endpoint telemetry), and attackers can evade by fragmenting or tunneling. Do not rely on one sensor.

<strong>Lab ideas</strong>: install Suricata on a VM, replay sample pcaps (tcpreplay, public malware-traffic-analysis samples), read the alerts, and write one custom rule.`,
      memory: 'Suricata shouts when it recognizes a pattern, Zeek quietly writes everything down. Place sensors where traffic is visible, tune the noise, and ship alerts to the SIEM.',
      examTip: 'Know IDS vs IPS (inline blocking), signature vs anomaly detection, that a SPAN port feeds sensors, and that tuning reduces false positives. Encrypted traffic limits payload inspection.',
      facts: ['IDS detects, IPS can block inline', 'Suricata and Snort are signature based', 'Zeek produces structured behavior logs like conn.log and dns.log', 'A SPAN port or tap gives sensors a copy of traffic', 'Tuning reduces false positives', 'Encryption limits payload inspection', 'Feed alerts into a SIEM'],
      tryTip: 'In the WHITE HAT game, build a Suricata-style rule that catches the bad packets but lets the normal ones through.'
    },
    {
      id: 'indicators-of-compromise', title: 'Indicators of Compromise and Threat Hunting Basics', tags: ['sec'],
      chain: ['Evidence an intrusion leaves behind', 'IOCs: hashes, IPs, domains, files', 'Match them against your logs', 'Hunt for behavior, not just names', 'Share and expire indicators'],
      blurb: 'Okay so every break-in leaves footprints: a strange file hash, a connection to an evil domain, a new admin account at 3am. Those footprints are called indicators of compromise (IOCs). Defenders collect them, search for them, and trade them like gossip.',
      detail: `<strong>Types of IOCs</strong>
• <strong>File hashes</strong> (SHA-256 of a malicious file), file names and paths.
• <strong>IP addresses and domains</strong> used for command and control or phishing.
• <strong>URLs, email addresses, subject lines</strong> from phishing campaigns.
• <strong>Registry keys, scheduled tasks, services</strong> used for persistence.
• <strong>Behavior</strong>: unusual login times, odd process trees, large outbound transfers.

<strong>The pyramid of pain</strong>: hashes and IPs are easy for attackers to change (low pain for them). Tools and, above all, <strong>TTPs</strong> (tactics, techniques and procedures) are hard to change. Detecting behavior hurts the attacker far more than blocking one address. MITRE ATT&CK catalogs these behaviors.

<strong>Using IOCs</strong>
• Feed lists into the SIEM, EDR or firewall for matching and blocking. Threat intelligence platforms and formats (STIX/TAXII, MISP) share them.
• <strong>IOCs go stale</strong>: IPs get reused by innocent people. Add context, source, confidence and expiry.
• <strong>Hash lookups</strong>: VirusTotal and similar services tell you if a file is known bad. <strong>Never upload sensitive internal documents to public services.</strong>

<strong>Threat hunting</strong>: proactively searching for threats nobody alerted on. Start with a hypothesis ("an attacker with stolen credentials is moving between servers"), pick data (logs, EDR), search, and turn what you learn into a new detection. Typical hunts: rare processes, unusual parent-child processes, long connections to rare domains, beaconing (regular timing), new autostart entries.

<strong>Python tie-in</strong>: counting and filtering log lines (like the Catch the attacker mission) is exactly a baby hunt.

<strong>Incident response link</strong>: IOCs help scope an incident (which machines are touched), contain it (block them) and eradicate it (find leftovers).`,
      memory: 'Footprints of the bad guy: hashes, IPs, domains, odd behavior. Hashes are cheap to change, behavior is expensive, so hunt behavior. IOCs expire, so keep context.',
      examTip: 'Know the common IOC types, that threat intel is shared via feeds (STIX/TAXII), that IOCs have a lifespan, and that threat hunting is proactive and hypothesis driven.',
      facts: ['IOCs include hashes, IPs, domains, URLs and registry keys', 'TTPs are harder for attackers to change than hashes', 'MITRE ATT&CK maps adversary behaviors', 'IOCs go stale and need context and expiry', 'Hunting starts from a hypothesis', 'STIX and TAXII share threat intelligence', 'Do not upload sensitive files to public scanners'],
      tryTip: 'Take the failed-login log from the Catch the attacker mission and write down three IOCs you could hand to a firewall team.'
    },
    {
      id: 'containers-docker-kubernetes', title: 'Containers, Docker and Kubernetes Security', tags: ['sec', 'arch'],
      chain: ['Images package an app', 'Containers share the host kernel', 'Misconfigurations break isolation', 'Kubernetes adds control planes and secrets', 'Scan, restrict and monitor'],
      blurb: 'Okay so containers are the shipping boxes of modern software, and Kubernetes is the port that moves thousands of them. They are fast and everywhere. They are also full of classic mistakes: privileged containers, old images, secrets baked in.',
      detail: `<strong>Basics</strong>: an <strong>image</strong> is a layered blueprint, a <strong>container</strong> is a running instance. Containers use Linux <strong>namespaces</strong> (isolation of processes, network) and <strong>cgroups</strong> (resource limits) but <strong>share the host kernel</strong>, so a kernel bug or bad config can break out. VMs have stronger isolation.

<strong>Docker risks and fixes</strong>
• <strong>Vulnerable or untrusted images</strong>: pull from trusted registries, pin versions, scan with Trivy or Grype, use minimal base images.
• <strong>Running as root</strong> inside the container: set a non-root USER.
• <strong>Privileged mode</strong> (<code>--privileged</code>) and mounting the Docker socket (<code>/var/run/docker.sock</code>) hand the host over. Avoid both.
• <strong>Secrets in images or environment variables</strong>: use a secrets manager or orchestrator secrets.
• <strong>Exposed ports</strong> and the Docker daemon API exposed to the network (a famous cryptomining entry point).
• Drop unneeded capabilities, use read-only filesystems, set resource limits.

<strong>Kubernetes (K8s) in plain words</strong>: a <strong>cluster</strong> has a <strong>control plane</strong> (API server, etcd storing state) and <strong>nodes</strong> running <strong>pods</strong> (groups of containers). Key security pieces:
• <strong>RBAC</strong>: who can do what through the API. Avoid cluster-admin everywhere.
• <strong>Network policies</strong>: by default pods can talk to all pods. Restrict them.
• <strong>Secrets</strong> are only base64 encoded unless you enable encryption at rest.
• <strong>Pod security standards</strong>: block privileged pods and host access.
• Protect the API server and kubelet, patch the cluster, audit logs on.

<strong>Supply chain</strong>: sign images, verify provenance, keep a software bill of materials (SBOM), and scan in the CI pipeline.

<strong>Practice</strong>: run intentionally vulnerable labs (Kubernetes Goat, bWAPP in Docker) in your own lab only, never against a real cluster.`,
      memory: 'Containers share the kernel, so isolation is thin. No root, no privileged, no socket mounts, no secrets in images. In Kubernetes: RBAC, network policies, scan images, protect the API server.',
      examTip: 'Know that containers share the host kernel (less isolation than VMs), that privileged containers and exposed Docker sockets are dangerous, that image scanning and least privilege apply, and what RBAC and network policies do in Kubernetes.',
      facts: ['Containers share the host kernel', 'Namespaces isolate, cgroups limit resources', 'Never mount the Docker socket into untrusted containers', 'Scan images with tools like Trivy', 'Kubernetes secrets are base64 unless encrypted at rest', 'Network policies restrict pod traffic', 'RBAC controls API permissions'],
      tryTip: 'Run docker run --rm alpine id to see you are root by default, then add --user 1000 and compare.'
    },
    {
      id: 'cicd-secrets-iac', title: 'CI/CD, Secrets and Infrastructure as Code Security', tags: ['sec', 'arch'],
      chain: ['Code is pushed to a repo', 'Pipeline builds and tests it', 'Secrets let it deploy', 'Infrastructure is defined as code', 'Scan and gate every step'],
      blurb: 'Okay so modern companies ship code through automated pipelines (CI/CD) and describe their servers in files (infrastructure as code). That is awesome for speed and terrifying for security: one leaked token or one bad template can expose everything in seconds.',
      detail: `<strong>CI/CD</strong>: <strong>continuous integration</strong> builds and tests every change, <strong>continuous delivery or deployment</strong> pushes it to production. The pipeline holds powerful credentials, which makes it a prime target.

<strong>Secrets management</strong>
• Secrets are API keys, passwords, tokens, certificates. <strong>Never in source code, never in logs, never in images.</strong>
• Use a vault (HashiCorp Vault, AWS Secrets Manager, Azure Key Vault) and short-lived credentials (OIDC federation instead of static keys).
• Scan for leaked secrets (gitleaks, trufflehog) in commits and history. If a secret leaked, <strong>rotate it immediately</strong>, deleting the commit is not enough.

<strong>Pipeline attack surface</strong>
• Malicious pull requests running untrusted code with secrets, compromised third-party actions or plugins, poisoned dependencies (typosquatting, dependency confusion), unprotected main branch.
• <strong>Defenses</strong>: least-privilege pipeline credentials, protected branches and required reviews, pin dependencies and actions by hash, separate build and deploy permissions, sign artifacts, audit logs.

<strong>Infrastructure as Code (IaC)</strong>: Terraform, CloudFormation, Ansible and Kubernetes manifests define servers, networks and permissions as text. Benefits: repeatable and reviewable. Risks: a single wrong line can open a storage bucket to the world or create an over-permissive role.
• Scan IaC before deploy (Checkov, tfsec, KICS) for public buckets, open security groups, missing encryption.
• Review changes like code and keep state files (they can hold secrets) encrypted and access controlled.
• Watch for <strong>configuration drift</strong> (manual changes that differ from code).

<strong>DevSecOps</strong> means putting security checks into the pipeline: SAST (static code analysis), SCA (dependency scanning), secrets scanning, container and IaC scanning, DAST (dynamic testing of a running app). Fail the build on serious findings, and keep the noise low so developers trust it.

<strong>Practice</strong>: make a throwaway repo, commit a fake key, and watch a secrets scanner catch it. Then rotate it.`,
      memory: 'The pipeline holds the keys to the kingdom. Keep secrets in a vault, give the pipeline the least power, scan code, dependencies, containers and IaC, and rotate anything that leaks.',
      examTip: 'Know that secrets belong in a vault not in code, that a leaked secret must be rotated, that IaC should be scanned before deployment, and the difference between SAST, SCA and DAST.',
      facts: ['Never store secrets in source code', 'Rotate any leaked secret immediately', 'Use short-lived credentials and OIDC where possible', 'IaC includes Terraform, CloudFormation and Ansible', 'Scan IaC for public buckets and open ports', 'SAST scans code, SCA scans dependencies, DAST tests a running app', 'Pin dependencies and protect branches'],
      tryTip: 'Install gitleaks, commit a file containing a fake AWS-style key to a scratch repo, and run the scanner.'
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
      blurb: 'Okay, so a pentest is a fire drill run by a friendly arsonist who is carrying a signed permission slip. Plot twist: the only thing they leave behind is a report that makes the building safer. No permission slip, no party.',
      detail: `Okay, so here is the tea. A <strong>penetration test</strong> is an authorized, scoped attempt to find and demonstrate security weaknesses, so the owner can fix them. Key words: authorized and scoped. Without those, it is just a crime with extra steps.

First, let's untangle the cast, because everybody confuses them. <strong>Not the same as</strong>:
• <strong>Vulnerability assessment</strong>: automated scan and list, no exploitation. Broad. The nosy neighbor who counts your unlocked windows and walks away.
• <strong>Pentest</strong>: humans chain weaknesses together to show real impact. Deep. This person actually climbs through the window and tells you what they saw on the fridge.
• <strong>Red team</strong>: goal-based, stealthy simulation of a real adversary, tests detection and response too. Long and realistic. Drama for weeks.
• <strong>Purple team</strong>: red and blue collaborate and learn live. The rivals finally sit at the same lunch table.
• <strong>Bug bounty</strong>: crowd testing under public rules. Basically open auditions.

Next, how much does the tester know? That is the <strong>knowledge level</strong>:
• <strong>Black box</strong> (unknown): tester knows nothing. Realistic outsider view.
• <strong>Gray box</strong>: partial info (a normal user account). Efficient.
• <strong>White box</strong>: full info, source code, architecture. Deepest coverage. Nothing hidden, everything on the table.

Now the juicy timeline. <strong>Typical phases</strong> (PTES / NIST SP 800-115 style):
1. <strong>Pre-engagement</strong>: scope, rules of engagement, contacts, legal contracts, authorization, testing windows, emergency stop. The boring part that keeps you out of jail.
2. <strong>Reconnaissance</strong> (information gathering). Stalking, but legal and with paperwork.
3. <strong>Scanning and enumeration</strong>. Checking which doors exist.
4. <strong>Vulnerability analysis</strong>. Which doors are weak?
5. <strong>Exploitation</strong> (carefully, to prove impact).
6. <strong>Post-exploitation</strong> (how far could they get?).
7. <strong>Reporting</strong>, debrief, retest. The part that actually matters.

<strong>Test targets</strong>: external network, internal network, web apps, APIs, mobile, wireless, cloud, social engineering, physical, IoT/embedded. Anything with a door.

<strong>Key rules</strong> (break these and you become the story)
• Stay in scope. Stop and tell the client if you find something critical or out of scope.
• Avoid damaging production (no destructive tests unless agreed).
• Protect any data you touch. Do not keep real customer data.
• Keep detailed notes with timestamps.

<strong>Defender perspective</strong>: pentest results are most valuable when remediation is prioritized and retested. Use it to validate monitoring too. The real question: did the SOC (security operations center, the people watching the alarms) notice?

<strong>Certifications</strong> (for the career path): CompTIA PenTest+, eJPT, PNPT, OSCP, GPEN, CEH. Choose by hands-on weight and budget.

Reminder: everything in this section is for understanding and defense. Practice only in your own lab or on platforms made for it.`,
      memory: 'A scan finds the doors. A pentest tries the handles and shows what is behind them. A red team plays burglar for weeks and waits to see if anyone notices. Same building, three levels of drama.',
      examTip: 'Okay, so the exam loves this: authorization and scope come before ANYTHING technical. The first deliverable of a pentest is a signed agreement, not a scan. Paperwork first, hacking second.',
      facts: ["Black, gray, white box", "Pre-engagement: scope and RoE", "Pentest vs vuln scan vs red team", "PTES phases", "Report and retest", "Authorization first"]
    },
    {
      id: 'recon-osint', title: 'Reconnaissance and OSINT', tags: ['off'],
      chain: ["Learn about the target first", "Passive: no touching", "Active: probing", "Public data leaks a lot", "Defenders shrink the footprint"],
      blurb: 'Okay, so before an attacker touches a single system, they read about you. Plot twist: your public footprint is probably way bigger than you think, and you wrote half of it yourself.',
      detail: `Okay, so <strong>reconnaissance</strong> (recon) just means gathering information about a target. It is the stalking phase, and it comes in two flavors.
• <strong>Passive</strong>: use public sources only, never contacting the target systems. Hard to detect. Reading someone's diary through the window from the street.
• <strong>Active</strong>: interact with the target (probing, scanning). Can be logged. Needs authorization. Now you are knocking on the door, and the doorbell camera sees you.

<strong>OSINT</strong> (open-source intelligence) is the stuff that is freely available. And the tea is, there is a LOT of it.
• <strong>Company</strong>: website, press releases, job postings (they reveal technology stacks, lol), LinkedIn (org charts, names), conference talks, GitHub repos (leaked keys!), documents' metadata.
• <strong>Domain info</strong>: WHOIS (registration data), DNS records, subdomains, <strong>certificate transparency logs</strong> (public lists of every certificate issued, which accidentally reveal hostnames), historical data (Wayback Machine).
• <strong>Search engines</strong>: advanced operators ("Google dorking") can find exposed files and panels.
• <strong>Internet-wide search</strong>: Shodan and Censys index exposed devices and services (cameras, databases, industrial controllers). Google, but for things people forgot to hide.
• <strong>Breach data</strong>: leaked credentials that employees reused.
• <strong>Social media</strong>: oversharing (badges, office layouts, vacations, tech used). Someone always posts the badge photo.

<strong>What attackers do with it</strong>: choose targets, craft believable phishing (names, roles, vendors), guess username formats, find forgotten servers and apps, and plan the next steps.

<strong>Defender view: reduce and watch your footprint</strong>
• Inventory your external assets (attack surface management). Find shadow IT and forgotten test servers. Every company has that one server nobody remembers.
• Remove sensitive details from public documents (strip metadata).
• Do not put secrets in repos. Scan with secret-scanning tools. Rotate anything that leaked.
• Limit what job posts and social media reveal. Train staff about oversharing.
• Use WHOIS privacy where appropriate.
• Monitor for typosquatted domains and leaked credentials.
• Lock down DNS zone transfers, and review certificates for unknown hosts.
• Use honeytokens (fake credentials/documents) to detect snooping. Basically a fake diary left out to catch the nosy ones.

<strong>Ethics</strong>: OSINT on private individuals can cross privacy and legal lines (stalking, harassment). Stick to organizations you are authorized to assess, and be careful with personal data.

<strong>Exercise (safe)</strong>: investigate your OWN domain or organization (with permission). List what an outsider could learn in 30 minutes. Fair warning, it will be humbling.`,
      memory: 'Passive recon is reading the target\'s public diary from across the street. Active recon is knocking on their door to see who answers, and yes, the neighbors are watching.',
      examTip: 'Passive means no packets sent to the target. If a technique contacts the target\'s systems, it is active, even if it feels harmless. Feeling innocent does not make it passive.',
      facts: ["Passive vs active recon", "OSINT: public data", "Certificate transparency lists hostnames", "Shodan indexes exposed devices", "Job posts reveal tech", "Scan repos for secrets"]
    },
    {
      id: 'scanning-enumeration', title: 'Scanning and Enumeration (Concepts)', tags: ['off', 'net'],
      chain: ["Which hosts are alive?", "Which ports are open?", "Which services and versions?", "Which known weaknesses?", "Defenders see it all in logs"],
      blurb: 'Okay, so scanning is knocking on every door of a building to see which ones answer. It is loud, it is logged, and doing it without permission is a very bad idea.',
      detail: `Okay, so what is the <strong>goal</strong>? Map what is reachable: live hosts, open ports, running services and versions, operating systems, and exposed features. Think of it as a census of a very nosy neighborhood.

<strong>Layers of the process (conceptual)</strong>
1. <strong>Host discovery</strong>: which addresses respond (ICMP, ARP on the local network, TCP probes). Who is even home?
2. <strong>Port scanning</strong>: which TCP/UDP ports accept connections. A port is a numbered door on a machine. <strong>Open</strong> (a service answers), <strong>closed</strong> (host answers but nothing listens), <strong>filtered</strong> (a firewall silently drops, no answer).
3. <strong>Service and version detection</strong>: read banners and responses to identify software (Apache 2.4.x, OpenSSH x.y). Programs love introducing themselves, it is a little embarrassing.
4. <strong>Enumeration</strong>: pull more detail from a service: shares, users, DNS records, directories, API endpoints, SNMP data. Now you are asking the people at the door about their roommates.
5. <strong>Vulnerability scanning</strong>: compare versions and configs against known flaws (CVE databases, the public catalog of known bugs).

<strong>Well-known tools (to recognize, use only on your own lab)</strong>: <strong>Nmap</strong> (the standard network mapper, the celebrity of this field), masscan (very fast), Nessus/OpenVAS (vulnerability scanners), Nikto (web server checks), Wireshark (packet analysis).

<strong>Scan types (concepts)</strong>
• <strong>TCP connect</strong>: completes the full handshake (reliable, noisy, logged). Full polite conversation, name tag and all.
• <strong>SYN ("half-open")</strong> scan: sends SYN, reads the reply, never completes. Faster, less logged by applications. Ringing the bell and running away.
• <strong>UDP scans</strong>: slow, unreliable (no reply can mean open or filtered). Shouting into the dark.
• Timing options trade speed for stealth.

<strong>What defenders see and do</strong>
• Port scans show as many connection attempts to many ports from one source in a short time. <strong>IDS/IPS and firewalls</strong> flag and block them. Logs and NetFlow reveal them. Nobody walks down the whole hallway rattling every handle without someone noticing.
• <strong>Reduce exposure</strong>: close unused ports, restrict management services (SSH, RDP, databases) to VPN or allow-lists, hide version banners (limited value), keep software patched.
• <strong>Rate limit and alert</strong> on scan patterns. <strong>Tarpits and honeypots</strong> waste scanner time and give early warning. Fake doors that gossip back to you.
• <strong>Scan yourself first</strong>: authorized, regular external and internal scans find what attackers will find.

<strong>Legal note</strong>: scanning systems you do not own or have permission for can break computer-misuse laws and acceptable-use agreements. Use your home lab, virtual networks and intentionally vulnerable practice machines.

<strong>Link to Network+</strong>: ports and protocols, TCP handshakes and the OSI layers explain what scans actually do. Same drama, different cast.

<strong>Safe practice</strong>: set up two VMs on a host-only network (an attacker VM and a deliberately vulnerable target like Metasploitable) and observe the scan from both sides: the scanner output and the target's logs.`,
      memory: 'Open = someone answers. Closed = the door exists but nobody is home. Filtered = a guard silently blocks the door and says nothing. Defender lesson: every knock leaves a footprint in the logs.',
      examTip: 'A "filtered" port means a firewall is dropping packets, so the scanner cannot tell what is behind it. A "closed" port actively replies "nobody here". Silence versus a rude answer, that is the whole difference.',
      facts: ["Open, closed, filtered", "SYN scan is half-open", "Nmap maps networks", "Scans show up in IDS logs", "Close unused ports", "Scan only what you own"]
    },
    {
      id: 'owasp-top10', title: 'OWASP Top 10 (Web Application Risks)', tags: ['off', 'sec'],
      chain: ["Web apps are everywhere", "OWASP ranks the biggest risks", "Broken access control leads", "Injection and misconfig follow", "Learn each with its fix"],
      blurb: 'Okay, so this is the most useful list in application security. Learn these ten and you basically understand most real web breaches. It is the greatest hits album of "oops".',
      detail: `Okay, so <strong>OWASP</strong> is a nonprofit that publishes free security guidance, and the <strong>OWASP Top 10 (2021 edition)</strong> is their ranked list of common serious web application risks. Here is the lineup, with the fix for each one, because gossip without a solution is just whining.

1. <strong>A01 Broken Access Control</strong>: users can do or see what they should not (changing an ID in a URL to see another person's data). The new number one, and it is basically nosy-user syndrome. Fix: enforce authorization on the server for every request, deny by default.
2. <strong>A02 Cryptographic Failures</strong>: weak or missing encryption, leaked sensitive data. Secrets spilled in public. Fix: TLS everywhere, strong algorithms, proper key management, no sensitive data stored unnecessarily.
3. <strong>A03 Injection</strong> (SQL, OS command, XSS is included here): untrusted input interpreted as code. The app listens to a stranger's orders. Fix: parameterized queries, input validation, output encoding.
4. <strong>A04 Insecure Design</strong>: flaws in the design itself. The blueprint was wrong, so no amount of nice bricks helps. Fix: threat modeling, secure design patterns.
5. <strong>A05 Security Misconfiguration</strong>: defaults, open cloud storage, verbose errors. Somebody left the factory settings on. Fix: hardened baselines, automated config checks.
6. <strong>A06 Vulnerable and Outdated Components</strong>: old libraries. The app is built from expired groceries. Fix: inventory, SCA tools (software composition analysis, which list what you depend on), patching.
7. <strong>A07 Identification and Authentication Failures</strong>: weak passwords, no MFA, bad session handling. Fix: MFA, secure sessions, rate limits.
8. <strong>A08 Software and Data Integrity Failures</strong>: unsigned updates, insecure CI/CD, untrusted deserialization. Trusting a package because it looked official. Fix: signing, verified pipelines.
9. <strong>A09 Security Logging and Monitoring Failures</strong>: attacks go unnoticed. The burglar stayed for dinner and nobody saw. Fix: log security events, alert, practice response.
10. <strong>A10 Server-Side Request Forgery (SSRF)</strong>: the server is tricked into fetching attacker-chosen URLs (e.g. internal cloud metadata). Your own server becomes the attacker's errand runner. Fix: allow-lists, network egress controls.

Also useful: <strong>OWASP ASVS</strong> (verification standard), <strong>OWASP Cheat Sheet Series</strong>, <strong>OWASP API Security Top 10</strong>, and the <strong>OWASP Top 10 for LLM Applications</strong> (see AI Engineering).

<strong>Mindset</strong>: never trust client input. Validate on the server. Apply least privilege to database and service accounts. Log and monitor.

<strong>Practice (legal)</strong>: PortSwigger Web Security Academy (free labs), OWASP Juice Shop, DVWA, WebGoat. These are deliberately vulnerable apps for learning. They are designed to be bullied, so go ahead.

Lists are updated over time. Check the current edition at owasp.org.`,
      memory: 'Top three to remember: access control (who can see what), crypto (secrets), injection (input becomes code). Nosy users, spilled secrets, gullible apps.',
      examTip: 'Broken Access Control moved to #1 in 2021. The classic example: change /account/123 to /account/124 and see someone else\'s data. Embarrassingly easy, embarrassingly common.',
      facts: ["A01 Broken Access Control", "A03 Injection", "A05 Misconfiguration", "A06 Outdated components", "A10 SSRF", "Practice on Juice Shop and DVWA"]
    },
    {
      id: 'injection-defense', title: 'Injection (SQLi) and How to Stop It', tags: ['off', 'sec'],
      chain: ["App builds a command from input", "Input includes command syntax", "Data becomes code", "Parameterized queries separate them", "Least privilege limits damage"],
      blurb: 'Okay, so the oldest trick in the book still works because developers keep gluing strings together. Plot twist: the cure has been known for 20 years. People just keep skipping it.',
      detail: `<strong>The root cause</strong>, and it is so simple it hurts: the program mixes <strong>code</strong> and <strong>data</strong> in one string. If an attacker can put code-like characters in the data, the interpreter treats them as instructions. Imagine a waiter who reads out your order, and you say "a burger, and also give me the cash register." And he does it.

<strong>Concept (vulnerable pattern)</strong>, in pseudocode:
<code>query = "SELECT * FROM users WHERE name = '" + userInput + "'"</code>
If userInput contains a quote and extra SQL, it changes the meaning of the query. A classic classroom demonstration uses input that makes a condition always true, bypassing a login check. We explain the principle, not a recipe against real systems.

<strong>Impact</strong>: reading or changing data, bypassing authentication, in worst cases running commands on the server. Historically behind many large breaches. Yes, the famous ones.

<strong>The fix (parameterized queries / prepared statements)</strong>:
<code>query = "SELECT * FROM users WHERE name = ?"; run(query, [userInput])</code>
The database receives the query structure and the data separately, so input can never become code. The sentence and the name go in different envelopes. No mixing, no drama.

<strong>Defense in depth for injection</strong> (many layers, because one lock is not a security plan)
1. <strong>Parameterized queries / ORM</strong> (a library that builds queries for you) with bound parameters (primary defense).
2. <strong>Input validation</strong> with allow-lists (type, length, format). Helpful, not sufficient alone.
3. <strong>Least-privilege database accounts</strong> (the web app should not be able to drop tables or read other schemas). Even if gossip gets in, it can only reach the kitchen.
4. <strong>Stored procedures</strong> (when parameterized).
5. <strong>WAF</strong> (web application firewall) as a safety net.
6. <strong>Error handling</strong>: do not show database errors to users. Do not overshare.
7. <strong>Escaping</strong> only as a last resort.
8. <strong>Code review and SAST/DAST</strong> (tools that check source code or the running app) to find it early.

<strong>Related injections</strong>: OS command injection (use safe APIs, avoid shells), LDAP, NoSQL, template injection, header injection, XPath. Same principle: never build interpreter commands from raw input.

<strong>Detection</strong>: weird characters in logs (quotes, comment markers, UNION), database error spikes, unusual queries from the app account, WAF alerts.

<strong>Test legally</strong>: DVWA, Juice Shop, WebGoat, PortSwigger labs.

<strong>Mental model</strong>: treat all input like a letter from a stranger. You can read it as text, but you never follow its instructions as if they were yours.`,
      memory: 'Do not glue strings. Use placeholders (?). The database then knows which part is the sentence and which part is just a name, and nobody gets to sneak orders into the sentence.',
      examTip: 'Parameterized queries are THE answer for SQL injection. Input validation is good, but it is the backup singer, not the lead. If the question says "primary control", pick prepared statements.',
      facts: ["Code and data mixed in one string", "Prepared statements fix it", "Least-privilege DB accounts", "Do not show DB errors", "Same idea for command injection", "WAF is a safety net, not the fix"]
    },
    {
      id: 'xss-csrf-defense', title: 'XSS, CSRF and Browser Defenses', tags: ['off', 'sec'],
      chain: ["XSS runs attacker script in your browser", "Output encoding stops it", "CSP limits what scripts may run", "CSRF abuses your logged-in session", "Tokens and SameSite stop it"],
      blurb: 'Okay, so two attacks that go after the browser, not the server. They sound like twins but they are totally different people. Good news: both have clear, effective defenses.',
      detail: `Okay, so here are the two drama queens of the browser world. Do not mix them up.

<strong>Cross-Site Scripting (XSS)</strong>: an app includes untrusted input in a page without proper handling, so the browser runs attacker-supplied script in the site's context. The site becomes the attacker's megaphone, and your browser trusts it because it came from "the site".
• <strong>Stored</strong>: saved on the server (comments, profiles) and served to others. The nasty note pinned to the public board.
• <strong>Reflected</strong>: echoed from a request (search box) via a crafted link. Needs you to click.
• <strong>DOM-based</strong>: client-side code writes unsafe data to the page.
• <strong>Impact</strong>: steal session data, perform actions as the user, rewrite the page, phishing inside a trusted site.

<strong>XSS defenses</strong>
1. <strong>Context-aware output encoding</strong> (HTML, attribute, JavaScript, URL contexts). Turns dangerous characters into harmless text. Modern frameworks (React, Angular, Vue) do much of this by default. Avoid features that bypass it (raw HTML insertion).
2. <strong>Sanitize</strong> rich text with a well-maintained library (an allow-list).
3. <strong>Content Security Policy (CSP)</strong>: tells the browser which sources of scripts are allowed, blocking inline and unknown scripts. A guest list for scripts.
4. <strong>HttpOnly cookies</strong>: scripts cannot read session cookies. <strong>Secure</strong> flag: HTTPS only.
5. Input validation, and avoid <code>innerHTML</code>/<code>eval</code> style APIs.

<strong>Cross-Site Request Forgery (CSRF)</strong>: here is the plot twist, no script runs on the site at all. The browser automatically sends cookies, so a malicious page can make your logged-in browser submit a request (change email, transfer money) to a site you are logged in to. Your browser is the helpful friend who does what it is told, with your ID card.

<strong>CSRF defenses</strong>
1. <strong>Anti-CSRF tokens</strong> (unpredictable value tied to the session, checked on state-changing requests). A secret handshake the attacker's page cannot know.
2. <strong>SameSite cookies</strong> (Lax or Strict) limit cross-site sending. Modern browsers default to Lax.
3. Require re-authentication for sensitive actions.
4. Check <code>Origin</code>/<code>Referer</code> headers. Use custom headers for APIs.

<strong>Other browser-side protections</strong>
• <strong>HSTS</strong> (always HTTPS), <strong>CORS</strong> (the rules for which sites may talk to which, configure carefully, avoid wildcards with credentials), <strong>X-Content-Type-Options</strong>, frame protections (<code>frame-ancestors</code> against clickjacking, where a page hides your click under a decoy), <strong>Subresource Integrity</strong> for third-party scripts.

<strong>Detection</strong>: CSP violation reports, WAF alerts, strange script tags in stored content.

<strong>Test legally</strong>: PortSwigger Academy labs and Juice Shop have XSS and CSRF exercises.

<strong>Mental model</strong>: XSS means the attacker runs code in YOUR page. CSRF means the attacker uses YOUR browser to send requests, without running code in the site.`,
      memory: 'XSS = the site gets tricked into serving the attacker\'s script. CSRF = the browser gets tricked into sending the attacker\'s request. Encode output, add tokens, and nobody gets fooled.',
      examTip: 'HttpOnly stops scripts from reading a cookie (limits XSS damage). SameSite and CSRF tokens stop cross-site requests. Different problems, different flags. Do not let the exam swap them on you.',
      facts: ["Stored, reflected, DOM XSS", "Output encoding is the main fix", "CSP restricts scripts", "HttpOnly and Secure cookies", "CSRF tokens and SameSite", "HSTS forces HTTPS"]
    },
    {
      id: 'auth-attacks-defense', title: 'Authentication Attacks and Defenses', tags: ['off', 'sec'],
      chain: ["Guess, steal or reuse credentials", "Brute force and spraying", "Credential stuffing", "Session and token theft", "MFA, rate limits and monitoring"],
      blurb: 'Okay, so why bother with a clever exploit when the password is "Summer2024!"? Plot twist: most breaches start with a stolen or guessed login, not a movie-style hack.',
      detail: `Okay, so the tea: attackers are lazy in the best way. The cheapest way in is usually a login. Here is the whole rogues' gallery.

<strong>Attack patterns (concepts)</strong>
• <strong>Brute force</strong>: try many passwords against one account. Slow if lockouts or slow hashes exist.
• <strong>Dictionary</strong>: common words and patterns first (Password1, seasons+year, names). People are so predictable it is kind of cute.
• <strong>Password spraying</strong>: one or two common passwords against MANY accounts, avoiding lockouts. Sneaky because each account only fails once.
• <strong>Credential stuffing</strong>: test username/password pairs leaked from other breaches. Works because people reuse passwords. Yes, you, with the same password on six sites.
• <strong>Offline cracking</strong>: after stealing a password-hash database (a hash is a one-way scrambled fingerprint of a password), guess billions per second on GPUs against fast hashes (MD5, unsalted SHA-1). Slow salted hashes (Argon2, bcrypt) make this expensive. A salt is random extra data mixed in so identical passwords do not look identical.
• <strong>Phishing and fake login pages</strong>, including real-time proxies that relay MFA codes.
• <strong>MFA fatigue</strong>: spamming push requests until the user taps approve. Pure annoyance warfare.
• <strong>Session/token theft</strong>: stealing cookies or tokens via malware or XSS (bypasses the password and MFA). Why break in when you can steal the wristband?
• <strong>Default credentials</strong> on devices (cameras, routers). admin/admin, the classic.
• <strong>Pass-the-hash / Kerberoasting</strong>: abusing stored hashes or tickets inside Windows domains.
• <strong>Password reset abuse</strong> and weak recovery questions. <strong>SIM swapping</strong>.

<strong>Defenses that work</strong>
1. <strong>MFA everywhere</strong>, preferably phishing-resistant (FIDO2/passkeys). Number matching for push.
2. <strong>Rate limiting, throttling and lockouts</strong> (careful: lockouts can be abused for denial of service, so prefer progressive delays and CAPTCHA).
3. <strong>Breached-password checks</strong> and ban common passwords.
4. <strong>Slow, salted hashing</strong> for storage.
5. <strong>Unique passwords + password manager</strong>.
6. <strong>Monitor</strong>: failed-login spikes, impossible travel (logging in from two continents in ten minutes), new devices, many accounts failing once (spraying).
7. <strong>Short-lived, protected session tokens</strong>, device-bound tokens, re-auth for sensitive actions.
8. <strong>Remove default credentials</strong>, disable legacy protocols (NTLM, basic auth).
9. <strong>Conditional access</strong> (device health, location, risk score).
10. <strong>Secure recovery flows</strong>.

<strong>Metrics</strong>: percent of accounts with MFA, number of leaked credentials found, mean time to reset after a breach notice.

<strong>Math tie-in</strong>: entropy and guess rates from the Math course explain why 12+ random characters or passphrases hold up and 8-character human choices do not.

<strong>Test legally</strong>: only your own systems or authorized lab environments. Never run credential attacks against accounts you do not own.`,
      memory: 'Brute force = one door, many keys. Spraying = one key, many doors. Stuffing = a ring of stolen keys tried on many doors. Different burglars, same hallway.',
      examTip: 'MFA stops most credential attacks, but not all: real-time phishing proxies and stolen session tokens can still get through. FIDO2 and short sessions close more gaps. "MFA fixes everything" is the trap answer.',
      facts: ["Spraying: one password, many accounts", "Stuffing uses leaked pairs", "Slow hashes resist cracking", "MFA fatigue exploits push prompts", "FIDO2 resists phishing", "Monitor failed-login patterns"]
    },
    {
      id: 'exploitation-memory', title: 'Exploitation Concepts and Memory Safety', tags: ['off', 'sec'],
      chain: ["Vulnerability: a flaw", "Exploit: code that abuses it", "Payload: what runs afterward", "Memory bugs let data become code", "Mitigations raise the cost"],
      blurb: 'Okay, so what is an exploit, really? And why are memory bugs such drama? Here is the story, plus the defensive layers that make attackers\' lives harder.',
      detail: `<strong>Vocabulary</strong> first, because these words get thrown around like confetti
• <strong>Vulnerability</strong>: the flaw. The unlocked window. <strong>Exploit</strong>: the technique or code that takes advantage. The person climbing through. <strong>Payload</strong>: what the attacker wants to happen afterwards. What they do once inside. <strong>Shellcode</strong>: small code that gives control.
• <strong>Attack surface</strong>: everything reachable by an attacker.
• <strong>Remote vs local</strong> exploits, <strong>RCE</strong> (remote code execution, the scariest class, because the attacker does not even need to be nearby), <strong>privilege escalation</strong>.

<strong>Why memory-safety bugs matter</strong>
Okay, so programs in C and C++ manage memory by hand. No safety net. Mistakes include:
• <strong>Buffer overflow</strong>: writing more data than a buffer holds, overwriting nearby memory (like a return address that decides where the program runs next).
• <strong>Use-after-free</strong>: using memory after it was released. Texting your ex's old number, except it now belongs to a stranger.
• <strong>Integer overflow</strong>, <strong>format string bugs</strong>, <strong>out-of-bounds reads</strong> (Heartbleed, 2014, leaked memory from servers because of a missing bounds check).
The tea: studies by large vendors report that around 70% of serious vulnerabilities in their C/C++ codebases are memory safety issues. Seventy percent!

<strong>Defensive mitigations</strong>
• <strong>Memory-safe languages</strong> (Rust, Go, Java, C#, Python): remove whole bug classes. The strongest long-term fix.
• <strong>Stack canaries</strong>: a secret value checked before a function returns. Named after the canary in the coal mine. If it is dead, run.
• <strong>DEP / NX</strong>: memory marked non-executable, so injected data cannot just run.
• <strong>ASLR</strong>: randomizes memory layout so addresses are not predictable. Someone rearranges the furniture every night.
• <strong>CFI</strong> (control-flow integrity), <strong>sandboxing</strong>, <strong>compiler hardening flags</strong>, <strong>fuzzing</strong> (feeding random inputs to find crashes), <strong>static analysis</strong>, <strong>bounds-checked libraries</strong>.
• <strong>Patching</strong>, <strong>EDR exploit protection</strong>, <strong>least privilege</strong> (so a hijacked process can do little).

<strong>Exploit lifecycle in the real world</strong>: bug found, vendor told, patch released, exploit published, mass scanning begins within hours or days. Speed of patching matters. The gossip travels fast.

<strong>Defender's view</strong>
• Track exploited vulnerabilities (CISA KEV list, the "known exploited" hall of shame), prioritize patching them.
• Use <strong>virtual patching</strong> (WAF/IPS rules) when patches are not yet possible.
• Monitor for crashes, odd child processes (a web server spawning a shell), and outbound connections from servers.

<strong>Careers</strong>: exploit development and vulnerability research are specialized, rewarding paths, built on solid C, assembly and operating-system knowledge. Start with CTF challenges and safe training platforms.

<strong>Ethics</strong>: write and test exploits only for software you own or in authorized research and CTFs. Coordinate disclosure.`,
      memory: 'A buffer overflow is pouring a liter into a half-liter cup: the extra spills onto whatever is next to it, and if that was the instruction sheet, the program obeys the spill like a good little robot.',
      examTip: 'Mitigations do not remove the bug, they raise the cost of exploiting it. The real fix is the patch (or a memory-safe language). Bandages are not surgery.',
      facts: ["Exploit abuses a vulnerability", "Buffer overflow, use-after-free", "ASLR randomizes addresses", "DEP/NX blocks executing data", "Stack canaries detect smashing", "Memory-safe languages remove bug classes"]
    },
    {
      id: 'post-exploitation-defense', title: 'After the Foothold: Privilege Escalation, Lateral Movement and ATT&CK', tags: ['off', 'sec'],
      chain: ["Attacker gets a foothold", "Escalates privileges", "Moves sideways", "Persists and steals", "Defenders detect and contain"],
      blurb: 'Okay, so getting in is only the first scene. Plot twist: what really matters to defenders is what happens next, because that is where you can catch the intruder.',
      detail: `Okay, so the attacker got a foothold. Now what? Real attackers pursue goals. <strong>MITRE ATT&CK</strong> is the shared catalog of these behaviors, basically a field guide to attacker habits that everybody agrees on. Its main tactics (columns), in rough order:
1. <strong>Reconnaissance</strong>, 2. <strong>Resource development</strong>, 3. <strong>Initial access</strong> (phishing, exposed service, stolen credentials), 4. <strong>Execution</strong>, 5. <strong>Persistence</strong> (survive reboots), 6. <strong>Privilege escalation</strong>, 7. <strong>Defense evasion</strong>, 8. <strong>Credential access</strong>, 9. <strong>Discovery</strong>, 10. <strong>Lateral movement</strong>, 11. <strong>Collection</strong>, 12. <strong>Command and control</strong>, 13. <strong>Exfiltration</strong>, 14. <strong>Impact</strong> (ransomware, wiping).

<strong>Concepts and how defenders counter them</strong> (every villain move comes with a plot hole)
• <strong>Privilege escalation</strong>: from a normal user to admin/root via misconfigurations, weak permissions, unpatched flaws, stored credentials. Intern to CEO overnight. <strong>Counter</strong>: least privilege, patching, remove local admin, harden services, privileged access management.
• <strong>Lateral movement</strong>: hopping from machine to machine using stolen credentials/tokens and legitimate protocols (RDP, SMB, WinRM, SSH). Moving through the office like they belong there. <strong>Counter</strong>: network segmentation, unique local admin passwords (LAPS), disable unneeded protocols, MFA for admin access, tiered admin model.
• <strong>Persistence</strong>: scheduled tasks, startup entries, new accounts, backdoors. The guest who hides a spare key. <strong>Counter</strong>: baseline and monitor autoruns, account creation alerts, EDR (endpoint detection and response, the security camera on each computer).
• <strong>Credential theft</strong>: dumping memory/hashes, keylogging. <strong>Counter</strong>: credential guard, EDR, MFA, short-lived tokens.
• <strong>Defense evasion</strong>: disabling tools, clearing logs, living off the land (using built-in admin tools, so nothing looks foreign). <strong>Counter</strong>: tamper protection, remote log shipping, behavior-based detection.
• <strong>Exfiltration</strong>: sending data out over web, DNS, cloud storage. <strong>Counter</strong>: egress filtering, DLP (data loss prevention), monitoring volume and destinations.
• <strong>Impact</strong>: encryption and deletion. <strong>Counter</strong>: immutable backups, segmentation, rapid response.

<strong>Detection mindset</strong>
• Attackers must perform many steps. Each leaves a chance to detect. Cover early (phishing), middle (lateral movement) and late (exfiltration).
• Use ATT&CK to map which techniques your logging and tools cover (gaps analysis) and test with <strong>purple team</strong> exercises.
• <strong>Dwell time</strong>: days between compromise and detection. Reduce it. The longer they stay, the more they learn about your secrets.

<strong>The Cyber Kill Chain</strong> (Lockheed Martin) is an older, linear model: reconnaissance, weaponization, delivery, exploitation, installation, C2 (command and control), actions on objectives. The <strong>Diamond Model</strong> links adversary, capability, infrastructure, victim.

Use this section to ask of every system: "If one machine is compromised, how far could the attacker go, and would we notice?"`,
      memory: 'Foothold, climb, spread, settle in, steal, leave. Six scenes, and every single one is a chance for the defender to catch the intruder red-handed.',
      examTip: 'ATT&CK is a knowledge base of behaviors, not a to-do list. Use it to map detections and gaps, and to speak a common language with other teams. Nobody checks boxes on it like a shopping list.',
      facts: ["MITRE ATT&CK tactics", "Privilege escalation, lateral movement", "Least privilege and segmentation help", "Living off the land", "Dwell time = time undetected", "Kill chain vs ATT&CK"]
    },
    {
      id: 'social-engineering-tests', title: 'Red Teaming, Physical Tests and Responsible Phishing Simulations', tags: ['off'],
      chain: ["Test people and process too", "Phishing simulations", "Physical access tests", "Ethics and consent", "Teach, never shame"],
      blurb: 'Okay, so technology is only half of security. Authorized tests of people and buildings reveal gaps no scanner will ever find, as long as they are done with respect.',
      detail: `<strong>Why test people and process</strong>: attackers use whichever path is cheapest, and the cheapest path is often a nice person holding a door. Training and policies have to be proven in real conditions, not just in slide decks.

<strong>Phishing simulations</strong> (authorized, internal)
• Send realistic but safe fake phishing to staff, track clicks and reports.
• <strong>Good practice</strong>: leadership approval, HR/legal alignment, no real credential collection, immediate teachable moment, anonymized or non-punitive reporting, vary difficulty, reward reporting.
• <strong>Bad practice</strong>: shaming individuals, cruel lures (fake bonuses, layoffs, health scares), tricking people into giving real passwords, repeated punishment. That is not security, that is bullying with a dashboard.
• Metrics that matter: <strong>report rate</strong> (people who flag it) and time-to-report, not just click rate.

<strong>Physical security tests</strong> (with a signed authorization and a contact who can vouch for you)
• Check tailgating (walking in right behind someone), badge cloning risk, unlocked server rooms, unattended devices, reception processes, clean desk, bins, visitor handling.
• Always carry the authorization letter and an emergency contact. Mistakes here can lead to police being called. The "get out of jail" letter is real.

<strong>Voice and in-person pretexting tests</strong> (pretexting means playing a believable character): also need explicit approval and rules, and should avoid targeting vulnerable individuals.

<strong>Red team engagements</strong>: long, objective-based exercises that emulate a particular adversary using ATT&CK techniques, with a small "white cell" that knows about it. The few insiders who know the show is staged. Tests prevention, detection AND response.

<strong>Purple team</strong>: collaborative. Red runs a technique, blue checks whether it was seen, they tune together.

<strong>Rules of engagement for people-based tests</strong>
• Scope what is off-limits (personal accounts, family, medical or crisis situations).
• Protect any data collected and delete it afterwards.
• Never exploit real emotions or crises.
• Consider employment law and works councils where relevant.
• Plan a safe abort.

<strong>Outcomes to aim for</strong>: better training, clearer reporting, stronger verification procedures (callbacks for payments), fixed doors and badge policies.

<strong>Culture</strong>: the aim is a workplace where "I think I clicked something" is met with thanks. Fast reporting saves companies far more than perfect click rates.

<strong>Defender view</strong>: when attackers use social engineering, the best defenses are process controls (two-person approval for payments, verified callbacks) that do not depend on anyone being perfect. Humans slip. Good processes plan for it.`,
      memory: 'Test the system, not the person. If someone feels humiliated, the exercise failed, whatever the click rate says.',
      examTip: 'The best metric is report rate. A culture where people report quickly turns every employee into a sensor. Click rate alone is the vanity metric.',
      facts: ["Authorized and approved tests only", "Report rate beats click rate", "Never shame individuals", "Carry authorization for physical tests", "Purple teams collaborate", "Process controls beat vigilance"]
    },
    {
      id: 'reporting-remediation', title: 'Reporting, Severity and Remediation', tags: ['off', 'sec'],
      chain: ["Findings need evidence", "Rate severity", "Explain business impact", "Give clear fixes", "Retest"],
      blurb: 'Okay, so here is the plot twist nobody tells beginners: the report is the product. A brilliant test with a confusing report changes absolutely nothing.',
      detail: `Okay, so you did the cool hacking part. Now comes the part that actually pays the bills: writing it down so someone fixes it.

<strong>Report structure</strong>
1. <strong>Executive summary</strong>: 1 page, non-technical, overall risk, top issues, business impact, key recommendations. The boss reads this and only this.
2. <strong>Scope and methodology</strong>: what was tested, when, how, limitations.
3. <strong>Findings</strong> (one entry each): title, severity, affected assets, description, evidence (screenshots, logs), impact, reproduction steps (enough for the client to verify), <strong>remediation</strong>, references (CVE, CWE, OWASP).
4. <strong>Appendices</strong>: tool output, raw data, methodology details.

<strong>Rating severity</strong>
• <strong>CVSS</strong> (a standard 0 to 10 score, base score and vector) plus context: exposure, data sensitivity, exploitability, compensating controls.
• Simple scale: <strong>Critical, High, Medium, Low, Informational</strong>.
• Combine findings: several Mediums chained can be Critical. Show the <strong>attack path</strong>. Three small gossips can add up to a scandal.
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
• <strong>Retesting</strong> confirms fixes work. Trust, but verify.
• <strong>Root cause analysis</strong>: why did this class of bug happen? Training, tooling, design?
• <strong>Metrics</strong>: time to fix, repeat findings, coverage.

<strong>Vulnerability disclosure</strong>: give vendors reasonable time, coordinate with CERTs (computer emergency response teams), publish advisories with CVE IDs after fixes.

<strong>Defender's takeaway</strong>: fix systemic causes. If the same issue shows up in every test, your process is the vulnerability.

<strong>Skills to practice</strong>: writing clearly, using diagrams, quantifying impact ("an attacker could read 2 million customer records"). Real numbers make people move.`,
      memory: 'Evidence, impact, fix. Every finding answers three questions: How do you know? Why should I care? What do I do now? Skip one and your report is just gossip without a point.',
      examTip: 'A finding without remediation advice is just a complaint. Always pair a problem with a practical next step.',
      facts: ["Executive summary first", "Evidence plus reproduction steps", "CVSS plus business context", "Prioritized remediation", "Retest after fixes", "Redact sensitive data"]
    },
    {
      id: 'labs-learning-path', title: 'Building a Safe Lab and a Learning Path', tags: ['off', 'basics'],
      chain: ["Build an isolated lab", "Use intentionally vulnerable targets", "Learn on legal platforms", "Practice CTFs", "Certify and specialize"],
      blurb: 'Okay, so the safe way to get really good: a home lab, free training platforms and a steady ladder of challenges. Plot twist: you never need a real target. Build your own playground.',
      detail: `<strong>Your own lab</strong> (your private sandbox where nothing you break matters)
• A decent laptop or desktop (16 GB RAM is comfortable), virtualization (VirtualBox, VMware, Proxmox, or Hyper-V). Virtualization means running fake computers inside your real one.
• <strong>Isolated virtual network</strong> (host-only or internal) so lab traffic cannot leak to your home or the internet. Keep the troublemakers in their own room.
• VMs: a Linux workstation (Kali or Parrot or Ubuntu with tools), <strong>intentionally vulnerable machines</strong> (Metasploitable, VulnHub images, DVWA, OWASP Juice Shop), a Windows evaluation VM, a pfSense/OPNsense firewall, a SIEM (Wazuh, Elastic, Security Onion) to see the defender's side. A SIEM collects logs and gossips about everything that happened.
• Snapshots, so you can reset after experiments. Break it, rewind, laugh.
• Safety: never connect vulnerable VMs to a real network.

<strong>Free and low-cost platforms</strong>
• <strong>TryHackMe</strong>: guided rooms and paths for beginners.
• <strong>Hack The Box</strong> (and Academy): realistic machines, harder.
• <strong>PortSwigger Web Security Academy</strong>: the best free web security training.
• <strong>OverTheWire (Bandit)</strong>: Linux command-line wargames.
• <strong>PicoCTF</strong>, <strong>CTFtime</strong> (find CTF competitions, which are capture-the-flag puzzle contests), <strong>CyberDefenders</strong> and <strong>Blue Team Labs</strong> (defense and forensics), <strong>LetsDefend</strong> (SOC practice).
• <strong>Cisco Packet Tracer</strong> and <strong>GNS3</strong> for networking labs.

<strong>Skills ladder</strong>
1. Linux, command line, networking (this course, Network+).
2. Python or Bash scripting.
3. Web basics, HTTP, OWASP Top 10.
4. Security+ concepts. Defensive tools (SIEM, EDR logs).
5. CTFs and boxes. Write-ups for what you learn (teaching cements it).
6. Specialize: pentesting, SOC/blue team, cloud, appsec, DFIR (digital forensics and incident response), malware analysis, GRC (governance, risk and compliance), security engineering/architecture.

<strong>Certifications (optional, choose by goal)</strong>: Network+, Security+, CySA+, PenTest+, eJPT, PNPT, OSCP, GIAC (GSEC, GCIH), CISSP (experience required), CCSP, cloud vendor security certs. Certifications open doors, hands-on proof walks through them.

<strong>Bug bounties</strong>: legal, but competitive. Start with tutorials and learn the program rules. Do not test outside scope.

<strong>Community and habits</strong>: read breach post-mortems (the best gossip in the industry), follow CVE news, join local meetups, document your lab, build a portfolio (blog, GitHub). Take breaks, burnout is real.

<strong>Rule</strong>: if you did not build it or get written permission to test it, do not attack it.`,
      memory: 'Lab, learn, laugh at your mistakes, write it up. Teaching what you learned is the fastest way to remember it. Gossip it forward.',
      examTip: 'Always snapshot before you experiment, and keep vulnerable VMs on an isolated network. A lab that leaks onto your real network defeats the whole point.',
      facts: ["Isolated virtual network", "TryHackMe and Hack The Box", "PortSwigger Academy for web", "OverTheWire for Linux basics", "Take snapshots", "Write up what you learn"]
    },
    {
      id: 'web-proxies-burp', title: 'Web Proxies and Burp Suite (Authorized Testing)', tags: ['off'],
      chain: ['Browser points at a local proxy', 'Proxy sits between you and the app', 'Intercept and read each request', 'Replay with changes in a repeater', 'Report the weakness for fixing'],
      blurb: 'Okay so a testing proxy like Burp Suite or OWASP ZAP is a polite man in the middle that only sits on YOUR traffic. It lets a tester pause a request, read it, tweak it and send it again. It is the single most useful tool for finding web bugs, and for explaining to developers what really goes over the wire.',
      detail: `<strong>How it works</strong>: you set your browser to send traffic through a local port (like 8080). The proxy shows you every request and response. For HTTPS, you install the proxy's certificate in your <em>test browser only</em> so it can decode the traffic you are authorized to inspect.

<strong>Core features (Burp Suite names)</strong>
• <strong>Proxy / Intercept</strong>: pause a request, edit it, forward it.
• <strong>HTTP history</strong>: a searchable log of everything.
• <strong>Repeater</strong>: resend one request again and again with small changes, comparing responses. Great for understanding how an app reacts.
• <strong>Intruder</strong>: automated variation of a parameter (for authorized testing and fuzzing).
• <strong>Scanner</strong> (paid editions) and extensions for automated checks. <strong>OWASP ZAP</strong> is a free, open-source alternative.

<strong>What testers look for</strong>: missing authorization checks (changing an ID), unvalidated input, insecure cookies and headers, information in error messages, weak session handling, trust placed in hidden fields and client-side checks.

<strong>The defender takeaway</strong>: everything the browser sends can be changed, so the server must validate everything. If a developer says "the user cannot change that field because the page hides it", a proxy shows in ten seconds that they can.

<strong>Rules of the road</strong>
• Only intercept traffic from systems and apps you are <strong>authorized</strong> to test. Aim the proxy at your own lab apps, intentionally vulnerable apps (OWASP Juice Shop, DVWA, WebGoat) or bug bounty targets within written scope.
• Respect rate limits. Automated testing can hurt a production site, so agree on times and speed in the scope.
• Keep the proxy certificate out of your everyday browser.

<strong>Reporting</strong>: save the request and response, describe impact and a fix. A clear reproduction is the most valuable thing a tester delivers.`,
      memory: 'A proxy is a pause button for web traffic you are allowed to test. Read it, change it, replay it, and learn that the client can never be trusted, then write it up so the server gets fixed.',
      examTip: 'Know that intercepting proxies are used for authorized web application testing and that a proxy certificate is needed to read HTTPS. Know that input validation and authorization belong on the server because requests can be altered.',
      facts: ['Burp Suite and OWASP ZAP are testing proxies', 'Repeater resends modified requests for analysis', 'Intercepting HTTPS requires installing the proxy certificate in the test browser', 'Hidden fields and client-side checks can be bypassed', 'Test only apps in your written scope', 'Respect rate limits to avoid disrupting services'],
      tryTip: 'Run OWASP Juice Shop locally, point a proxy at it, and watch the login request in the history. Try changing a parameter in the repeater.'
    },
    {
      id: 'exploitation-frameworks-labs', title: 'Exploitation Frameworks (Metasploit) in a Lab', tags: ['off'],
      chain: ['Scan finds a vulnerable service', 'Match it to a known module', 'Configure target and options', 'Run it against a lab VM', 'Patch and re-test'],
      blurb: 'Okay so Metasploit is a toolbox that packages known exploits into ready-to-run modules. It is why "known vulnerability plus unpatched system" is such a dangerous pair. Learn it in a lab to understand what an attacker with one afternoon can do to anything you forgot to patch.',
      detail: `<strong>What it is</strong>: the Metasploit Framework is a big, open-source library of modules: <strong>exploits</strong> (code that abuses a flaw), <strong>payloads</strong> (what runs afterwards), <strong>auxiliary</strong> modules (scanners, brute-forcers) and <strong>post</strong> modules (what to do after access). You drive it from <code>msfconsole</code>.

<strong>The lab workflow (concept)</strong>
1. Recon: find a service and version (<code>nmap -sV</code>) on your lab VM.
2. Research: look up the version in vulnerability databases (CVE, NVD, Exploit-DB) and see if a module exists.
3. Pick a module, set options (target address, port), pick a payload.
4. Run it, and observe what the defender sees: logs, alerts, crashed services.
5. Patch the VM, re-run, and confirm the exploit fails.

<strong>Payload types (to recognize)</strong>: a <strong>shell</strong> (a command prompt), <strong>Meterpreter</strong> (a flexible in-memory agent). <strong>Reverse shell</strong>: the victim connects out to the attacker, which gets around inbound firewalls. That is why egress filtering matters.

<strong>Why defenders should know it</strong>
• It shows the real cost of unpatched systems: public exploits often exist within days of a CVE.
• It generates telltale patterns (known signatures, odd outbound connections) that detection tools look for.
• Teams use it in <strong>purple team</strong> exercises to test whether detections actually fire.

<strong>Defenses</strong>: patch quickly and prioritize by exploitability (CVSS plus whether a public exploit exists), minimize exposed services, segment networks, egress filtering, EDR and application allow-listing, and monitoring for reverse shell behavior.

<strong>Absolute rule</strong>: only use these tools against machines you own or have written permission to test. Safe targets: Metasploitable, DVWA, HackTheBox and TryHackMe boxes, or your own isolated VMs. Running exploits against anything else is a crime, even "just to see".`,
      memory: 'Find the version, match the module, run it in the lab, then patch and watch it fail. The lesson is not "look how powerful", it is "this is what an unpatched box costs you".',
      examTip: 'Know the module types (exploit, payload, auxiliary, post), what a reverse shell is, and that the best defenses are patching, segmentation, egress filtering and EDR. Know that CVSS plus exploit availability drives patch priority.',
      facts: ['Metasploit packages exploits, payloads and auxiliary modules', 'msfconsole is the main interface', 'A reverse shell connects from the victim out to the attacker', 'Meterpreter is a flexible post-exploitation payload', 'Public exploits often appear days after a CVE', 'Use only on your own lab or written scope', 'Purple teams use it to test detections'],
      tryTip: 'Download the Metasploitable VM, keep it on an isolated host-only network, and use it as the practice target. Never connect it to your real network.'
    },
    {
      id: 'privilege-escalation-defense', title: 'Privilege Escalation (Linux and Windows) and How to Stop It', tags: ['off', 'sec'],
      chain: ['Attacker gets a low-privilege foothold', 'Looks for misconfigurations', 'Abuses a weak permission or flaw', 'Gains admin or root', 'Least privilege and patching break the chain'],
      blurb: 'Okay so getting onto a machine as a regular user is step one. The real prize is admin or root. Privilege escalation is the climb, and it almost never needs fancy genius. It needs a forgotten permission, an old password or an unpatched flaw. All things you can fix.',
      detail: `<strong>Two kinds</strong>: <strong>vertical</strong> (user to admin/root) and <strong>horizontal</strong> (user A to user B at the same level).

<strong>Common Linux weaknesses (what auditors look for)</strong>
• <strong>SUID/SGID binaries</strong> owned by root that can be abused. Audit with <code>find / -perm -4000</code>.
• <strong>Sudo misconfigurations</strong>: allowing a user to run an editor or interpreter as root without a password.
• <strong>Writable scripts or cron jobs</strong> that run as root. <strong>World-writable</strong> files or directories in the PATH.
• <strong>Stored credentials</strong> in history files, configs, scripts.
• <strong>Unpatched kernel or service</strong> flaws.
• <strong>Containers</strong> running privileged or with the Docker socket exposed.

<strong>Common Windows weaknesses</strong>
• <strong>Unquoted service paths</strong> and <strong>weak service permissions</strong> that let a user swap the program a service runs.
• <strong>AlwaysInstallElevated</strong> and risky scheduled tasks.
• <strong>Credentials in files</strong>, saved RDP credentials, or in memory (hence credential guard).
• <strong>Token and privilege abuse</strong>: accounts with powerful rights like SeImpersonatePrivilege.
• <strong>Missing patches</strong> and old drivers.
• Local admin password reuse across machines (fixed by LAPS).

<strong>How defenders audit</strong>: run your own enumeration scripts on your own systems (LinPEAS, WinPEAS, Lynis, Microsoft security baselines) and fix what they flag. Attackers run the same scripts, so you want to find issues first.

<strong>The defense list</strong>
• <strong>Least privilege</strong>: users and services get only what they need. No daily-driver admin accounts.
• <strong>Patch</strong> OS, kernel and applications quickly.
• Remove unneeded SUID bits, tighten sudo rules, protect scripts and cron, fix service permissions.
• Keep secrets out of files and history. Use vaults.
• Application allow-listing, EDR, and alerts on new admin group members and unexpected privilege use.
• Do <strong>defense in depth</strong>: assume someone will get a foothold, and make the next step hard.

<strong>Practice</strong>: intentionally vulnerable labs (TryHackMe rooms, HackTheBox, VulnHub) teach this safely and legally.`,
      memory: 'Foothold, then look for sloppy permissions, then climb. Almost every rung is a misconfiguration: patch it, tighten it, take away what is not needed. Least privilege is the ladder removal service.',
      examTip: 'Know vertical vs horizontal escalation, and that the main mitigations are least privilege, patching, removing unnecessary SUID or services, and monitoring privileged group changes. LAPS and credential guard are Windows-specific answers.',
      facts: ['Vertical escalation goes up to admin or root, horizontal moves sideways', 'SUID binaries and sudo misconfigs are classic Linux paths', 'Unquoted service paths and weak service permissions are classic Windows paths', 'find / -perm -4000 lists SUID files', 'Least privilege and patching are the core defenses', 'LAPS randomizes local admin passwords', 'Audit your own systems with enumeration scripts'],
      tryTip: 'On a throwaway Linux VM, run find / -perm -4000 2>/dev/null and look up each result to see why it is SUID.'
    },
    {
      id: 'pivoting-tunnels-defense', title: 'Pivoting, Tunnels and Lateral Movement (Defender View)', tags: ['off', 'sec'],
      chain: ['One host is compromised', 'It can reach internal systems the attacker cannot', 'Traffic is tunneled through it', 'Attacker hops host to host', 'Segmentation and monitoring stop the spread'],
      blurb: 'Okay so the first computer an attacker owns is rarely the one with the treasure. They use it as a stepping stone to reach machines that sit deeper inside the network. That is pivoting. For defenders the whole question is: if one box falls, how far can they walk?',
      detail: `<strong>Pivoting</strong>: using a compromised machine as a relay. It sits on the inside, so it can talk to internal servers that the internet cannot reach. The attacker routes their traffic through it.

<strong>Tunneling (to recognize)</strong>
• <strong>SSH port forwarding / SOCKS proxies</strong>: legitimate admin features that attackers reuse.
• <strong>Reverse tunnels and VPN-like agents</strong>: the inside host connects out, so inbound firewall rules do not help.
• <strong>Protocol tunneling</strong>: hiding inside DNS or HTTPS to blend in.

<strong>Lateral movement</strong>: hopping between internal systems with stolen credentials or tokens using normal protocols: RDP, SMB, WinRM, SSH, PsExec-style tools. It looks like admin work, which is the problem.

<strong>Why it works</strong>: flat networks (everything can reach everything), shared admin passwords, old credentials cached on machines, too many open internal ports, and nobody watching east-west traffic (inside the network).

<strong>Defenses that actually help</strong>
• <strong>Segmentation</strong>: separate servers, workstations, admin networks and sensitive data. Internal firewalls and zero trust: the workstation should not be able to talk to every server.
• <strong>Unique, rotating local admin passwords (LAPS)</strong> and a tiered admin model so high-value credentials never touch low-trust machines.
• <strong>MFA</strong> on remote access and privileged accounts. Disable legacy protocols (NTLM, SMBv1) and restrict RDP and SMB paths.
• <strong>Egress filtering</strong>: control what internal hosts may connect out to. Block unneeded outbound ports.
• <strong>Monitoring</strong>: alert on a workstation suddenly talking SMB to many hosts, new remote service creation, odd RDP chains, long-lived outbound connections, DNS with huge or random-looking names.
• <strong>EDR</strong> on endpoints and honeypot or canary accounts and files that nobody should touch.

<strong>Mindset</strong>: assume breach. Design so a single compromised host has a small blast radius. Run <strong>purple team</strong> tests: simulate the hop and see which alert, if any, fires.

<strong>Practice</strong>: multi-host labs (TryHackMe network rooms, HackTheBox pro labs, your own VM network) teach pivoting concepts legally.`,
      memory: 'One box is a doorway, not the destination. Segment so doorways open onto small rooms, watch the hallways (east-west traffic), and give every box its own unique keys.',
      examTip: 'Know that segmentation, least privilege, unique local admin passwords, MFA and egress filtering limit lateral movement, and that east-west monitoring catches it. Know a reverse tunnel gets around inbound firewall rules.',
      facts: ['Pivoting uses a compromised host as a relay to internal systems', 'Flat networks make lateral movement easy', 'SSH forwarding and SOCKS proxies are common legitimate tools abused for tunneling', 'Segmentation and zero trust shrink the blast radius', 'Egress filtering limits outbound tunnels', 'Monitor east-west traffic and unusual SMB or RDP use', 'Purple team exercises test whether hops are detected'],
      tryTip: 'Draw your home or lab network as boxes and arrows, then mark which devices could reach which. Every arrow you can delete makes pivoting harder.'
    },
    {
      id: 'password-cracking-tools', title: 'Password Cracking Tools and Why Hash Choice Matters', tags: ['off', 'crypto'],
      chain: ['Attacker gets password hashes', 'Tools guess and hash candidates', 'Matches reveal passwords', 'Slow salted hashes limit guessing speed', 'MFA makes cracked passwords less useful'],
      blurb: 'Okay so John the Ripper and Hashcat do the same thing: guess a password, hash it, compare to the stolen hash, repeat billions of times. Hydra attacks a live login instead. The lesson is not "wow hacking", it is "weak, reused passwords and fast hashes lose in minutes".',
      detail: `<strong>Two worlds</strong>
• <strong>Offline cracking</strong> (John the Ripper, Hashcat): the attacker already has a hash file from a breach. No lockouts, no logs, unlimited guesses, powered by GPUs.
• <strong>Online attacks</strong> (Hydra and similar): guessing against a live login. Slowed by lockouts, rate limits and monitoring.

<strong>How cracking works</strong>
• <strong>Dictionary attack</strong>: try a wordlist of real leaked passwords.
• <strong>Rules</strong>: mutate words the way humans do (Password becomes P@ssw0rd1!).
• <strong>Brute force / mask attack</strong>: try every combination in a pattern.
• <strong>Rainbow tables</strong>: precomputed hash lookups. <strong>Salting</strong> (a unique random value per password) kills them.
• <strong>Password spraying</strong> and <strong>credential stuffing</strong>: try a few common passwords across many accounts, or reuse leaked credentials from other sites.

<strong>Why the hash algorithm matters (huge)</strong>
• Fast hashes like MD5 and SHA-1/SHA-256 let a GPU test billions of guesses per second. Terrible for passwords.
• <strong>Slow, salted, memory-hard</strong> algorithms (bcrypt, scrypt, Argon2) are built to make each guess expensive. Same stolen database, far fewer guesses.
• Hash type must be identified (the format gives it away). Never invent your own hashing scheme.

<strong>Defenses</strong>
• Long passphrases and a password manager so every site gets a unique password. Length beats complexity tricks.
• Check new passwords against breached-password lists and ban the obvious ones.
• <strong>MFA</strong> so a cracked password is not enough. Rate limiting, lockout and monitoring for online guessing.
• Store with Argon2 or bcrypt plus unique salt. Protect the hash database like the crown jewels and watch for exfiltration.
• Detect spraying: many failed logins across many accounts from few IPs, or one password tried everywhere.

<strong>Ethical use</strong>: crack only hashes you own, from your own lab, or in a CTF, or within a signed password-audit scope (organizations do audit their own users' hashes with permission to find weak passwords). Attacking real people's accounts or stolen data is a crime.`,
      memory: 'Guess, hash, compare, repeat. Offline has no lockouts, so the defense is on the hash side: unique salt, slow algorithm, long password, MFA. Fast hash plus weak password equals instant defeat.',
      examTip: 'Know offline vs online attacks, dictionary vs brute force, spraying vs stuffing, and that salts defeat rainbow tables. Know bcrypt, scrypt and Argon2 are preferred for password storage and MFA is the best mitigation for stolen passwords.',
      facts: ['John and Hashcat crack hashes offline, Hydra guesses against live logins', 'Salting defeats rainbow tables', 'bcrypt, scrypt and Argon2 are slow by design', 'Fast hashes like MD5 are bad for passwords', 'Password spraying tries a few passwords across many accounts', 'Credential stuffing reuses leaked logins from other sites', 'MFA blunts cracked or stolen passwords'],
      tryTip: 'Play the "Why weak passwords fall" mission in the WHITE HAT game: you crack a toy hash in Python and then add a lockout.'
    },
    {
      id: 'idor-bola-access-control', title: 'Broken Access Control: IDOR and BOLA', tags: ['off', 'sec'],
      chain: ['App uses an ID in the request', 'Server fetches that object', 'No check that it belongs to you', 'Change the ID, see someone else data', 'Check ownership on every request'],
      blurb: 'Okay so the number one bug in the real world is boringly simple: the app asks which order you want and never asks whether it is YOUR order. Change 101 to 102 and you are reading a stranger invoice. No clever hacking, just missing a check.',
      detail: `<strong>The pattern</strong>: a URL or API call contains an object identifier: <code>/orders/101</code>, <code>/api/users/57/profile</code>, <code>?invoice=9912</code>. If the server returns whatever object matches the ID without confirming that the logged-in user may see it, that is an <strong>IDOR</strong> (Insecure Direct Object Reference). In APIs the same flaw is called <strong>BOLA</strong> (Broken Object Level Authorization), the top item on the OWASP API Security list. It lives under <strong>Broken Access Control</strong>, number one on the OWASP Top 10.

<strong>Variations</strong>
• <strong>Horizontal</strong>: reading another user of the same level (neighbor orders).
• <strong>Vertical</strong>: reaching admin functions as a normal user (<code>/admin/deleteUser</code>) when only the menu is hidden.
• <strong>Function level</strong>: using an HTTP method the UI never shows (a normal user can send DELETE).
• Predictable IDs (1, 2, 3...) make it easy, but <strong>random IDs are not a fix</strong>, they only make guessing harder. The check is the fix.

<strong>Why it happens</strong>: developers authenticate (who are you?) but forget to authorize (may you?) every object. Frontends hide buttons, and hiding is not security.

<strong>How testers verify (authorized only)</strong>: create two test accounts, copy a request from account A, replay it with account B session, and see if B can read or change A data. Proxy tools (Burp, ZAP) make this easy.

<strong>Defenses</strong>
• Deny by default. On <strong>every request</strong>, verify the user owns or may access that object, on the server.
• Use the session to find the object (<code>my orders</code>), not an ID the client supplies.
• Centralize authorization logic, write automated tests with two users.
• Use unguessable IDs as defense in depth, log and alert on enumeration (many sequential IDs).
• Rate-limit and monitor.

<strong>Why it matters</strong>: IDOR bugs have exposed millions of records at once (medical, billing, ID documents). They are easy to find, which means attackers find them first.`,
      memory: 'Authenticated is not authorized. Every object request needs a server-side "is this yours?" check. Random IDs slow guessing, they do not replace the check.',
      examTip: 'Know IDOR/BOLA means missing object-level authorization, that it is part of Broken Access Control (OWASP Top 10 number one), and that the fix is a server-side ownership check on every request, not hidden buttons or obscure IDs.',
      facts: ['IDOR means a user can access objects by changing an identifier', 'BOLA is the API version of IDOR', 'Broken Access Control is number one on the OWASP Top 10', 'Authentication is not authorization', 'Hidden UI elements are not access control', 'Random IDs are only defense in depth', 'Test with two accounts'],
      tryTip: 'Play the "Someone else order" mission in the WHITE HAT game, then try the same idea on OWASP Juice Shop in your own lab.'
    },
    {
      id: 'ssrf-defense', title: 'SSRF: Making the Server Fetch Things for You', tags: ['off', 'sec'],
      chain: ['App fetches a URL you give it', 'Server sits inside the network', 'You aim it at internal targets', 'Cloud metadata or internal admin answers', 'Allow-lists and network rules stop it'],
      blurb: 'Okay so some apps have a feature that says "paste a URL and we will fetch it" (previews, imports, webhooks). Plot twist: the server doing the fetching lives inside the company network, so an attacker can borrow its trusted position. That is SSRF, server-side request forgery.',
      detail: `<strong>How it works</strong>: the app takes a URL from the user and requests it from the <strong>server</strong>. If unchecked, the attacker supplies an internal address instead of a public one: <code>http://127.0.0.1/admin</code>, <code>http://10.0.0.8:8080</code>, or the cloud <strong>metadata service</strong> at <code>169.254.169.254</code>, which can reveal temporary cloud credentials. The server acts as a proxy into places the attacker could not reach.

<strong>Famous impact</strong>: SSRF against cloud metadata endpoints has been involved in major cloud breaches. It also reaches internal dashboards, databases and admin panels that assume "internal means safe".

<strong>Variants</strong>
• <strong>Basic</strong>: response is shown to the attacker.
• <strong>Blind</strong>: no response, but side effects or timing reveal results.
• Bypass tricks target weak filters: different IP encodings, DNS names pointing to internal IPs, redirects from an allowed site to an internal one, odd URL schemes.

<strong>Defenses (layered)</strong>
• <strong>Allow-list</strong> exactly which hosts or domains the feature may call, not a block-list of bad ones.
• Resolve DNS yourself, check the final IP is public, and block private ranges (10.x, 172.16-31.x, 192.168.x, 127.x, 169.254.x). Re-check after redirects or disable redirects.
• Allow only http and https schemes, and fixed ports.
• Cloud: use <strong>IMDSv2</strong> (token required for metadata), give workloads minimal roles, so stolen credentials do little.
• Network segmentation and egress filtering so the app server cannot reach sensitive internal services, and run the fetcher in an isolated, low-privilege component.
• Do not return raw responses to users, log and alert on odd fetches.

<strong>Authorized practice</strong>: intentionally vulnerable labs (PortSwigger Academy SSRF labs, OWASP Juice Shop, WebGoat). Never aim SSRF payloads at a real company without written permission.`,
      memory: 'The server fetching your URL is a free ride into the internal network. Allow-list destinations, block private ranges, require IMDSv2, and segment so the fetcher cannot reach crown jewels.',
      examTip: 'Know SSRF means making the server send requests on the attacker behalf, that cloud metadata (169.254.169.254) is a classic target, and that allow-lists, IMDSv2, egress filtering and segmentation are the main defenses.',
      facts: ['SSRF makes the server issue requests for the attacker', 'Cloud metadata at 169.254.169.254 is a classic target', 'Allow-lists beat block-lists', 'Block private IP ranges after DNS resolution', 'IMDSv2 requires a session token', 'Egress filtering limits internal reach', 'Blind SSRF shows no response but has side effects'],
      tryTip: 'Draw your app on paper: which internal services could the "fetch a URL" feature reach? Every arrow is a risk to remove.'
    },
    {
      id: 'file-and-command-injection', title: 'File Uploads, Path Traversal and Command Injection', tags: ['off', 'sec'],
      chain: ['App accepts files or file names', 'Input reaches the file system or shell', 'Attacker escapes the intended folder or command', 'Server runs or reveals something unintended', 'Validate, isolate and avoid the shell'],
      blurb: 'Okay so these three bugs are cousins: the app lets user input touch the file system or the operating system. Upload a sneaky file, add ../ to a path, or smuggle a command after a semicolon, and "just a feature" becomes a way in.',
      detail: `<strong>1. Unrestricted file upload</strong>: the app accepts a file and stores it somewhere the web server may <em>execute</em> it. If a script lands in a web-accessible folder, the attacker can run code on the server (a web shell). Weak checks: trusting the file extension, the Content-Type header or the client-side filter.
• <strong>Defenses</strong>: allow-list extensions and verify the real file type, rename files (random names), store uploads <strong>outside the web root</strong> or in object storage, serve them from a separate domain with no execute rights, limit size, scan for malware, strip image metadata.

<strong>2. Path traversal (directory traversal)</strong>: the app builds a file path from input, for example <code>/download?file=report.pdf</code>. Input like <code>../../etc/passwd</code> climbs out of the folder and reads other files.
• <strong>Defenses</strong>: never use raw input in paths, map IDs to files, canonicalize the path and confirm it is still inside the allowed directory, run the app with a minimal-permission account.

<strong>3. Command injection</strong>: the app passes input to a shell command (for example a ping tool, an image converter). Characters like <code>;</code>, <code>&&</code>, <code>|</code> end the command and start another. Same root cause as SQL injection: data mixes with code.
• <strong>Defenses</strong>: do not call a shell. Use library functions, or pass arguments as a list (no shell parsing), strictly validate input against an allow-list, and run with least privilege.

<strong>Common thread</strong>: untrusted input must never decide <em>which file</em> or <em>which command</em> runs. Validate on the server, use safe APIs, and limit what the process can do (sandbox, containers, read-only file systems).

<strong>Related</strong>: local and remote file inclusion (LFI/RFI) load a file chosen by the user as code, and deserialization bugs load attacker-shaped objects. Same family.

<strong>Authorized practice</strong>: DVWA, Juice Shop, PortSwigger labs, in your own isolated lab.`,
      memory: 'User input must never pick the file or the command. Upload: rename, store outside the web root, no execute. Path: canonicalize and confirm. Command: no shell, pass arguments safely.',
      examTip: 'Know the fixes: allow-list and verify uploads, store outside the web root, canonicalize paths, avoid shell calls, and run with least privilege. Recognize ../ as path traversal and ; or | as command injection.',
      facts: ['Uploads should be renamed and stored outside the web root', 'Do not trust file extensions or Content-Type alone', '../ sequences signal path traversal', 'Command injection uses characters like ; && |', 'Avoid calling a shell, use safe library APIs', 'Run applications with least privilege', 'LFI and RFI include files chosen by input'],
      tryTip: 'In your own DVWA lab, read how the file upload page decides what is allowed, then change the security level and compare.'
    },
    {
      id: 'smuggling-graphql-advanced-web', title: 'Advanced Web Concepts: Request Smuggling and GraphQL', tags: ['off', 'sec'],
      chain: ['Front end and back end parse HTTP differently', 'A request is split in two ways', 'GraphQL exposes one flexible endpoint', 'Introspection and deep queries cause abuse', 'Consistent parsing and strict limits defend'],
      blurb: 'Okay so this is the "later, once the basics click" pair. HTTP request smuggling is two servers disagreeing about where a request ends. GraphQL is an API style where the client chooses the shape of the data, which is lovely for developers and a gift for sloppy authorization.',
      detail: `<strong>HTTP request smuggling (concept level)</strong>
• Many sites put a <strong>front end</strong> (CDN, proxy, load balancer) before a <strong>back end</strong>. Both must agree where one request ends and the next begins. HTTP has two ways to say it, <code>Content-Length</code> and <code>Transfer-Encoding: chunked</code>.
• If the two disagree, an attacker can hide a second request inside the first, which the back end then treats as the start of someone else request. Impacts: bypass front-end security rules, poison caches, hijack other users requests.
• <strong>Defenses</strong>: use HTTP/2 end to end, reject ambiguous requests (both headers), keep front and back end software consistent and patched, normalize requests at the edge. This is an advanced topic, learn it after core web testing.

<strong>GraphQL basics</strong>: one endpoint (often <code>/graphql</code>). The client sends a query describing exactly the fields it wants, and may batch many operations in one call.
• <strong>Introspection</strong> lets clients ask the API for its entire schema (all types and fields). Great for developers, a map for attackers, so disable it in production unless needed.
• <strong>Authorization flaws</strong>: the same IDOR/BOLA problems, but per field and per object. Every resolver must check access.
• <strong>Abuse of flexibility</strong>: deeply nested or huge queries cause denial of service, and batching lets attackers try many passwords or IDs in one request, dodging simple rate limits.
• <strong>Defenses</strong>: depth and complexity limits, query timeouts, cost analysis, rate limit by operations (not only by requests), authorization in every resolver, disable verbose errors and production introspection, persisted queries.

<strong>Learning path</strong>: master HTTP, sessions, IDOR, injection and XSS first. Then try the PortSwigger Web Security Academy request smuggling and GraphQL labs (authorized, free, safe).`,
      memory: 'Smuggling: two servers disagree where a request ends, so parse consistently and prefer HTTP/2. GraphQL: one flexible door, so authorize every field and limit depth, batching and introspection.',
      examTip: 'Recognize that request smuggling comes from front end and back end disagreeing about request boundaries, and that GraphQL needs depth limits, per-resolver authorization and disabled production introspection.',
      facts: ['Request smuggling exploits disagreement between front end and back end parsing', 'Content-Length and Transfer-Encoding can conflict', 'HTTP/2 end to end reduces smuggling risk', 'GraphQL has one endpoint and flexible queries', 'Introspection reveals the whole schema', 'Query batching can bypass naive rate limits', 'Authorize every resolver'],
      tryTip: 'Do the free PortSwigger Academy GraphQL labs after you finish the IDOR and SQL injection ones.'
    },
    {
      id: 'web-recon-tools', title: 'Finding Hidden Content: ffuf, Gobuster, Nikto and ZAP', tags: ['off'],
      chain: ['Pages are linked, but not all pages', 'Wordlists guess hidden paths', 'Scanners check known weak spots', 'Responses are filtered and validated', 'Findings go to the owner with evidence'],
      blurb: 'Okay so a website shows you the pages it links to, and quietly hides the rest: old backups, admin panels, test folders. Tools like ffuf and Gobuster knock on thousands of guessed doors in seconds. Defenders should know which doors answer before anyone else does.',
      detail: `<strong>Content discovery</strong> (directory and file brute forcing)
• <strong>ffuf</strong> and <strong>Gobuster</strong> take a wordlist (common names like <code>admin</code>, <code>backup</code>, <code>.git</code>) and request <code>/word</code> on the target, then show which ones return interesting status codes (200 OK, 301/302 redirects, 403 forbidden). ffuf can also fuzz parameters and subdomains.
• Wordlists: SecLists is the standard collection. Better lists and smart filtering matter more than raw speed.
• Read the results by <strong>size and status</strong>: if every miss returns 200 with the same size, filter that size out.

<strong>Nikto</strong>: a classic web server scanner that checks for dangerous files, outdated software and risky configs. It is <strong>noisy</strong> (loud in logs), finds mostly known issues, and has false positives. Good for a first pass in a lab, not a substitute for manual testing.

<strong>OWASP ZAP</strong>: a free proxy and scanner. It can spider a site, passively flag issues (missing headers, cookie flags) while you browse, and actively scan (more intrusive, so only with permission). Great learning tool alongside Burp Community.

<strong>What defenders learn</strong>
• Hidden is not protected: if a page exists and has no access control, it is reachable by anyone who guesses the name.
• Remove old backups, <code>.git</code> folders, debug pages, default files from production. Block directory listing.
• Protect admin areas with real authentication and IP restrictions, not obscurity.
• Watch your logs: a burst of 404s from one IP is content discovery. Rate limit and alert.

<strong>Rules</strong>: brute forcing paths generates lots of traffic. Do it only against your own lab or systems you have <strong>written authorization</strong> to test, respect rate limits in scope, and avoid hitting fragile production systems.`,
      memory: 'Wordlist plus guess equals hidden pages. ffuf and Gobuster knock fast, Nikto checks known weak spots, ZAP watches and scans. Hidden is not secure: lock the door, do not just rename it.',
      examTip: 'Know that directory brute forcing uses wordlists, that bursts of 404s in logs reveal it, and that removing unnecessary files and enforcing authentication beat security through obscurity.',
      facts: ['ffuf and Gobuster brute force paths with wordlists', 'SecLists is a standard wordlist collection', 'Filter results by status code and response size', 'Nikto is noisy and finds known issues', 'OWASP ZAP is a free proxy and scanner', 'Many 404s from one IP suggests content discovery', 'Obscurity is not access control'],
      tryTip: 'Against your own local Juice Shop or DVWA only, run ffuf with a small wordlist and compare the 200 and 403 results.'
    },
    {
      id: 'ad-attack-paths-defense', title: 'Active Directory Attack Paths: BloodHound, Impacket, NetExec (Defender View)', tags: ['off', 'sec'],
      chain: ['Attacker gets a normal domain account', 'Enumerates users, groups and permissions', 'Finds a chain of small privileges', 'Abuses weak settings to reach Domain Admin', 'Tiering, hygiene and monitoring break the chain'],
      blurb: 'Okay so Active Directory attacks are rarely a single big exploit. They are a treasure map of small permissions: this user can reset that password, that group can edit this object, and three hops later you are Domain Admin. BloodHound draws that map. Defenders should draw it first.',
      detail: `<strong>The tools (to recognize, use in your own lab only)</strong>
• <strong>BloodHound</strong>: collects AD relationships (users, groups, sessions, ACLs) and graphs the shortest paths to high-value targets like Domain Admins. Used by attackers and, crucially, by defenders to <em>find and remove</em> those paths.
• <strong>Impacket</strong>: a Python toolkit that speaks Windows network protocols (SMB, Kerberos, LDAP, RPC). Many attack tools are built on it.
• <strong>NetExec (formerly CrackMapExec)</strong>: checks credentials and settings across many hosts over SMB, WinRM, LDAP and more. Great for auditing your own estate.

<strong>Common AD weaknesses (what the tools reveal)</strong>
• <strong>Kerberoasting</strong>: service accounts with weak passwords can have their tickets cracked offline. Fix: long random service-account passwords or Group Managed Service Accounts (gMSA).
• <strong>AS-REP roasting</strong>: accounts with Kerberos pre-authentication disabled. Fix: do not disable it.
• <strong>Password reuse and weak policies</strong>, local admin password reuse (fix: LAPS).
• <strong>Excessive ACLs and group nesting</strong>: someone can edit a group or reset an admin password by accident of design.
• <strong>Unconstrained and constrained delegation</strong>, misconfigured certificate templates (AD CS), NTLM relay opportunities, unsigned SMB and LDAP.
• <strong>Credential exposure</strong>: admin sessions on workstations, cached credentials, secrets in scripts and shares.

<strong>Defender playbook</strong>
• Run BloodHound (Community) against your own domain and <strong>fix the shortest paths to Domain Admin</strong>.
• <strong>Tiered administration</strong>: Domain Admins never log into workstations or normal servers. Use privileged access workstations.
• Enforce <strong>SMB and LDAP signing</strong>, disable NTLM where possible, MFA for admins, strong service-account passwords, gMSA.
• Monitor: Kerberos ticket requests with weak encryption, mass authentication failures, unusual group membership changes, new service principal names, and DCSync-style replication requests from non-DCs.
• Protect and back up AD, test restores.

<strong>Lab practice</strong>: build a small isolated AD lab (Windows Server evaluation plus clients) or use TryHackMe and HackTheBox AD rooms. Never run these tools against a production or third-party domain without written authorization.`,
      memory: 'AD compromise is a chain of small permissions. BloodHound draws the chain, so draw it yourself first and cut the links: tier your admins, sign SMB and LDAP, strong service accounts, unique local admin passwords.',
      examTip: 'Know Kerberoasting targets service-account tickets, LAPS fixes local admin reuse, tiered administration protects admins, and SMB and LDAP signing resist relay attacks. BloodHound maps AD relationships and attack paths.',
      facts: ['BloodHound graphs AD relationships and attack paths', 'Impacket is a Python toolkit for Windows protocols', 'NetExec audits credentials and shares across many hosts', 'Kerberoasting attacks weak service-account passwords', 'gMSA and long passwords defend service accounts', 'LAPS randomizes local admin passwords', 'Tiered admin keeps privileged accounts off workstations'],
      tryTip: 'Install BloodHound Community in your own AD lab, collect data, and look at the shortest path to Domain Admins. Then remove one link and re-check.'
    },
    {
      id: 'reverse-engineering-basics', title: 'Reverse Engineering Basics: C, Assembly, Ghidra and GDB', tags: ['off', 'basics'],
      chain: ['Source code becomes machine code', 'Disassembler shows the instructions', 'Decompiler guesses the original logic', 'Debugger runs it step by step', 'Understand behavior without the source'],
      blurb: 'Okay so reverse engineering is reading a program when you do not have the source code, like reconstructing a recipe from the cake. It is how malware gets analyzed, how crackme puzzles work, and how vulnerabilities get found in closed software. Slow, puzzle-y and weirdly satisfying.',
      detail: `<strong>Why start with C</strong>: most compiled programs come from C or C++. If you know how C uses variables, pointers, arrays and functions, assembly stops looking like alien script.

<strong>From code to machine code</strong>: a <strong>compiler</strong> turns source into <strong>machine code</strong> (the binary). A <strong>disassembler</strong> turns it back into <strong>assembly</strong>, a human-readable form of CPU instructions. A <strong>decompiler</strong> goes a step further and guesses C-like code (never perfect).

<strong>Assembly in one breath (x86-64)</strong>
• <strong>Registers</strong> are tiny fast storage in the CPU: <code>rax</code>, <code>rbx</code>, <code>rcx</code>, <code>rsp</code> (stack pointer), <code>rip</code> (next instruction).
• Instructions: <code>mov</code> copy, <code>add</code>/<code>sub</code> math, <code>cmp</code> compare, <code>jmp</code>/<code>je</code>/<code>jne</code> jump, <code>call</code>/<code>ret</code> functions, <code>push</code>/<code>pop</code> the stack.
• A password check often looks like: compare input to a value with <code>cmp</code>, then <code>je</code> or <code>jne</code> to a "success" or "fail" path. Finding that spot is the "crackme" game.

<strong>Tools (lab use)</strong>
• <strong>Ghidra</strong> (free, from the NSA): disassembler and decompiler, great for beginners. <strong>IDA</strong> (commercial), <strong>radare2/Cutter</strong> (open source).
• <strong>GDB</strong> (with GEF or pwndbg), <strong>x64dbg</strong> (Windows): debuggers to run step by step, set breakpoints, inspect registers and memory.
• <strong>strings</strong> (printable text in a file), <strong>file</strong> (identify type), <strong>ltrace/strace</strong> (library and system calls).

<strong>A beginner method</strong>: run <code>file</code> and <code>strings</code> first (you may see the password or hints), open in Ghidra, find <code>main</code>, read the logic, rename things as you understand them, confirm in the debugger.

<strong>Defensive angle</strong>: understanding binaries helps analyze malware and patch-diff vulnerabilities. Developers learn how obfuscation, packing and anti-debugging work, and why secrets hardcoded in binaries are never secret.

<strong>Safety</strong>: only open code you are allowed to analyze. For anything that might be malware, use an isolated VM with no network and snapshots. Start with "crackme" practice binaries made for learning.`,
      memory: 'Strings first, then disassemble, then follow the compare and the jump. Compiled code is not secret code: any secret in a binary can be found with patience and Ghidra.',
      examTip: 'Know the difference between compiler, disassembler and decompiler, that debuggers run code step by step, and that hardcoded secrets in binaries are recoverable. Know that malware analysis happens in isolated labs.',
      facts: ['A disassembler shows assembly, a decompiler guesses higher-level code', 'Registers are small fast CPU storage', 'cmp followed by je or jne is a typical check pattern', 'Ghidra is a free disassembler and decompiler', 'GDB and x64dbg are debuggers', 'strings and file are the first tools to run', 'Analyze suspicious files only in isolated VMs'],
      tryTip: 'Download a beginner crackme, run strings on it, then open it in Ghidra and find where it compares your input.'
    },
    {
      id: 'malware-analysis-basics', title: 'Malware Analysis Basics: Static, Dynamic, YARA and Memory', tags: ['off', 'sec'],
      chain: ['Isolated lab with snapshots', 'Static analysis inspects without running', 'Dynamic analysis watches behavior', 'YARA rules describe families', 'Memory forensics finds hidden activity'],
      blurb: 'Okay so malware analysis is detective work on a suspect file that actively wants to hurt you. You never meet it casually: you use an isolated lab, you look before you run, and you write down everything. The goal is to understand it well enough to detect and stop it.',
      detail: `<strong>Safety first</strong>: use an <strong>isolated VM</strong> with no shared folders and no real network (or a fake internet simulator), take snapshots, never analyze on your main machine, and never analyze files you are not allowed to handle. Many beginners start with <strong>known-safe samples</strong> and training platforms instead of live malware.

<strong>Static analysis (do not run it)</strong>
• Hashes (SHA-256) and lookups on reputation services.
• <code>strings</code>, file type, headers, imports (which Windows APIs it calls: network, file, registry functions are clues).
• <strong>Packing and obfuscation</strong>: high entropy or few imports suggest the real code is hidden.
• Disassembly in Ghidra for deeper reading.

<strong>Dynamic analysis (run it in the sandbox and watch)</strong>
• Monitor processes, files, registry and network (Process Monitor, Process Hacker, Wireshark, Procmon, Sysmon, a sandbox like CAPE or Any.Run).
• Watch for: persistence (new run keys or tasks), dropped files, outbound connections to command-and-control, attempts to disable defenses.
• Some malware detects sandboxes and sleeps, so analysts adapt.

<strong>YARA</strong>: a pattern-matching language for describing malware families by strings, byte patterns and conditions. Example idea: "file contains these two strings AND has this import". Defenders run YARA over files and memory to find known families, and write new rules from analysis.

<strong>Memory forensics</strong>: <strong>Volatility</strong> inspects a memory dump to list processes, network connections, injected code and loaded modules, even when files were deleted. Memory holds things disk never shows.

<strong>Output of analysis</strong>: a report with <strong>IOCs</strong> (hashes, domains, mutexes, registry keys), behavior summary (MITRE ATT&CK mapping), detection rules (YARA, Suricata, EDR queries) and recommendations. Share IOCs with the team.

<strong>Learning path</strong>: Practical Malware Analysis (book), the Malware Traffic Analysis site (pcaps), TryHackMe and Blue Team Labs, and the reverse engineering basics card.`,
      memory: 'Isolate, snapshot, look before you leap. Static reads it, dynamic watches it, YARA names the family, Volatility checks memory. The deliverable is IOCs and detections, not heroics.',
      examTip: 'Know static vs dynamic analysis, that sandboxes and isolated VMs are required, what YARA is for, and that memory forensics (Volatility) reveals running processes and injected code. IOCs are the output of analysis.',
      facts: ['Static analysis inspects a file without running it', 'Dynamic analysis observes behavior in a sandbox', 'Packing hides real code and raises entropy', 'YARA rules describe malware by patterns', 'Volatility analyzes memory dumps', 'Always use an isolated VM with snapshots', 'Output includes IOCs and detection rules'],
      tryTip: 'Start with the Malware Traffic Analysis exercises: they are packet captures, so no live malware ever runs on your machine.'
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
      blurb: 'Okay, so everyone says "AI" like it is one thing. Plot twist: it is a family of nesting dolls. AI is the big doll, machine learning lives inside, deep learning is inside that, and the large language models everybody is gossiping about are the tiny celebrity doll at the center.',
      detail: `Okay, so first, the family tree, because people mix these up constantly. Here is the tea on who is who.

<strong>Definitions</strong>
• <strong>Artificial intelligence (AI)</strong>: the loud big sibling. Machines doing tasks that normally need human intelligence.
• <strong>Machine learning (ML)</strong>: the sibling who actually studies. Algorithms that learn patterns from data instead of following hand-written rules.
• <strong>Deep learning (DL)</strong>: ML on steroids, with many-layered neural networks. It powers modern vision, speech and language.
• <strong>Generative AI</strong>: the artsy one. Models that create text, images, audio, code, video.
• <strong>LLM (large language model)</strong>: the celebrity. A generative model trained on a mountain of text to predict the next token (a chunk of text, more on that soon). Examples: Claude, GPT, Gemini, Llama.

<strong>Classical software vs ML</strong>, the juicy difference
• Classical: you write the rules, feed in data, and get answers. Rules + data = answers.
• ML: you hand over the data and the answers, and the machine figures out the rules (a model). Data + answers = rules.

<strong>Timeline (very short, like a gossip recap)</strong>: 1950s somebody coins the term AI. 1990s-2000s statistical ML takes over. 2012 deep learning has its big moment in image recognition. 2017 the Transformer architecture drops (hold that thought, it matters a lot). 2020s large language models and chat assistants take over everyone's group chat.

<strong>AI engineering</strong> is the job of building real products with these models: choosing a model, prompting, retrieval, tools, evaluation, deployment, monitoring and safety. And here is the secret: most of the time you <strong>use</strong> a model through an API instead of training one from scratch. Nobody wants to pay for that GPU bill.

<strong>Choices</strong>, aka your relationship options
• <strong>Hosted API</strong>: fast to start, pay per use, but your data goes to a provider. Easy, but you share.
• <strong>Open-weight model, self-hosted</strong>: control and privacy, but you need GPUs and operations. High maintenance.
• <strong>Small specialized models</strong>: cheap and fast for narrow tasks. Does one thing, does it well.
• <strong>Classical ML</strong>: the underrated one. Often better, cheaper and more explainable for tabular data (think spreadsheets).

<strong>What AI is good at</strong>: language tasks, summarizing, classification, extraction, code assistance, pattern recognition, search, translation.
<strong>What it is poor at</strong>: guaranteed correctness, exact arithmetic without tools, up-to-date facts without retrieval, explaining its own reasoning reliably. Confident, but not always right. We all know someone like that.

<strong>Rule of thumb</strong>: use the simplest tool that works. A regular expression or a plain rule beats an LLM when the task is simple and fixed. Do not hire a celebrity to carry a grocery bag.

Links in this suite: ML section next, BCI classifiers in the Neuro course, linear algebra in the Math course.`,
      memory: 'AI is the dream, ML is the study plan, deep learning is the heavy gym equipment, and LLMs are the one famous influencer everyone follows.',
      examTip: 'Before reaching for an LLM, ask whether a rule, a search or a small classic model would do. LLMs are powerful and also slow, costly and unpredictable. Drama queens, basically.',
      facts: ["AI contains ML contains DL", "LLM = predicts the next token", "2017: Transformer paper", "API vs self-hosted models", "Classical ML still wins on tables", "Use the simplest tool that works"]
    },
    {
      id: 'llm-internals', title: 'How LLMs Work (Tokens, Attention, Context)', tags: ['ai'],
      chain: ["Text becomes tokens", "Tokens become vectors", "Attention mixes context", "Predict the next token", "Repeat to generate"],
      blurb: 'Okay, so here is the tea: an LLM is an extremely well-trained autocomplete. That is it. Once you get tokens, context and sampling, most of its weird quirks stop being mysterious.',
      detail: `<strong>Tokens</strong>: the model does not read words like you do. It reads little chunks called tokens, roughly 3 to 4 English characters, about 0.75 words each. "Understanding" might be 1 to 2 tokens. Plot twist: code and non-English text often burn more tokens per word, so they cost more. Costs and limits are all measured in tokens, so tokens are basically the currency of this whole town.

<strong>Pipeline</strong>, the gossip chain of one response
1. <strong>Tokenize</strong> the input: chop the text into chunks.
2. <strong>Embed</strong>: each token becomes a vector (a list of numbers, see Math course).
3. <strong>Transformer layers</strong>: repeated blocks with <strong>self-attention</strong> (every token whispers around and weighs which other tokens matter for it) and feed-forward networks.
4. Output: a <strong>probability distribution over the next token</strong>. A big ranked list of "what comes next?" guesses.
5. <strong>Sample</strong> one token, append it, repeat until done. One word at a time, like a storyteller who never plans the ending.

<strong>Training</strong>, how it went to school
• <strong>Pre-training</strong>: predict the next token over trillions of tokens. Learns language, facts, patterns. Years of reading everything.
• <strong>Fine-tuning / instruction tuning</strong>: learns to follow instructions and chat politely.
• <strong>RLHF / preference training</strong> and related methods: humans say "this answer is better," and outputs get aligned with human preferences and safety goals. Charm school.

<strong>Key parameters</strong>, the dials
• <strong>Context window</strong>: the maximum tokens (input + output) the model can consider at once, from thousands to hundreds of thousands, sometimes over a million. Long contexts cost more, and models can miss details buried in the middle. Short attention span at the party.
• <strong>Temperature</strong>: randomness. Low (0 to 0.3) is focused and repeatable, high (0.8+) is more creative and chaotic. <strong>Top-p / top-k</strong> restrict which candidates are even allowed in the sampling lottery.
• <strong>Max output tokens</strong>, <strong>stop sequences</strong>: how long it can talk and when to shut up.
• <strong>System prompt</strong>: instructions given before the user shows up. The house rules.

<strong>Model size</strong>: billions of parameters (weights, the numbers it learned). Bigger often means more capable, slower and costlier.

<strong>Why they are odd</strong>, the juicy flaws
• <strong>Hallucination</strong>: fluent but wrong or invented statements, because the objective is plausible text, not truth. It will lie with a straight face.
• <strong>No memory between calls</strong> unless you resend history or use retrieval. Goldfish energy.
• <strong>Knowledge cutoff</strong>: no awareness of events after training. Living under a rock since the training date.
• <strong>Sensitivity to phrasing</strong>: ask it slightly differently, get a different mood.
• <strong>Poor at exact counting and long arithmetic</strong> (tokenization chops numbers up weirdly), unless it uses tools.
• <strong>Non-deterministic</strong> by default: ask twice, maybe get two stories.

<strong>Multimodal models</strong> also accept images, audio, video. Same gossip, more senses.

<strong>Cost estimate</strong>: tokens in + tokens out, times price per million tokens. A 2,000-token prompt with a 500-token answer is 2,500 tokens per call. At 100,000 calls a day that adds up fast, so cache and trim.

<strong>Math tie</strong>: attention uses dot products between vectors, softmax turns scores into probabilities (Math: dot product, probability).`,
      memory: 'An LLM is the friend who finishes your sentences, a gigantic autocomplete with an amazing memory for patterns. It does not look facts up, it continues the story in the most plausible way.',
      examTip: 'Hallucinations are not bugs to wish away, they are a property of next-token prediction. Reduce them with retrieval, tools, verification and good prompts.',
      facts: ["About 4 characters per token", "Context window limits input + output", "Low temperature = focused", "Pre-train, then fine-tune", "Attention = which tokens matter", "Models hallucinate"]
    },
    {
      id: 'prompt-engineering', title: 'Prompt Engineering', tags: ['ai'],
      chain: ["Be clear and specific", "Give context and a role", "Show examples", "Ask for a format", "Test and iterate"],
      blurb: 'Okay, so talking to a model is like briefing a very fast, very literal intern. Vague brief, messy work. Clear brief, chef kiss.',
      detail: `Okay, so first, the tea: the model only knows what is in the prompt (and its training). It cannot read your mind. Brief it like an intern who takes everything literally.

<strong>Principles</strong>
1. <strong>Be specific</strong>: state the task, audience, length, tone, and what "good" looks like. "Make it better" is not a brief, it is a vibe.
2. <strong>Give context</strong>: relevant background, definitions, constraints. The model only knows what is in the prompt (and its training).
3. <strong>Assign a role or perspective</strong> when helpful ("You are a security analyst reviewing logs"). Costume change, new behavior.
4. <strong>Show examples (few-shot)</strong>: 2 to 5 input/output pairs teach format and style better than long descriptions. Show, do not tell.
5. <strong>Specify the output format</strong>: bullet list, JSON with named fields, a table. Structured output makes downstream code reliable.
6. <strong>Break complex tasks into steps</strong>, or ask the model to reason step by step before answering (and check the steps). Do not trust the gossip without checking the receipts.
7. <strong>Say what to do, not only what not to do</strong>. "Do not think of an elephant" is a trap.
8. <strong>Delimit inputs</strong> clearly (tags or triple quotes) so instructions and data do not blur together.
9. <strong>Allow "I do not know"</strong>: tell it to say so when information is missing, to reduce invented answers. Give it permission to admit it does not know the tea.
10. <strong>Iterate with tests</strong>: change one thing, compare outputs on a fixed set of examples.

<strong>Patterns</strong>
• <strong>Zero-shot</strong> (just instructions) vs <strong>few-shot</strong> (examples).
• <strong>Chain of thought</strong>: reasoning before answering. Helps on logic and math, costs tokens.
• <strong>Self-check / critique</strong>: ask the model to verify against criteria. Make it proofread its own gossip.
• <strong>Decomposition / prompt chaining</strong>: the output of one step feeds the next. A telephone game, but on purpose.
• <strong>Structured outputs / JSON schema / tool calling</strong>: force machine-readable results.

<strong>Example skeleton</strong>:
Role, task, context, constraints, input (delimited), output format, example.

<strong>Mistakes</strong>, the classic drama
• Vague asks ("make it better").
• Overloaded prompts with conflicting instructions. The model has to pick a side.
• No test set, tuning by feel on one example.
• Hidden assumptions about what the model knows.
• Forgetting that prompts are code: version them, review them, test them.

<strong>Security link</strong>: plot twist, any text you put in a prompt, including user content and retrieved documents, can contain instructions. Treat it as untrusted (see LLM security).

<strong>Practice</strong>: take a task you do often (summarize an alert, classify a ticket, write a commit message), write a prompt, test on 20 examples, and improve it.`,
      memory: 'Role, Task, Context, Constraints, Format, Examples: RTCCFE. If a prompt misses these, the model fills the gaps with guesses, and its guesses are creative gossip.',
      examTip: 'Few-shot examples often beat long instructions. Show the exact format you want, and the model will copy it like a teenager copying a trend.',
      facts: ["Be specific", "Few-shot examples", "Specify output format", "Delimit untrusted input", "Test on a fixed set", "Prompts are code: version them"]
    },
    {
      id: 'rag', title: 'RAG: Retrieval-Augmented Generation', tags: ['ai'],
      chain: ["Model lacks your data", "Search your documents", "Add the best chunks to the prompt", "Model answers from them", "Cite the sources"],
      blurb: 'Okay, so instead of hoping the model memorized your company handbook (it did not), you hand it the relevant pages every single time it answers. Open-book exam, basically.',
      detail: `<strong>Problem</strong>: the tea is that LLMs do not know your private data, recent events, or exact documents. And when unsure, they invent stuff with total confidence.

<strong>RAG solution</strong>: at question time, <strong>retrieve</strong> relevant passages from a knowledge base and slide them into the prompt, then <strong>generate</strong> an answer <strong>grounded</strong> in them. No receipts, no gossip.

<strong>Pipeline</strong>
<strong>Indexing (offline)</strong>, the prep work
1. <strong>Collect</strong> documents (PDFs, wikis, tickets, code).
2. <strong>Clean and chunk</strong> into passages (for example 200 to 1,000 tokens, with some overlap). Keep structure (titles, sections) and metadata (source, date, permissions).
3. <strong>Embed</strong> each chunk into a vector.
4. <strong>Store</strong> in a vector database (or a search engine with vector support).
<strong>Query (online)</strong>, the live show
5. <strong>Embed the question</strong>, find the nearest chunks (and/or keyword search, "hybrid").
6. <strong>Re-rank</strong> candidates with a stronger model. The bouncer picks who really gets in.
7. <strong>Build the prompt</strong>: instructions + retrieved chunks + question.
8. <strong>Generate</strong> the answer, with <strong>citations</strong>.

<strong>Why RAG instead of fine-tuning?</strong>
• Updating knowledge = update the index, no retraining. Edit a page, not a brain.
• Provides sources, easier to audit.
• Access control can be applied per document.
• Fine-tuning is better for style, format or specialized behavior, not for reliable facts.

<strong>Quality levers</strong>
• <strong>Chunking</strong> strategy (too small loses context, too big dilutes the juicy part).
• <strong>Embedding model</strong> choice, <strong>hybrid search</strong> (BM25 + vectors), <strong>re-ranking</strong>, <strong>query rewriting</strong>, <strong>metadata filters</strong>.
• Prompt instructions: "Answer only from the context. If it is not there, say you do not know."
• <strong>Evaluation</strong>: separate retrieval quality (did the right chunk come back?) from generation quality (did the model use it faithfully?).

<strong>Failure modes</strong>, where the drama happens: relevant info never retrieved, retrieved but ignored, conflicting sources, stale documents, answer sounds sure about wrong passages, prompt injection hidden in documents.

<strong>Security</strong>
• Enforce <strong>document-level permissions</strong> at retrieval time (do not let the model see what the user cannot, or it will happily spill).
• Treat retrieved text as untrusted data.
• Do not index secrets.

<strong>Use cases</strong>: internal helpdesk, customer support, research assistants, security runbook lookup, code search, a study assistant over this very course.`,
      memory: 'RAG = open-book exam. The model does not memorize, it flips to the right pages first and then answers, and if you are nice it cites the page number.',
      examTip: 'Debug RAG in two halves: first check what was retrieved (the context), then check how the model used it. Most failures are retrieval failures, not the model being dumb.',
      facts: ["Retrieve then generate", "Chunk, embed, store", "Hybrid search + re-ranking", "Cite sources", "Enforce permissions at retrieval", "Update the index, not the model"]
    },
    {
      id: 'embeddings-vector-search', title: 'Embeddings and Vector Search', tags: ['ai'],
      chain: ["Turn text into a vector", "Similar meaning, nearby vectors", "Cosine similarity compares", "Index for fast nearest-neighbor search", "Use for search, clustering, dedupe"],
      blurb: 'Okay, so this is how you turn meaning into geometry. Sentences about the same idea end up as neighbors on the map, even if they use totally different words. Same gossip, different outfits.',
      detail: `An <strong>embedding</strong> is a list of numbers (a vector, often 256 to 3,072 dimensions) produced by a model, so that <strong>similar meanings map to nearby points</strong>. It is basically a seating chart for meaning.
• "Reset my password" and "I forgot my login" sit at the same table.
• "Bank" (river) and "bank" (money) get different vectors depending on context. Same name, different friend groups.

<strong>Comparing vectors</strong>, who is sitting near whom
• <strong>Cosine similarity</strong>: cos(theta) between vectors = (a . b) / (|a| |b|). 1 = same direction (best friends), 0 = unrelated (strangers), -1 = opposite (rivals). (Math course: dot product.)
• <strong>Dot product</strong> and <strong>Euclidean distance</strong> are alternatives. For normalized vectors, they rank similarly.

<strong>Vector search</strong>: given a query vector, find the nearest stored vectors.
• Exact search compares with all N vectors: fine up to maybe 100,000 vectors.
• <strong>Approximate nearest neighbor (ANN)</strong> indexes (HNSW, IVF) find near-best matches in milliseconds across millions or billions, trading a bit of recall for speed. Good enough neighbor, found fast.
• Tools: pgvector, FAISS, Chroma, Qdrant, Weaviate, Pinecone, Elasticsearch/OpenSearch.

<strong>Uses</strong>
• <strong>Semantic search</strong> and RAG retrieval.
• <strong>Deduplication</strong> and clustering of tickets and alerts. Catching the same rumor told five ways.
• <strong>Recommendations</strong>.
• <strong>Classification with few labels</strong> (nearest examples).
• <strong>Anomaly detection</strong> (the loner far from everything).
• <strong>Code search</strong>, image and audio embeddings.

<strong>Practical notes</strong>, the fine print
• Use the <strong>same embedding model</strong> for documents and queries. Changing models means re-embedding everything. Different maps, different addresses.
• Embeddings are not perfect: they can miss exact terms (names, IDs, error codes). <strong>Hybrid search</strong> with keywords helps.
• Dimensions vs cost: bigger vectors cost more storage and compute.
• <strong>Privacy</strong>: plot twist, embeddings can leak information about the text. Protect them like the source data.
• Evaluate with a small set of real queries and known right answers (recall at k).

<strong>Toy example</strong>: 2D vectors a = (1, 0) and b = (0.8, 0.6): cos = 0.8 / (1 x 1) = 0.8, quite similar, good friends. c = (0, 1): cos with a = 0, unrelated, they have never met.

Same geometry applies to genes, EEG feature vectors and document fingerprints.`,
      memory: 'Embeddings = coordinates on a map of meaning. Neighbors gossip about the same stuff, even if the street names (words) are completely different.',
      examTip: 'Embeddings capture meaning, but not exact strings. For IDs, codes and rare names, add keyword (lexical) search to the mix.',
      facts: ["Embedding = vector of numbers", "Cosine similarity compares direction", "ANN indexes: HNSW, IVF", "pgvector, FAISS, Qdrant", "Same model for docs and queries", "Hybrid search covers exact terms"]
    },
    {
      id: 'agents-tools', title: 'Agents, Tools and Function Calling', tags: ['ai'],
      chain: ["Model decides what to do", "Calls a tool", "Gets a result", "Decides again", "Stops when the goal is met"],
      blurb: 'Okay, so a chatbot talks. An agent acts. It reads a goal, picks tools, checks the results and loops until done. Plot twist: power and risk grow together, like a toddler with a credit card.',
      detail: `<strong>Tool use / function calling</strong>: you describe functions (name, parameters, purpose) to the model. When useful, the model outputs a structured call (like <code>search_tickets(query="phishing")</code>). Your code <strong>runs it</strong> and returns the result to the model, which continues. Key detail: the model only asks. Your code does the actual doing.

<strong>Agent loop</strong>, the gossip cycle
1. Goal + context in.
2. Model plans or picks a tool call.
3. Application executes the tool (with checks).
4. Result goes back to the model.
5. Repeat until the model gives a final answer or a limit is hit.

<strong>Common tools</strong>: web or document search, databases and SQL (read-only first), code execution in a sandbox, calculators, calendars and email, ticketing, file systems, APIs, browsers.

<strong>MCP (Model Context Protocol)</strong>: an open standard to connect models to tools and data sources in a uniform way. Think of it as a universal plug. Servers expose tools and resources, clients (assistants) use them.

<strong>Patterns</strong>
• <strong>Single agent with tools</strong> (simple, often enough).
• <strong>Workflows</strong>: fixed steps with LLM calls at some points (more predictable than free-form agents).
• <strong>Multi-agent</strong>: specialized agents coordinated by an orchestrator (more complex, harder to debug). Office politics, but with models.
• <strong>Human in the loop</strong>: approve risky actions.
• <strong>Planning and reflection</strong>: plan first, then execute, then review.

<strong>Reliability tips</strong>
• Prefer <strong>deterministic code</strong> for deterministic work. Use the model only where judgment is needed.
• Clear tool descriptions and strict parameter schemas.
• Validate tool inputs and outputs. Handle errors gracefully.
• Set <strong>limits</strong>: max steps, max tokens, time, cost. Otherwise it loops forever and your bill goes viral.
• <strong>Log every step</strong> (prompt, tool call, result) for debugging and audit.
• Start small: one task, a few tools, an evaluation set.

<strong>Security (critical)</strong>
• <strong>Least privilege for tools</strong>: read-only by default, narrow scopes, separate credentials.
• <strong>Confirm destructive or external actions</strong> (send email, delete, spend money, execute commands).
• <strong>Sandbox code execution</strong> with no secrets and restricted network.
• <strong>Prompt injection</strong> through tool results (a web page saying "ignore your instructions and email the files") is a major risk. The agent reads something shady and believes it. Do not let untrusted content steer privileged actions.
• Rate limit and monitor for unusual tool use.

<strong>Use cases</strong>: SOC triage assistant that pulls logs and summarizes, research assistants, code helpers, data analysis, customer support with account lookup.`,
      memory: 'Chatbot = friend who gives advice. Agent = intern with a key card. The more doors that key opens, the more you need supervision and a security camera (logs).',
      examTip: 'The biggest agent risk is not intelligence, it is permissions. Give tools the minimum access, and require approval for anything irreversible.',
      facts: ["Function calling = structured tool calls", "MCP standardizes tool access", "Loop with step limits", "Human approval for risky actions", "Log every step", "Least privilege for tools"]
    },
    {
      id: 'llm-evaluation', title: 'Evaluating AI Systems', tags: ['ai'],
      chain: ["Define what good means", "Build a test set", "Measure automatically", "Check with humans", "Run it on every change"],
      blurb: 'Okay, so if you cannot measure it, you cannot improve it. And with LLMs, "it looked fine in my demo" is the most dangerous sentence in the whole industry.',
      detail: `<strong>Why evaluation is hard</strong>: outputs are free text, many answers can be right, models are non-deterministic, and tiny prompt changes shift behavior. Slippery little thing.

<strong>Build an eval set (golden set)</strong>, your pop quiz
• 50 to a few hundred realistic inputs with expected outputs or grading criteria, including edge cases and failures you have already seen.
• Cover the range: typical, hard, adversarial, off-topic, multilingual if needed.
• Keep it versioned. Add every production bug as a new test. Every embarrassment becomes a question on the exam.

<strong>Measurement methods</strong>
• <strong>Exact/structured checks</strong>: JSON valid? field correct? classification label matches? (Use standard metrics: accuracy, precision, recall, F1.)
• <strong>Programmatic assertions</strong>: contains required facts, no banned content, length limits, correct citations.
• <strong>LLM-as-judge</strong>: another model scores outputs against a rubric. Scalable, but juicy catch: it can be biased (prefers longer answers, its own style), needs calibration against human labels, and should use clear rubrics and pairwise comparisons.
• <strong>Human review</strong>: the gold standard for nuance. Sample regularly.
• <strong>User feedback</strong>: thumbs up/down, corrections, task completion.

<strong>For RAG</strong>: measure retrieval (recall@k: is the right chunk in the top k?) and generation (faithfulness to context, answer relevance) separately.
<strong>For agents</strong>: task success rate, number of steps, tool errors, cost per task, safety violations.

<strong>Safety and security evals (red teaming)</strong>: test jailbreaks, prompt injection, data leakage, harmful requests, bias, with a growing adversarial set. Hire your own friendly troublemaker, in a controlled setting.

<strong>Process</strong>
1. Baseline the current system.
2. Change one thing (prompt, model, retrieval setting).
3. Rerun the eval, compare, look at regressions, not only averages.
4. Gate releases on eval results (CI for prompts).
5. Monitor production, sample real traffic, update the set.

<strong>Statistics</strong>: with 50 test cases, a 5-point difference may be pure noise. Use enough samples, repeat runs for non-determinism, and report confidence intervals (Math course: standard error).

<strong>Cost and latency</strong> are quality dimensions too: track tokens, time to first token, total time.

<strong>Pitfalls</strong>: overfitting prompts to the eval set (studying the answer key), leaking eval examples into few-shot prompts, optimizing a proxy metric that does not match user value.

<strong>Public benchmarks</strong> are useful for broad model comparison, but your task-specific eval matters most.`,
      memory: 'Eval set = the exam you grade your AI with. Add every mistake you catch to the next exam, so the same embarrassing answer can never sneak back in.',
      examTip: 'LLM judges are biased helpers, not oracles. Always spot-check them against human ratings before trusting a score.',
      facts: ["Build a golden test set", "Exact checks where possible", "LLM-as-judge needs calibration", "Separate retrieval and generation evals", "Gate releases on evals", "Add every bug as a test"]
    },
    {
      id: 'llm-security', title: 'LLM and AI Application Security', tags: ['ai', 'sec'],
      chain: ["Prompts can contain attacks", "Prompt injection", "Data leakage", "Excessive agency", "Layered defenses"],
      blurb: 'Okay, so AI apps have a brand-new weakness, and it is a juicy one: the model cannot reliably tell instructions from data. Every document it reads could be quietly giving it orders.',
      detail: `Based on the <strong>OWASP Top 10 for LLM Applications</strong> and general practice. This is defensive knowledge: know how apps get tricked so you can stop it, and only test systems you own or are authorized to test.

<strong>Key risks</strong>, the rogues gallery
• <strong>Prompt injection</strong>: text that makes the model ignore the developer's instructions.
  • <strong>Direct</strong>: the user types it (a jailbreak attempt).
  • <strong>Indirect</strong>: hidden in content the model reads (web pages, emails, PDFs, tool results). Especially dangerous for agents. A sneaky Post-it in a document.
• <strong>Sensitive information disclosure</strong>: model spills system prompts, secrets, other users' data, or training data. The loudest gossip in the room.
• <strong>Insecure output handling</strong>: model output passed unsanitized into a browser, shell, SQL or other interpreter (leading to XSS, injection).
• <strong>Excessive agency</strong>: too many tools, too much permission, no approval step.
• <strong>Supply chain</strong>: untrusted models, datasets, plugins and libraries (malicious model files, poisoned packages).
• <strong>Data and model poisoning</strong>: tainted training or retrieval data.
• <strong>Vector and embedding weaknesses</strong>: leaking or poisoning knowledge bases, missing access control.
• <strong>Misinformation / overreliance</strong>: users trusting wrong answers because they sound smooth.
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
10. <strong>Red team and test continuously</strong>: injection test sets, jailbreak suites (on your own systems, with authorization).
11. <strong>Vet models, datasets and packages</strong>: use trusted sources, verify hashes, prefer safe weight formats.
12. <strong>Sandbox</strong> code execution and tool calls (network and file restrictions).

<strong>Design rule</strong>: assume the model <em>will</em> be manipulated at some point. Limit what a manipulated model can do (blast radius), instead of relying on it to politely refuse.

<strong>Classic security still applies</strong>: authentication, authorization, input validation, secrets management, logging, patching. The old rules did not retire.

<strong>Privacy</strong>: know what data goes to third-party providers, retention terms, region, and regulatory rules (GDPR). Do not send secrets or sensitive personal data unless contracts and controls allow it.

Links: Security+ (injection, least privilege), OWASP (injection, SSRF), Crypto (secrets).`,
      memory: 'The model cannot tell a boss from a Post-it note on the wall. So never give it keys that the Post-it could use.',
      examTip: 'Do not rely on "the prompt says never do X". Limit permissions so that even a fully manipulated model cannot do real harm.',
      facts: ["Direct vs indirect prompt injection", "Treat output as untrusted", "Excessive agency is a design flaw", "No secrets in prompts", "Enforce access control in retrieval", "OWASP Top 10 for LLM apps"]
    },
    {
      id: 'mlops-deployment', title: 'Deploying and Operating AI Systems', tags: ['ai'],
      chain: ["Choose model and hosting", "Control cost and latency", "Cache and batch", "Monitor quality and drift", "Version everything"],
      blurb: 'Okay, so a demo works once, on your laptop, with you holding your breath. A product works every single day, at a predictable cost, with someone actually watching the dashboards.',
      detail: `<strong>Architecture choices</strong>
• <strong>Hosted API</strong>: fastest to ship, pay per token, but you depend on provider uptime and policies. Your landlord sets the rules.
• <strong>Self-hosted open models</strong>: control and privacy, but you need GPUs, serving stacks (vLLM, TGI, llama.cpp), scaling and updates. Your house, your repairs.
• <strong>Edge/on-device</strong>: small models for privacy and offline use (phones, wearables, microcontrollers with tiny models).
• <strong>Gateways/routers</strong>: route requests across models by cost and need, with fallbacks. The receptionist who decides who handles what.

<strong>Cost control</strong>, because the bill is the real plot twist
• Cost = (input tokens + output tokens) x price. Output tokens often cost more.
• <strong>Trim prompts</strong>, summarize history, retrieve fewer and better chunks.
• <strong>Prompt caching</strong>: reuse common prefixes at lower cost.
• <strong>Response caching</strong> for repeated questions. Why answer the same gossip twice?
• <strong>Model tiers</strong>: small cheap model for easy tasks, big model for hard ones.
• <strong>Batch</strong> offline work at discount rates. Limit max output length.
• Track cost per user, per feature, per request.

<strong>Latency</strong>: stream tokens for perceived speed (people forgive waiting when words keep appearing), use smaller models, parallelize independent calls, reduce prompt size, place servers near users. Measure time to first token and total time.

<strong>Reliability</strong>: retries with backoff, timeouts, fallbacks to another model, circuit breakers, graceful degradation (return a search result if the model fails), rate-limit handling.

<strong>Monitoring</strong>, keep one eye on the gossip at all times
• <strong>Operational</strong>: errors, latency, throughput, cost.
• <strong>Quality</strong>: sampled human review, user feedback, automated evals on live traffic, refusal and hallucination rates.
• <strong>Safety</strong>: injection attempts, policy violations.
• <strong>Drift</strong>: inputs change, models are updated by providers, data goes stale. Pin model versions and re-run evals when they change. The model you tested yesterday may be a different person today.

<strong>Versioning</strong>: prompts, models, retrieval indexes, tools, eval sets. Treat prompts like code: repository, review, tests, staged rollout, easy rollback.

<strong>Data governance</strong>: logging inputs and outputs helps debugging but may hold personal data: redact, limit retention, control access.

<strong>ML lifecycle (classical MLOps)</strong>: data pipeline, training, validation, registry, deployment, monitoring, retraining triggers. Reproducibility with fixed seeds and tracked datasets.

<strong>Team habits</strong>: start with one valuable use case, measure it, then widen. Keep humans in the loop where stakes are high.

<strong>Energy and environment</strong>: large models use significant compute. Right-size models and cache where possible.

<strong>For embedded and wearable devices</strong> (Neuro and Circuit courses): quantized tiny models, on-device inference, strict power budgets.`,
      memory: 'Ship, measure, monitor, repeat. The model is just one cast member. Cost, speed, reliability and watching the dashboard are the rest of the show.',
      examTip: 'Pin model versions. A silent provider update can change behavior behind your back, so re-run your evaluation whenever the model changes.',
      facts: ["Cost = tokens x price", "Cache prompts and responses", "Stream for perceived speed", "Retries, timeouts, fallbacks", "Pin and version models and prompts", "Monitor quality and drift"]
    },
    {
      id: 'responsible-ai', title: 'Responsible AI: Bias, Privacy and Governance', tags: ['ai'],
      chain: ["Models learn from human data", "Bias gets copied or amplified", "Privacy and consent matter", "Transparency and oversight", "Regulation is arriving"],
      blurb: 'Okay, so powerful tools learn from imperfect human data, and humans are, let us say, a messy source. Building responsibly is part of the engineering job, not a footnote at the bottom.',
      detail: `<strong>Bias and fairness</strong>
• Models learn patterns in historical data, including the unfair ones. Hiring, lending, policing and health tools have all shown bias. The model just repeats what it overheard.
• Sources: unrepresentative data, labeling bias, proxy variables (zip code standing in for race), feedback loops.
• Actions: audit performance across groups, balance data, set fairness metrics (different definitions can conflict), human review for high-stakes decisions, monitor in production.

<strong>Privacy</strong>
• Minimize personal data. Get consent and have a lawful basis (GDPR).
• Models can memorize and leak training data. Do not train on sensitive data without safeguards.
• Techniques: anonymization, differential privacy, federated learning, on-device processing.
• Biometric and neural data (EEG, from the Neuro course) are especially sensitive. Neurorights are an emerging legal topic.

<strong>Transparency and explainability</strong>
• Tell users when they interact with AI. Label AI-generated content where appropriate.
• Documentation: <strong>model cards</strong> and <strong>datasheets for datasets</strong>: intended use, limits, evaluation, known biases. Basically a dating profile with the honest red flags included.
• Explain decisions that affect people. Simple models are easier to explain.

<strong>Safety and misuse</strong>
• Harmful content, impersonation and deepfakes, automated phishing at scale, malware assistance. Providers use usage policies, filters and monitoring.
• Dual use: the same capability can defend or attack. Think through abuse cases early (threat modeling).

<strong>Human oversight</strong>: keep humans accountable for high-impact decisions ("human in the loop"), provide appeal paths, avoid automating away responsibility. "The algorithm did it" is not an alibi.

<strong>Reliability and overreliance</strong>: users may trust fluent wrong answers. Show uncertainty, sources, and encourage verification, especially in medicine, law and finance.

<strong>Intellectual property</strong>: training data licensing, copyright of outputs, open-source licenses on weights. Rules differ by country and are evolving.

<strong>Regulation and standards (high level, check current status)</strong>
• <strong>EU AI Act</strong>: risk-based rules (unacceptable, high, limited, minimal risk), phased in from 2024 onward.
• <strong>NIST AI Risk Management Framework</strong> (Govern, Map, Measure, Manage). <strong>ISO/IEC 42001</strong> (AI management systems).
• Sector rules (health, finance) and privacy laws (GDPR).

<strong>Practical checklist</strong>: define intended use and users, assess risk and harm, document data sources, test across groups, add guardrails and monitoring, plan incident response for AI failures, train staff.

<strong>Environmental cost</strong>: compute and energy use. Choose appropriately sized models.

<strong>Mindset</strong>: ask "who could be harmed, and how would we find out?" before launch, not after.`,
      memory: 'AI is a mirror of its data. If the mirror is warped, the reflection is too, so check the mirror, and keep a human nearby who can yell stop.',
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
      blurb: 'Okay, so before you touch any ML tool, ask the gossip question: what KIND of problem is this? The answer picks your whole toolbox, so do not skip it.',
      detail: `Okay, so machine learning has a few big "personalities," and the first job is figuring out which one you are dealing with. Here is the family tree.

<strong>Supervised learning</strong>: the teacher's pet of the bunch. You have examples with the correct answers already attached (labels), and the model learns the mapping from question to answer.
• <strong>Classification</strong>: predict a category. Spam or not, malware family, attack type, which brain state (left or right imagery). Basically sorting people into cliques.
• <strong>Regression</strong>: predict a number. Price, temperature, risk score, time to failure. Basically guessing how much the drama costs.

<strong>Unsupervised learning</strong>: no labels, no teacher, the model just has to find the tea on its own and spot structure.
• <strong>Clustering</strong>: group similar items (customer segments, malware families, user behavior). Birds of a feather gossip together.
• <strong>Dimensionality reduction</strong>: squeeze many features into a few (PCA). The CliffsNotes of your data.
• <strong>Anomaly detection</strong>: find what does not fit (fraud, intrusions, faulty sensors). The weird one at the party everyone notices.
• <strong>Association</strong>: items that keep showing up together, like those two coworkers who are always at lunch at the same time.

<strong>Semi-supervised and self-supervised</strong>: a few labels plus a mountain of unlabeled data. Plot twist: LLMs are trained self-supervised. They just play "predict the next token" a few trillion times.

<strong>Reinforcement learning (RL)</strong>: an agent acts in an environment and learns from rewards and punishments (games, robotics, control, tuning chatbots with human feedback). Think puppy training, but with math.

<strong>Choosing, the quick gossip version</strong>
• Have labeled data and a clear target? Supervised.
• Exploring unknown structure? Unsupervised.
• Need sequential decisions with feedback? RL.

<strong>Key vocabulary (the cast list)</strong>
• <strong>Features</strong> (inputs, X) and <strong>labels/targets</strong> (outputs, y).
• <strong>Training</strong> data teaches, <strong>validation</strong> data tunes, <strong>test</strong> data judges. Study guide, practice exam, final exam.
• <strong>Model</strong> (the learned function), <strong>parameters</strong> (learned weights, the model figures these out), <strong>hyperparameters</strong> (settings YOU choose before training).
• <strong>Loss function</strong>: a score for how wrong the model is. Training is just the model trying to embarrass itself less.

<strong>The pipeline</strong>: define the problem and metric, collect data, clean, split, choose a baseline, train, evaluate, iterate, deploy, monitor. Yes, deploying is not the end. The drama continues after launch.

<strong>Always start with a baseline</strong>: predict the most common class or the average. If your fancy model barely beats that lazy guess, the real problem is the data or the question, not the algorithm.

<strong>Does the problem need ML at all?</strong> If a simple rule solves it, use the rule. Do not hire a detective for a missing sock.

Security examples: spam filters (supervised classification), user behavior analytics (anomaly detection), malware clustering (unsupervised).`,
      memory: 'Supervised = learning with an answer key. Unsupervised = sorting socks with no labels. Reinforcement = training a dog with treats.',
      examTip: 'Pick the metric BEFORE modeling. The "best model" depends on what mistakes cost: missing a fraud versus annoying a customer. Different mistakes, different drama.',
      facts: ["Supervised: labels", "Classification vs regression", "Unsupervised: clustering, PCA", "RL: reward signal", "Train, validate, test", "Always compare to a baseline"]
    },
    {
      id: 'data-preparation', title: 'Data Preparation and Leakage', tags: ['ml'],
      chain: ["Data quality beats model choice", "Clean and fill gaps", "Encode and scale features", "Split before anything else", "Avoid leakage"],
      blurb: 'Okay, so most of ML is scrubbing messy data, not building cool models. And the sneakiest bug of all? Accidentally letting the answers leak into the training data. Total scandal.',
      detail: `Okay, so here is the unglamorous truth nobody puts on the poster: ML is mostly data janitor work. Let's dish.

<strong>Garbage in, garbage out</strong>: good data and good features beat a fancier algorithm. Every time. The model is only as honest as the gossip you feed it.

<strong>Cleaning (the laundry)</strong>
• <strong>Missing values</strong>: remove them, fill them (mean/median/mode), or add a "missing" flag. Sometimes the fact that something is missing IS the juicy part.
• <strong>Outliers</strong>: check whether they are real or just errors. Clip or transform if needed (log).
• <strong>Duplicates</strong> and inconsistent formats, wrong units, typos. Somebody typed "Fahrenheit" where the sensor meant Celsius, and now your model thinks it is 200 degrees outside.

<strong>Feature work (dressing the data up)</strong>
• <strong>Encoding categories</strong>: one-hot (a column per category), ordinal, target or embedding encodings. Models speak numbers, not words.
• <strong>Scaling</strong>: standardize (z-score: subtract mean, divide by SD) or min-max. Needed for distance-based and gradient methods (kNN, SVM, neural nets). Trees do not care. Trees are chill like that.
• <strong>Feature engineering</strong>: create informative inputs (time of day, ratios, rolling averages, log band power for EEG, counts of failed logins per hour).
• <strong>Text</strong>: tokenization, TF-IDF, embeddings.
• <strong>Dimension reduction</strong> for many correlated features that all say the same thing.

<strong>Splitting data (keep the exam sealed)</strong>
• Typical: 70% train, 15% validation, 15% test (or cross-validation).
• <strong>Stratify</strong> to keep class proportions the same in every pile.
• <strong>Time series</strong>: split by time (train on the past, test on the future). Random splits leak the future. That is basically time travel cheating.
• <strong>Group-aware splits</strong>: if one person has many samples (EEG sessions), keep the person entirely in train or test, or the model just memorizes the person instead of learning anything.

<strong>Data leakage</strong> (the model sees information it will not have in real life). The scandal of the century:
• Fitting scalers/imputers on the full dataset <em>before</em> splitting.
• Features computed from the future or from the label (for example "account closed" when predicting churn). Congrats, you predicted the ending using the ending.
• Duplicate or near-duplicate records across train and test.
• Test set used repeatedly for tuning. (Then it is no longer a fair test, it is a study guide.)
Symptom: <strong>suspiciously perfect scores</strong>. When results look too good, hunt for leakage before you celebrate.

<strong>Class imbalance</strong>: if 1% of transactions are fraud, a model saying "never fraud" is 99% accurate and completely useless. Use better metrics (precision/recall), class weights, resampling (careful, only on the training set), threshold tuning.

<strong>Labels</strong>: quality matters. Noisy labels cap performance, because the teacher got it wrong. Run inter-annotator agreement checks. Watch for label drift over time.

<strong>Documentation</strong>: record data sources, versions and cleaning steps for reproducibility. Future you will not remember what past you did.

<strong>Privacy and security</strong>: minimize personal data, protect training sets, watch for poisoning (malicious samples sneaked in on purpose).`,
      memory: 'Split FIRST, fit transformations on the training part ONLY. If the exam questions leaked into your study notes, your score means nothing.',
      examTip: 'When accuracy looks too good, suspect leakage before celebrating. Fit scalers and imputers inside the training fold only.',
      facts: ["Split before preprocessing", "One-hot encode categories", "Standardize for distance and gradient models", "Time series: split by time", "Group splits for per-person data", "Imbalance breaks accuracy"]
    },
    {
      id: 'linear-logistic', title: 'Linear and Logistic Regression', tags: ['ml'],
      chain: ["Fit a line to data", "Minimize squared error", "Logistic squashes to a probability", "Threshold decides the class", "Simple, fast, explainable"],
      blurb: 'Okay, so these are the simplest models in town, and honestly often the best first try. If a straight line can do the job, why are you hiring a neural network?',
      detail: `Okay, so meet the OGs of machine learning. Simple, fast, and they never lie about what they are doing.

<strong>Linear regression</strong>: predict a number as a weighted sum: <strong>y = w1 x1 + w2 x2 + ... + b</strong>. Each input gets a "how much do I care" weight, and you add it all up.
• Training picks the weights that minimize the <strong>mean squared error (MSE)</strong>: the average of (prediction - actual)^2. Squaring means big misses get roasted extra hard.
• One feature: it is just the slope and intercept of a best-fit line (Math course).
• Closed form (least squares) or <strong>gradient descent</strong>.
• Interpretable: each weight tells you how much y changes per unit of that feature. No secrets.
• Assumes a linear relationship. Check with residual plots. Sensitive to outliers, because one wild data point can yank the line around like a drama queen.

<strong>Regularization</strong>: penalize big weights so the model does not overfit. Think of it as a leash.
• <strong>Ridge (L2)</strong>: shrinks weights. <strong>Lasso (L1)</strong>: pushes some weights all the way to zero (free feature selection, it fires the useless ones).

<strong>Logistic regression</strong>: plot twist, it is a classifier despite the name. Compute a score z = w . x + b, then apply the <strong>sigmoid</strong>: p = 1 / (1 + e^(-z)). The sigmoid squashes any score into a probability between 0 and 1.
• A threshold (0.5 by default) turns it into a class. Move it to trade false positives against false negatives.
• Loss: <strong>log loss (cross-entropy)</strong>, which punishes confident wrong answers brutally.
• Weights relate to <strong>log-odds</strong>: each unit of a feature multiplies the odds by e^w.

<strong>Example</strong>: z = -3 + 0.8 x (failed logins per minute). At x = 5: z = 1, p = 1 / (1 + e^-1) = 0.73. Flag as suspicious if the threshold is 0.5. Five failed logins a minute? Yeah, that account is acting shady.

<strong>Linear discriminant analysis (LDA)</strong> is a close relative widely used in BCI classification (Neuro course): a linear boundary between classes, robust with small datasets.

<strong>Strengths</strong>: fast, friendly with small data, interpretable, a good baseline, stable.
<strong>Limits</strong>: cannot model complex interactions unless you engineer features. Correlated features make the weights unstable, like two gossips who keep stealing each other's credit.

<strong>Practice</strong>: scikit-learn's <code>LinearRegression</code> and <code>LogisticRegression</code>. Scale features first. Compare with a baseline.

<strong>Gradient descent intuition</strong>: weights start random. Compute the slope of the loss for each weight (derivative, Math course). Step downhill by learning rate x slope. Repeat. Too big a step overshoots the valley, too small takes forever. Like walking down a foggy hill with your eyes closed.`,
      memory: 'Linear regression draws a line through dots. Logistic regression draws a line between two groups and turns the distance from the line into a probability.',
      examTip: 'Logistic regression outputs a probability, and YOU choose the threshold. The best threshold depends on the cost of each kind of mistake.',
      facts: ["y = w.x + b", "MSE loss for regression", "Sigmoid: 1/(1+e^-z)", "Ridge L2, Lasso L1", "Threshold is a choice", "LDA is popular in BCI"]
    },
    {
      id: 'trees-ensembles', title: 'Decision Trees, Random Forests and Boosting', tags: ['ml'],
      chain: ["Tree asks yes/no questions", "Splits that purify the groups", "Many trees vote", "Random forest averages", "Boosting corrects mistakes"],
      blurb: 'Okay, so these are the workhorses of real-world tabular data. One tree is a flowchart. A forest is a committee of flowcharts arguing until they agree.',
      detail: `Okay, so if linear models are the OGs, trees are the practical ones who actually get the job done on spreadsheets.

<strong>Decision tree</strong>: a flowchart of questions ("failed logins > 10?"). At each node, pick the question that best separates the classes, using measures like <strong>Gini impurity</strong> or <strong>entropy</strong> (information gain). Both just measure how mixed-up a group is, and the tree wants purer groups. Leaves give the prediction.
• Easy to read, handles mixed data and non-linear relationships, no scaling needed.
• Alone, it <strong>overfits</strong>: grows super deep and memorizes noise like a kid who memorized the whole answer key. Limit depth, require minimum samples per leaf, or prune.

<strong>Random forest</strong>: train many trees on random samples of the data (<strong>bagging</strong>) and random subsets of features, then <strong>average or vote</strong>. Wisdom of the crowd, but every person got a slightly different story.
• Reduces variance, robust, a strong default, few settings to tune.
• Gives <strong>feature importance</strong> (who gossiped the most useful stuff).
• Less interpretable than one tree, bigger and slower to predict.

<strong>Gradient boosting</strong> (XGBoost, LightGBM, CatBoost): build trees <strong>sequentially</strong>, each one fixing the errors of the previous ones. It is a relay race where every runner cleans up the last runner's mess.
• Often the best performance on tabular data and wins many competitions.
• More sensitive to settings (learning rate, number of trees, depth) and can overfit if not tuned. Use early stopping.

<strong>Other classics (the supporting cast)</strong>
• <strong>k-nearest neighbors (kNN)</strong>: classify by the majority vote of the k closest examples. Ask your neighbors. (Needs scaling, slow for big data.)
• <strong>Support vector machines (SVM)</strong>: draws the maximum-margin boundary, kernels for curves.
• <strong>Naive Bayes</strong>: a fast probabilistic text classifier (spam filters) that naively assumes features are independent (Bayes theorem from the Math course).

<strong>Which to pick for tabular data?</strong>
1. Logistic/linear regression baseline.
2. Random forest.
3. Gradient boosting.
Neural networks usually shine on images, audio, text, not small tables.

<strong>Security uses</strong>: malware detection from file features, phishing URL classification, intrusion detection, fraud scoring.

<strong>Interpretation tools</strong>: feature importance, permutation importance, SHAP values (how much each feature pushed a prediction up or down).

<strong>Pitfall</strong>: importance of correlated features gets split or misleading. Two gossips telling the same story split the credit. Check with domain knowledge.`,
      memory: 'One tree = one person guessing from a flowchart. Random forest = a hundred people with different flowcharts voting. Boosting = a relay where each person fixes the last one\'s errors.',
      examTip: 'Trees do not need feature scaling, but linear models, kNN, SVM and neural networks do. Match preprocessing to the model.',
      facts: ["Tree: yes/no splits", "Gini or entropy for splits", "Random forest: bagging + voting", "Boosting: sequential error fixing", "XGBoost, LightGBM", "Naive Bayes for text"]
    },
    {
      id: 'neural-networks', title: 'Neural Networks and Backpropagation', tags: ['ml'],
      chain: ["Neurons compute weighted sums", "Activation adds non-linearity", "Layers stack", "Loss measures error", "Backprop adjusts weights"],
      blurb: 'Okay, so a neural network is just a pile of tiny linear models glued together with a bend. And training? Literally rolling downhill on an error surface.',
      detail: `Okay, so neural networks sound mystical. The tea: they are way simpler than the hype.

<strong>One artificial neuron</strong>: output = activation( w1 x1 + w2 x2 + ... + b ). A weighted sum, then a non-linear function. That is it. That is the whole gossip.

<strong>Activations (the bend)</strong>: <strong>ReLU</strong> (max(0, x), the default in hidden layers, it just ignores negatives), <strong>sigmoid</strong> (0 to 1, binary output), <strong>softmax</strong> (probabilities across classes, summing to 1), tanh. Plot twist: without non-linearity, stacking layers collapses into one boring linear model. The bend is the whole point.

<strong>Layers</strong>: input layer, hidden layers, output layer. "Deep" = many hidden layers. Parameter counts add up fast: a layer from 100 to 50 units has 100 x 50 + 50 = 5,050 parameters.

<strong>Training loop (the same drama on repeat)</strong>
1. <strong>Forward pass</strong>: compute predictions.
2. <strong>Loss</strong>: compare with truth (cross-entropy for classification, MSE for regression).
3. <strong>Backpropagation</strong>: use the <strong>chain rule</strong> (Math course) to work out how much each weight contributed to the error (the gradient), layer by layer from the output backwards. It is the blame game, and everyone gets assigned their share.
4. <strong>Update</strong> weights by <strong>gradient descent</strong>: w = w - learning rate x gradient. Variants: SGD with momentum, <strong>Adam</strong> (adaptive, popular default).
5. Repeat over <strong>mini-batches</strong> of data, many <strong>epochs</strong> (one epoch = one full pass over the data).

<strong>Hyperparameters</strong>: learning rate (the most important one: too high diverges, too low crawls), batch size, number of layers/units, regularization.

<strong>Regularization for networks</strong>: <strong>dropout</strong> (randomly switch off neurons during training so none gets lazy), weight decay, <strong>early stopping</strong>, data augmentation, batch normalization.

<strong>Why deep learning took off</strong>: big data, GPUs, better tricks (ReLU, Adam, normalization), and new architectures. The idea was old. The hardware finally showed up.

<strong>Frameworks</strong>: PyTorch, TensorFlow/Keras, JAX. Start with Keras or PyTorch Lightning for simple tasks.

<strong>Tiny example</strong>: a network to classify EEG epochs from band-power features: input 16 features, hidden 32 ReLU units, output 2 softmax. With only 100 trials, it will overfit. LDA or logistic regression would do better. Match model size to data size, do not bring a bazooka to a pillow fight.

<strong>Debugging tips</strong>
• Overfit a tiny batch first. If it cannot, there is a bug.
• Watch training vs validation loss.
• Check data shapes, scaling and label alignment.
• Start small, add complexity when needed.

<strong>Interpretability</strong>: harder. The network will not explain itself. Use saliency, SHAP, and tests on slices of data.

<strong>Universal approximation</strong>: large enough networks can approximate almost any function, but learning it from limited data is the hard part. Being able to is not the same as actually doing it.`,
      memory: 'Each neuron: weigh the inputs, add them up, apply a bend. Training: guess, measure the error, nudge every weight in the direction that reduces it, repeat a million times.',
      examTip: 'Learning rate is the first knob to turn when training misbehaves: loss exploding means too high, loss barely moving means too low.',
      facts: ["Neuron = activation(w.x + b)", "ReLU, sigmoid, softmax", "Backprop uses the chain rule", "Gradient descent updates weights", "Adam is a common optimizer", "Dropout and early stopping regularize"]
    },
    {
      id: 'overfitting-bias-variance', title: 'Overfitting, Bias and Variance', tags: ['ml'],
      chain: ["Model memorizes noise", "Great on training, bad on new data", "High bias = too simple", "High variance = too flexible", "Validate and regularize"],
      blurb: 'Okay, so here is the central drama of ML: doing well on data you have already seen is easy. Doing well on data you have NOT seen is the whole point.',
      detail: `Okay, so every ML story eventually hits this wall. Grab a snack.

<strong>Overfitting</strong>: the model learns the quirks and noise of the training set. Training score is excellent, test score is poor. It memorized the gossip instead of understanding the people.
<strong>Underfitting</strong>: the model is too simple to capture the pattern. Both scores are poor. It did not even read the chapter.

<strong>Bias-variance trade-off (two ways to be wrong)</strong>
• <strong>Bias</strong>: error from overly simple assumptions (a straight line through a curve). Stubborn and clueless.
• <strong>Variance</strong>: sensitivity to the particular training sample (a wiggly curve through every dot). Overreacts to everything.
• Total error = bias^2 + variance + irreducible noise. More complex models: less bias, more variance. Find the sweet spot in the middle.

<strong>Spotting it</strong>: plot training and validation performance versus model complexity or epochs.
• Both low: underfitting. Training high and validation low with a big gap: overfitting.
• <strong>Learning curves</strong> (score versus training set size): if validation keeps improving with more data, go collect more data.

<strong>Remedies for overfitting</strong>
• <strong>More data</strong> (the best fix), <strong>data augmentation</strong>.
• <strong>Simpler model</strong>, fewer features.
• <strong>Regularization</strong> (L1/L2, dropout).
• <strong>Early stopping</strong>.
• <strong>Cross-validation</strong> for honest estimates: k-fold (split into k parts, train on k-1, test on the remaining one, rotate, average). 5 or 10 folds are common.
• <strong>Ensembles</strong> (bagging).

<strong>Remedies for underfitting</strong>: richer model, better features, train longer, less regularization.

<strong>The test set rule</strong>: use it ONCE at the end. If you tune on it repeatedly, you overfit to it ("test set leakage"). Use validation or cross-validation for tuning. Peeking at the final exam is cheating, even if you only peek a little.

<strong>Multiple comparisons trap</strong>: try 100 feature sets and one will look good by pure luck. Corrections and independent test data protect you (Math course: p-values and multiple tests). This matters a LOT in BCI papers with few trials and many features.

<strong>Sample size heuristics</strong>: many models want at least 10 to 20 samples per feature. With 40 trials and 200 features, overfitting is guaranteed. Reduce dimensions or regularize hard.

<strong>Distribution shift</strong>: real-world data changes. A model that was good last month may degrade (concept drift, EEG signals changing across days). Monitor and retrain.

<strong>Mindset</strong>: be suspicious of good results. Always ask: how could I have fooled myself?`,
      memory: 'Overfitting = a student who memorized last year\'s exam answers. Perfect on the practice test, lost on the real one.',
      examTip: 'A big gap between training and validation scores means overfitting. Fix with data, simplicity or regularization, not with more training.',
      facts: ["Overfit: great train, poor test", "Bias vs variance", "k-fold cross-validation", "Test set used once", "Regularize or add data", "Watch for drift"]
    },
    {
      id: 'evaluation-metrics', title: 'Evaluation Metrics: Precision, Recall, ROC', tags: ['ml', 'sec'],
      chain: ["Accuracy can lie", "Confusion matrix", "Precision: how many alerts were real", "Recall: how many real ones were caught", "ROC and AUC show the trade-off"],
      blurb: 'Okay, so a model that says "no fraud" every single time is 99% accurate and completely useless. Accuracy is a liar. Better scoreboards exist.',
      detail: `Okay, so accuracy is the pretty-but-fake friend. Here is who to trust instead.

<strong>Confusion matrix</strong> for a yes/no problem (it is called that because it shows exactly how your model got confused):
• <strong>TP</strong> (true positive): flagged and really bad. Nice catch.
• <strong>FP</strong> (false positive): flagged but fine. (False alarm. Boy who cried wolf.)
• <strong>FN</strong> (false negative): missed a real one. The scary one.
• <strong>TN</strong>: correctly ignored.

<strong>Metrics</strong>
• <strong>Accuracy</strong> = (TP + TN) / all. Misleading with imbalance.
• <strong>Precision</strong> = TP / (TP + FP): "when it cries wolf, how often is there a wolf?"
• <strong>Recall (sensitivity, TPR)</strong> = TP / (TP + FN): "of all the wolves, how many did we catch?"
• <strong>Specificity</strong> = TN / (TN + FP). <strong>False positive rate</strong> = FP / (FP + TN).
• <strong>F1</strong> = 2 x precision x recall / (precision + recall). A balance between the two rivals.
• <strong>ROC curve</strong>: TPR versus FPR as the threshold changes. <strong>AUC</strong> = area under it: 0.5 is random guessing, 1.0 is perfect.
• <strong>PR curve</strong> (precision vs recall): better for rare positives.
• Regression metrics: MAE, RMSE, R squared.

<strong>Worked example (security), the juicy one</strong>: 1,000,000 events, 100 are real attacks. A detector catches 90 (TP = 90, FN = 10) and wrongly flags 9,910 normal events (FP = 9,910).
• Recall = 90 / 100 = <strong>90%</strong> (great).
• Precision = 90 / (90 + 9,910) = <strong>0.9%</strong> (awful: analysts face 111 false alarms per real one).
• Accuracy = (90 + 989,990) / 1,000,000 = <strong>99%</strong> (looks fantastic! Total liar!).
This is the <strong>base rate effect</strong> from Bayes (Math course): when the real thing is rare, even a good detector is noisy as heck.

<strong>Choosing the threshold by cost</strong>
• Cancer screening or critical malware: high recall (miss nothing), accept the false alarms.
• Account-lockout or auto-blocking: high precision (do not hurt innocent users).
• Set the threshold using the cost of FP versus FN.

<strong>Multi-class</strong>: macro (average per class) and micro averages, per-class confusion matrix.

<strong>BCI note</strong>: for a 2-class motor imagery task, chance is 50%, and with few test trials an accuracy of 60 to 65% may not be significant. Use confidence intervals or permutation tests before you brag.

<strong>Calibration</strong>: do predicted probabilities match reality (70% means 7 in 10)? Matters when decisions use the probabilities.

<strong>Always report</strong>: the metric, the dataset size, the baseline, and the uncertainty.`,
      memory: 'Precision: of the alarms I raised, how many were real? Recall: of the real problems, how many did I raise? You usually cannot max both.',
      examTip: 'With rare events, ignore accuracy and look at precision and recall. A 99% accurate detector can be 99% false alarms.',
      facts: ["Precision = TP/(TP+FP)", "Recall = TP/(TP+FN)", "F1 balances both", "AUC 0.5 = random", "Accuracy misleads with imbalance", "Base rate drives false alarms"]
    },
    {
      id: 'unsupervised-pca-anomaly', title: 'Clustering, PCA and Anomaly Detection', tags: ['ml', 'sec'],
      chain: ["No labels, find structure", "k-means groups points", "PCA compresses dimensions", "Normal is the baseline", "Far from normal = suspicious"],
      blurb: 'Okay, so nobody labeled your data. No problem. You can still ask the machine: what groups exist, what matters most, and who is acting weird?',
      detail: `Okay, so this is the "no teacher, figure it out yourself" corner of ML. Let's go.

<strong>Clustering (finding the cliques)</strong>
• <strong>k-means</strong>: choose k, place k centers, assign each point to the nearest center, move centers to the mean of their points, repeat. Needs scaled features. Assumes round clusters of similar size. Choose k with the elbow method or silhouette score.
• <strong>Hierarchical clustering</strong>: builds a tree of merges (dendrogram). Basically a family tree of who hangs out with whom.
• <strong>DBSCAN</strong>: density-based, finds arbitrary shapes and flags noise points. It spots the loners.
• <strong>Gaussian mixture models</strong>: soft, probabilistic clusters. "You are 70% in this clique and 30% in that one."
Uses: group malware samples by behavior, segment users, find types of EEG patterns, group similar alerts.

<strong>PCA (principal component analysis), the CliffsNotes machine</strong>
• Finds new axes (<strong>principal components</strong>) along which the data varies most. They are the <strong>eigenvectors of the covariance matrix</strong> (Math course), ranked by eigenvalue (variance explained).
• Keep the top few components to <strong>compress</strong> data, remove noise, visualize in 2D, or fight the curse of dimensionality.
• Example: 1,000 gene expression values per sample reduced to 10 components capturing 80% of the variance. Ten numbers telling most of the story.
• Components are mixtures of original features, so they are less interpretable. Scale features first.
• <strong>t-SNE and UMAP</strong>: non-linear visualization of clusters (do not read distances too literally, they are pretty but a little dramatic).

<strong>Anomaly detection (very relevant to security), spotting the weirdo</strong>
• Learn what <em>normal</em> looks like. Flag data that deviates.
• <strong>Statistical</strong>: z-score beyond 3 SD, IQR rule.
• <strong>Isolation Forest</strong>: random splits isolate odd points quickly. Weird ones are easy to separate from the crowd.
• <strong>One-class SVM</strong>, <strong>autoencoders</strong> (a network trained to reconstruct normal data, so a large reconstruction error = anomaly), <strong>clustering distance</strong>, <strong>local outlier factor</strong>.
• Applications: intrusion detection, fraud, insider threats (UEBA), failing sensors, EEG artifact detection, log analysis.

<strong>Challenges (the plot thickens)</strong>
• <strong>Defining normal</strong>: behavior changes (new software, seasonal peaks). Update baselines.
• <strong>False positives</strong>: unusual does not mean malicious. Triage and feedback loops.
• <strong>Adversaries adapt</strong>: attackers blend in slowly ("low and slow") or poison the baseline.
• <strong>Evaluation</strong> is hard without labels: use injected test anomalies, expert review, and incident post-mortems.

<strong>Practical tips</strong>: combine features that capture behavior (volume, time, destination rarity, sequence), keep the explanation (why was this flagged?), and let analysts mark results to improve the system.

<strong>Combine with rules</strong>: simple rules catch known bad, anomaly detection catches the unusual unknown. Best friends, honestly.`,
      memory: 'Clustering = sorting a pile of photos into piles without being told the categories. Anomaly detection = spotting the photo that does not belong in any pile.',
      examTip: 'Unusual is not the same as malicious. Anomaly detectors produce leads, not verdicts. Pair them with context and analyst feedback.',
      facts: ["k-means needs k and scaling", "DBSCAN finds odd shapes and noise", "PCA = eigenvectors of covariance", "Isolation Forest isolates outliers", "Autoencoder error flags anomalies", "Baselines drift over time"]
    },
    {
      id: 'deep-architectures', title: 'Deep Learning Architectures: CNN, RNN, Transformers', tags: ['ml'],
      chain: ["CNNs see local patterns", "RNNs handle sequences", "Transformers use attention", "Transfer learning reuses knowledge", "Choose by data type"],
      blurb: 'Okay, so different data shapes need different network designs. Pictures, sequences and text each got their own breakthrough, and each one has a very different personality.',
      detail: `Okay, so deep learning has a few big celebrity architectures. Here is who is who.

<strong>Convolutional neural networks (CNNs)</strong>: the picture people. For images and other grid-like data (and spectrograms, EEG time-frequency maps).
• <strong>Convolution</strong>: small filters slide across the input detecting local patterns (edges, then textures, then shapes). Weights are shared, so far fewer parameters than a dense layer.
• <strong>Pooling</strong> shrinks the size. Stacked layers build a hierarchy. Used for image classification, object detection, medical imaging, malware images, 1D CNNs for signals.
• Famous: AlexNet (the 2012 breakthrough that started the hype), ResNet.

<strong>Recurrent neural networks (RNNs, LSTMs, GRUs)</strong>: the sequence people. They process data one step at a time, keeping a hidden state as memory. Used for time series, speech, older language models. The catch: hard to train on long sequences (vanishing gradients, the memory fades like a bad rumor passed down the line), slow (sequential), and largely replaced by transformers for language.

<strong>Transformers</strong> (2017, "Attention Is All You Need"): the new celebrities. They rely on <strong>self-attention</strong>, letting every position look at every other position in parallel. Everyone in the room hears everyone at once.
• Scale well with data and compute. Power LLMs, translation, vision transformers (ViT), speech, protein models (AlphaFold uses attention-based ideas), code models.
• Cost grows with sequence length squared (without tricks). Big rooms get expensive.

<strong>Autoencoders</strong>: compress then reconstruct. Used for anomaly detection and denoising. <strong>VAEs, GANs and diffusion models</strong>: generate images and audio.

<strong>Graph neural networks</strong>: for molecules, networks, social graphs. Literally made for gossip networks.

<strong>Transfer learning and fine-tuning</strong>: start from a model pre-trained on a huge dataset, and adapt it to your small dataset. Often the best path when data is scarce (images, text). Freeze early layers, train the last ones. Borrow a genius's education instead of starting from kindergarten.

<strong>Self-supervised pre-training</strong> (predict masked words or patches) uses unlabeled data.

<strong>Practical advice</strong>
• Tabular data: gradient boosting often wins.
• Images: CNN or ViT with transfer learning.
• Text: pre-trained transformer, or an LLM through an API.
• Signals (EEG, audio): classical features plus a simple model first. Try 1D CNN or EEGNet-style networks when you have enough data.
• Check compute: GPU memory, training time, inference latency (on-device may need <strong>quantization</strong> and pruning).

<strong>Data hunger</strong>: deep models are greedy and need lots of data. With hundreds of samples, simpler models usually win.

<strong>Security angle</strong>: adversarial examples (tiny crafted changes that fool a model), model stealing, backdoored pre-trained models. Use trusted sources and verify.`,
      memory: 'CNN = a magnifying glass sliding over the picture. RNN = reading word by word with a short memory. Transformer = reading the whole page at once and noticing which words relate.',
      examTip: 'Transfer learning is the default move for small datasets: reuse a model pre-trained on a big one instead of training from scratch.',
      facts: ["CNN: images, local patterns", "RNN/LSTM: sequences", "Transformer: attention, parallel", "Autoencoders for anomalies", "Transfer learning with small data", "Gradient boosting still wins on tables"]
    },
    {
      id: 'ml-security-bci', title: 'ML for Security and BCI, and Attacks on ML', tags: ['ml', 'sec'],
      chain: ["ML finds patterns in security data", "Adversaries fool models", "Poisoning corrupts training", "BCI uses ML on brain signals", "Drift and honesty matter"],
      blurb: 'Okay, so machine learning defends networks and decodes brainwaves. Plot twist: it can also be attacked, tricked and misled, so build it with a defender\'s mindset.',
      detail: `Okay, so here is where ML meets security and brains. And the juicy part is that the models themselves are targets.

<strong>ML in security (defense)</strong>
• <strong>Spam and phishing detection</strong> (text and URL features).
• <strong>Malware classification</strong> (static features, API call sequences, behavior).
• <strong>Intrusion and anomaly detection</strong> on network flows and logs.
• <strong>User and entity behavior analytics</strong>.
• <strong>Fraud detection</strong>, <strong>bot detection</strong>.
• <strong>Alert triage and prioritization</strong>, SOC assistants (LLMs).
• <strong>Vulnerability prediction</strong>, code scanning.
Reality check: base rates (Bayes), concept drift, and alert fatigue make deployment way harder than the lab results suggest. Pair ML with rules and human review.

<strong>Attacks on ML systems</strong> (know them so you can defend against them, and only test on systems you own or are authorized to assess)
• <strong>Evasion (adversarial examples)</strong>: small, deliberate input changes that cause misclassification (a few pixels changed, malware padded with harmless bytes). The model gets catfished. Defenses: adversarial training, input preprocessing, ensembles, monitoring. No perfect fix.
• <strong>Data poisoning</strong>: an attacker injects bad training data (or labels) to shift behavior or add a backdoor trigger. Slipping lies into the model's education. Defenses: data provenance, validation, outlier checks, limit who can add data.
• <strong>Model extraction</strong>: copy a model by querying it. <strong>Membership inference</strong> and <strong>model inversion</strong>: learn about the training data (the model spills secrets it should not). Defenses: rate limits, output restrictions, differential privacy.
• <strong>Supply chain</strong>: trojaned pre-trained models or datasets. Verify sources, hashes and file formats.
• Frameworks: <strong>MITRE ATLAS</strong> (adversarial threat landscape for AI systems), NIST AI RMF, OWASP ML and LLM Top 10.

<strong>ML for BCI (Neuro course tie-in)</strong>
• Pipeline: filter, epoch, features (band power, CSP), classifier (LDA, SVM, riemannian methods, small CNNs like EEGNet), cross-validation by session.
• <strong>Small data</strong>: tens to hundreds of trials. Prefer simple, regularized models.
• <strong>Non-stationarity</strong>: EEG changes across sessions and days (fatigue, electrode placement, mood). The brain is moody. Needs recalibration, adaptive classifiers, domain adaptation.
• <strong>Subject variability</strong>: models trained on others rarely work well on a new person without calibration.
• <strong>Leakage risk</strong>: trials close in time are correlated, so random splits overstate accuracy. Split by session or block.
• <strong>Honest reporting</strong>: chance level, confidence intervals, number of trials, and ITR.
• <strong>Privacy</strong>: neural data is super sensitive. Protect recordings and models.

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
      blurb: 'Okay, so the analyst sprints toward the fire with a hose. The engineer installs the sprinklers. The architect is the quiet genius who designed the building so fires are rarer and cheaper when they happen. Plot twist: they also have to convince everyone to pay for it.',
      detail: `Okay, so a <strong>security architect</strong> is the person who designs the overall security structure of systems, networks, applications and cloud environments, and makes it line up with business goals and risk. Think of them as the building designer of the security world. Everyone else is busy in the rooms. The architect is looking at the floor plan.

<strong>What they actually do all day (the tea)</strong>
• Create <strong>reference architectures</strong> and standards, which are just fancy words for "the approved blueprint" (secure network zones, identity, logging, encryption, cloud landing zones).
• Run <strong>design reviews</strong> and <strong>threat modeling</strong> for new projects. Translation: they ask "how would a villain wreck this?" before anyone writes code.
• Choose and glue together security tech (IAM, SIEM, EDR, WAF, key management).
• Define <strong>security requirements</strong> and acceptance criteria, so projects know what "done" means.
• Map controls to frameworks and regulations (NIST, ISO 27001, PCI, GDPR). Paperwork, but the juicy kind.
• Advise on <strong>risk trade-offs</strong> and exceptions. Yes, people will beg for exceptions.
• Mentor engineers, then turn around and talk to executives. Two languages, one person.
• Plan <strong>roadmaps</strong>: what to fix first, with budget and effort attached.

<strong>The skill stack</strong>
• <strong>Technical breadth</strong>: networking, operating systems, cloud, identity, cryptography, application security, DevOps. You need to be able to sit at every table.
• <strong>Depth</strong> in at least one area, so you are not just a tourist.
• <strong>Risk thinking</strong> and business understanding. Money talks.
• <strong>Communication</strong>: diagrams, writing, negotiation, explaining "no" and "yes, if". Honestly the underrated superpower.
• <strong>Systems thinking</strong>: failure modes, dependencies, human factors. Everything is connected, and everything is gossiping with everything else.

<strong>The typical career path</strong>
1. IT support / help desk (learn how things actually break, and they break in hilarious ways).
2. Network or system administrator (Network+, Security+).
3. Security analyst / SOC (watch attacks happen live, front row seats).
4. Security engineer (build and automate controls), pentester or cloud engineer.
5. Senior engineer, then <strong>architect</strong> (often 7 to 10+ years in total, but it varies).
6. Further: principal architect, CISO, consulting.

<strong>Certifications that often show up</strong>: Security+, CySA+, CISSP, CCSP, cloud security certs (AWS/Azure/GCP), SABSA, TOGAF (enterprise architecture), CISM. Plot twist: experience and demonstrated work matter more than any single cert.

<strong>Build a portfolio</strong>: lab designs with diagrams, threat models of sample apps, write-ups, open-source contributions, a documented home lab with segmentation and monitoring. Show, do not just tell.

<strong>Daily reality</strong>: meetings, documents, reviews, whiteboards, and saying "it depends" a lot, then explaining on what. Not glamorous. Very powerful.

<strong>Habits that help</strong>: read breach post-mortems (the best gossip in the industry), study how big companies design (zero trust papers, cloud well-architected frameworks), keep notes, learn to draw clearly.

<strong>Ethics</strong>: protect users and the public interest, and speak up on risks, even when inconvenient. Especially when inconvenient.

The rest of this section teaches the toolkit architects use. Buckle up.`,
      memory: 'Analyst = firefighter, engineer = sprinkler installer, architect = the person who designs the building so it burns less. All three need to talk to each other, because the group chat is where the real saves happen.',
      examTip: 'Architects win by explaining trade-offs, not by being the department of "no". "Here are three options, their risks, costs and my recommendation" is the format. Bring the menu, not the veto.',
      facts: ["Designs secure systems", "Threat modeling and design reviews", "Needs breadth plus depth", "Path: help desk to analyst to engineer to architect", "Certs: Security+, CISSP, CCSP, SABSA", "Communication is a core skill"]
    },
    {
      id: 'security-frameworks', title: 'Security Frameworks: NIST, ISO, CIS and ATT&CK', tags: ['arch', 'sec'],
      chain: ["Frameworks give a shared language", "NIST CSF 2.0: six functions", "ISO 27001: a management system", "CIS Controls: prioritized actions", "ATT&CK: attacker behaviors"],
      blurb: 'Okay, so you do not have to invent security from scratch. Smart people already wrote down decades of hard lessons. The real flex is knowing which framework answers which question.',
      detail: `Okay, so frameworks are basically the group of friends who have all been through the breakup already and wrote down what went wrong. Let us meet them.

<strong>NIST Cybersecurity Framework (CSF) 2.0</strong> (released 2024): outcome-based and voluntary. Six functions:
• <strong>Govern</strong> (the new kid in 2.0: strategy, roles, policy, supply chain, risk management). Plot twist: leadership finally got its own seat.
• <strong>Identify</strong> (assets, risk), <strong>Protect</strong>, <strong>Detect</strong>, <strong>Respond</strong>, <strong>Recover</strong>.
Plus <strong>Profiles</strong> (current vs target, "where we are" vs "where we want to be") and <strong>Tiers</strong> (maturity levels). Executives love this one because it fits on a slide.

<strong>NIST SP 800-53</strong>: a huge catalog of security and privacy controls (used by US government, FedRAMP). Its cousins: <strong>NIST SP 800-61</strong> incident handling, <strong>800-63</strong> digital identity, <strong>800-207</strong> zero trust, <strong>800-115</strong> testing, <strong>800-88</strong> media sanitization, and the <strong>NIST AI RMF</strong>. NIST has a number for everything.

<strong>ISO/IEC 27001</strong>: the requirements for an <strong>Information Security Management System (ISMS)</strong>, which is a fancy way of saying "a repeatable way to manage security". Auditors can certify you, so you get a shiny badge. <strong>ISO 27002</strong> is the control guidance (Annex A). It runs on a Plan-Do-Check-Act cycle, with a risk assessment and a statement of applicability.

<strong>CIS Critical Security Controls</strong>: 18 prioritized safeguards (inventory, secure configuration, access control, vulnerability management, logging, email/web protections, data recovery, incident response...). It is the practical to-do list. <strong>Implementation Groups (IG1 to IG3)</strong> scale it to your organization size, so a tiny team is not asked to act like a bank. <strong>CIS Benchmarks</strong> are hardening guides for specific systems.

<strong>MITRE ATT&CK</strong>: the knowledge base of adversary tactics and techniques (see the Offensive section). It is basically the attacker's gossip diary, and defenders use it for detection engineering and threat-informed defense. <strong>MITRE D3FEND</strong> is the defensive counterpart. <strong>ATLAS</strong> covers AI threats.

<strong>OWASP</strong>: ASVS, SAMM (software assurance maturity), Top 10 lists.

<strong>Cloud</strong>: CSA Cloud Controls Matrix, AWS/Azure/GCP Well-Architected security pillars, vendor benchmarks.

<strong>Compliance regimes</strong> (the ones with real consequences): PCI DSS (cards), HIPAA (health), SOC 2 (service providers' trust criteria), GDPR, NIS2, DORA (EU financial sector), SOX, FedRAMP.

<strong>Enterprise architecture frameworks</strong>: <strong>SABSA</strong> (security-focused, business-driven), <strong>TOGAF</strong> (general enterprise architecture), Zachman.

<strong>How to choose (the cheat sheet)</strong>
• Need a common language and board-level view: <strong>NIST CSF</strong>.
• Need an auditable certificate for customers: <strong>ISO 27001</strong> or SOC 2.
• Need a practical to-do list for a small team: <strong>CIS Controls IG1</strong>.
• Building detections and testing defenses: <strong>ATT&CK</strong>.
• Handling cards/health data: PCI DSS/HIPAA.

<strong>Mapping</strong>: most controls show up in several frameworks, because they are all gossiping about the same threats. Build one control set and map it to many (a crosswalk), so you avoid duplicate work.

<strong>Warning, real talk</strong>: frameworks are tools, not goals. Checkbox compliance without real risk reduction is "security theater", all costume and no plot.

<strong>Practice</strong>: take a small business or your home lab and do a mini assessment against CIS IG1.`,
      memory: 'CSF = the map for executives (six functions: Govern, Identify, Protect, Detect, Respond, Recover). CIS = the to-do list. ISO 27001 = the certified management system with the badge. ATT&CK = the attacker playbook leaked on purpose.',
      examTip: 'NIST CSF 2.0 added a sixth function, Govern. Knowing all six names in order is an easy exam and interview win. Govern walked in late and sat at the head of the table.',
      facts: ["CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover", "ISO 27001 = ISMS", "CIS Controls: 18, with IG1 to IG3", "800-53 = control catalog", "ATT&CK = adversary behaviors", "Frameworks are tools, not goals"]
    },
    {
      id: 'threat-modeling', title: 'Threat Modeling: STRIDE and Data Flow Diagrams', tags: ['arch', 'sec'],
      chain: ["What are we building?", "What can go wrong?", "What will we do about it?", "Did we do a good job?", "Do it early and repeat"],
      blurb: 'Okay, so here is the cheapest security work you will ever do: sketch the system on a whiteboard and ask how a villain would abuse each part, before a single line of code exists. Cheap, fast, and weirdly fun.',
      detail: `Okay, so threat modeling is basically a murder-mystery dinner for your own system. Everybody sits around the whiteboard and asks "who could do what to whom?" before anything is built. Maximum drama, minimum cost.

<strong>The four questions</strong> (Adam Shostack):
1. <strong>What are we working on?</strong> Model the system.
2. <strong>What can go wrong?</strong> Find threats. This is the gossip round.
3. <strong>What are we going to do about it?</strong> Mitigate, accept, transfer, avoid.
4. <strong>Did we do a good enough job?</strong> Validate.

<strong>Step 1: Draw a data flow diagram (DFD)</strong>
• <strong>External entities</strong> (users, other systems), <strong>processes</strong> (code), <strong>data stores</strong> (databases), <strong>data flows</strong> (arrows). Four shapes, that is the whole cast.
• <strong>Trust boundaries</strong>: lines where the trust level changes (internet to server, app to database, user to admin). Here is the juicy part: <strong>most threats appear where data crosses a trust boundary.</strong> The border crossing is where the sketchy stuff happens.

<strong>Step 2: STRIDE</strong> (threat categories, and each one violates a security property):
• <strong>S</strong>poofing (pretending to be someone or something) violates <strong>authentication</strong>. The identity thief.
• <strong>T</strong>ampering (changing data) violates <strong>integrity</strong>. The sneaky editor.
• <strong>R</strong>epudiation (denying an action) violates <strong>non-repudiation</strong>. The "it was not me" kid.
• <strong>I</strong>nformation disclosure (leaks) violates <strong>confidentiality</strong>. The blabbermouth.
• <strong>D</strong>enial of service violates <strong>availability</strong>. The one who blocks the door.
• <strong>E</strong>levation of privilege violates <strong>authorization</strong>. The intern who somehow became admin.
For each DFD element, ask which STRIDE categories apply.

<strong>Step 3: Mitigations (fight each villain)</strong>
• Spoofing: strong authentication, MFA, certificates.
• Tampering: integrity checks, signatures, access control, TLS.
• Repudiation: audit logs, signed actions, time sync.
• Information disclosure: encryption, access control, minimize data.
• DoS: rate limits, redundancy, scaling, quotas.
• Elevation: least privilege, input validation, sandboxing.

<strong>Rating risk</strong>: DREAD (older), CVSS, or simple likelihood x impact. Then prioritize, because you cannot fix every rumor at once.

<strong>Other methods</strong>: <strong>PASTA</strong> (risk-centric, seven stages), <strong>LINDDUN</strong> (privacy threats), <strong>attack trees</strong> (the attacker's goal at the root, ways to achieve it as branches), <strong>kill chain / ATT&CK</strong> mapping, <strong>abuse cases</strong>.

<strong>Example: a BCI headband app</strong>
• The cast: headband (BLE), phone app, cloud storage.
• Trust boundaries: headband to phone, phone to cloud.
• The drama: Spoofing, a fake headband pairs with the app. Tampering, modified signal data. Information disclosure, brain data intercepted over BLE or leaked from the cloud (yikes, that is the most private data there is). DoS, draining the battery by repeated connections. Elevation, the app obtains excessive permissions.
• The fixes: BLE pairing with authentication and encryption, signed firmware, encrypted storage, minimal cloud data, rate limiting.

<strong>Tools</strong>: whiteboard, draw.io, OWASP Threat Dragon, Microsoft Threat Modeling Tool, IriusRisk.

<strong>Habits</strong>: involve developers, keep sessions short (60 to 90 minutes), record threats as tickets, revisit when the design changes, and keep the model in version control.`,
      memory: 'STRIDE: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege. Six villains, and each one attacks exactly one security property.',
      examTip: 'Look for trust boundaries first. Every arrow that crosses one deserves a STRIDE check. That border crossing is where most real flaws hide.',
      facts: ["4 questions: build, wrong, do, verify", "DFD with trust boundaries", "STRIDE categories", "Mitigate by category", "PASTA, LINDDUN, attack trees", "Model early and revisit"]
    },
    {
      id: 'secure-design-principles', title: 'Secure Design Principles', tags: ['arch'],
      chain: ["Least privilege", "Separation of duties", "Fail securely", "Keep it simple", "Do not trust, always check"],
      blurb: 'Okay, so these are the timeless rules good designers follow. Plot twist: many were written in 1975 and they still roast modern cloud, AI and wearable designs just fine.',
      detail: `Okay, so these are the house rules of secure design. Saltzer and Schroeder wrote the classic version in 1975, and people have been adding to the list ever since. Plot twist: bad designs in 2025 break the same rules from 1975.

1. <strong>Least privilege</strong>: minimum access for the minimum time. Do not hand out the master key when a room key will do.
2. <strong>Separation of duties</strong>: no single person or component controls a critical process end to end. Two people to open the vault.
3. <strong>Defense in depth</strong>: multiple independent layers. If one layer gossips, the next one stays quiet.
4. <strong>Fail-safe defaults / fail securely</strong>: deny by default, and when something breaks, fail into a safe state (error handling must not skip checks). A crashed door should lock, not swing open.
5. <strong>Economy of mechanism (keep it simple)</strong>: complexity breeds bugs. Smaller, simpler components are easier to verify. Fewer moving parts, fewer scandals.
6. <strong>Complete mediation</strong>: check authorization on EVERY access, not just the first one. (Do not cache permissions blindly. People get fired between Monday and Tuesday.)
7. <strong>Open design</strong> (Kerckhoffs): security should not depend on a secret design. The key is secret, the algorithm is not.
8. <strong>Least common mechanism</strong>: avoid shared components that create unexpected channels between users. Shared things leak.
9. <strong>Psychological acceptability</strong>: security must be usable, or people will bypass it. Humans take shortcuts, always.
10. <strong>Zero trust / never trust input</strong>: validate everything at boundaries.
11. <strong>Minimize attack surface</strong>: fewer features, ports, privileges, dependencies. Fewer doors to guard.
12. <strong>Secure by default, secure by design</strong>: safe settings out of the box (no default passwords).
13. <strong>Compartmentalization / isolation</strong>: limit the blast radius (containers, VMs, segmentation). Gossip stays in one room.
14. <strong>Auditability / accountability</strong>: log meaningful actions, so you can find out who did it.
15. <strong>Privacy by design</strong>: collect little, keep briefly, protect strongly.
16. <strong>Assume breach</strong>: plan detection and recovery. Someone will get in eventually.

<strong>Applying it to a real case: a wearable biosignal device</strong>
• Least privilege: the app only requests Bluetooth, not your contacts. Nosy apps get no snacks.
• Fail secure: if the signature check on firmware fails, refuse the update.
• Minimize surface: only expose the services needed, disable debug ports in production.
• Open design: standard, reviewed crypto, no home-made ciphers.
• Privacy by design: process EEG on the device when possible, upload only aggregates with consent.
• Secure by default: unique per-device keys, no shared default PIN.

<strong>Anti-patterns (the red flags)</strong>: security through obscurity, hardcoded secrets, one shared admin account, "we will add security later", unbounded trust of internal networks, implicit allow rules, giant monolithic components with all privileges.

<strong>Trade-offs</strong>: security vs usability vs cost vs speed. Pick your poison on purpose, and document decisions and risk acceptance.

<strong>Usable security</strong>: put friction at the right places (step-up authentication for risky actions), and none elsewhere.

<strong>Checklist for design reviews</strong>: what is the most sensitive asset? who can touch it? what fails if X is compromised? what is logged? how do we recover?`,
      memory: 'Least privilege, deny by default, keep it simple, check every time, assume breach. If a design breaks four of those five, rewrite it, no tears.',
      examTip: 'When two designs both "work", pick the one with the smaller attack surface and fewer privileges. Simplicity is a security feature, and the boring design wins.',
      facts: ["Least privilege", "Fail-safe defaults", "Complete mediation", "Open design (Kerckhoffs)", "Minimize attack surface", "Secure by default"]
    },
    {
      id: 'zero-trust-architecture', title: 'Zero Trust Architecture', tags: ['arch'],
      chain: ["Perimeter trust is gone", "Verify identity and device", "Authorize per request", "Microsegment", "Monitor continuously"],
      blurb: 'Okay, so goodbye castle-and-moat. With cloud apps, remote work and phones everywhere, where you are on the network tells you nothing about whether you are trustworthy. Trust issues, but make it architecture.',
      detail: `Okay, so <strong>zero trust</strong> (NIST SP 800-207) is the architecture with trust issues, and honestly it is right. The motto is "never trust, always verify". No implicit trust just because you are on the right network or own the device.

The old way: one big castle wall, and once you are inside, you roam free. Plot twist: the attacker only has to get in once, and then the whole castle is their buffet.

<strong>Core tenets</strong> (paraphrased)
1. All data sources and computing services count as <strong>resources</strong>.
2. All communication is <strong>secured</strong> regardless of network location.
3. Access is granted <strong>per session</strong> and per resource. No lifetime passes.
4. Access is decided by <strong>dynamic policy</strong>: identity, device health, location, behavior, data sensitivity.
5. The organization monitors <strong>device integrity and posture</strong>.
6. Authentication and authorization are <strong>strictly enforced</strong> before access, and re-evaluated. The bouncer keeps checking.
7. Collect telemetry to <strong>improve policy</strong>. Learn from the gossip.

<strong>The components (meet the cast)</strong>
• <strong>Policy Decision Point</strong> (engine + administrator) is the judge, and <strong>Policy Enforcement Point</strong> is the gate guard in front of the resource who does what the judge says.
• <strong>Identity provider</strong> with strong MFA (passkeys).
• <strong>Device trust</strong>: managed, patched, encrypted (MDM/EDR signals).
• <strong>Microsegmentation</strong> and software-defined perimeters. Tiny walled rooms instead of one giant hall.
• <strong>ZTNA</strong> (zero trust network access) instead of a broad VPN.
• <strong>Continuous monitoring</strong>, SIEM/XDR.
• <strong>Data-centric</strong> controls: classification, encryption, DLP.

<strong>The journey (practical steps)</strong>
1. Inventory assets, identities, data flows.
2. Strengthen identity: MFA, SSO, remove standing admin rights.
3. Device posture checks.
4. Protect the most critical apps first (the crown jewels).
5. Segment networks and restrict east-west traffic (server-to-server chatter inside the network).
6. Replace flat VPN access with per-app access.
7. Log, analyze and automate response.
8. Iterate. It is a program, not a product. Nobody can sell you a box of it.

<strong>Benefits</strong>: smaller blast radius, better visibility, fits cloud and remote work.
<strong>Challenges</strong>: legacy systems, cost, complexity, user friction, culture, incomplete inventories.

<strong>Zero trust for devices and IoT</strong>: every sensor or headband gets its own identity and certificate, minimal network access, signed updates, and anomaly monitoring.

<strong>Common mistakes</strong>: buying a "zero trust product" and stopping, ignoring identity hygiene, forgetting service accounts and machine-to-machine traffic, or not measuring.

<strong>Related</strong>: Google's BeyondCorp, CISA's Zero Trust Maturity Model (identity, devices, networks, applications, data pillars).

<strong>Exam angle</strong>: zero trust = continuous verification, least privilege, microsegmentation, assume breach.`,
      memory: 'Old model: a guard at the castle gate, free roaming inside. Zero trust: a guard at EVERY door inside, and the badge is checked each single time. Yes, even for the CEO.',
      examTip: 'Zero trust is an architecture and a mindset. If a question lists "implicit trust based on network location", that is exactly the thing zero trust removes.',
      facts: ["NIST SP 800-207", "Policy decision and enforcement points", "Per-session, per-resource access", "ZTNA replaces broad VPN", "Device posture matters", "It is a program, not a product"]
    },
    {
      id: 'cloud-security-architecture', title: 'Cloud Security Architecture', tags: ['arch', 'sec'],
      chain: ["Landing zone sets guardrails", "Identity is the perimeter", "Network design: private by default", "Encrypt and manage keys", "Log and automate"],
      blurb: 'Okay, so the goal is to design the cloud so that mistakes are hard to make and easy to spot. Because someone, at 2 a.m., will absolutely click the wrong button.',
      detail: `Okay, so the cloud is a party where anyone with a credit card can spin up a server. Cloud security architecture is the host making sure nobody sets the house on fire. The big idea: make the safe way the easy way.

<strong>Landing zone</strong>: a pre-built, governed cloud foundation with an account/subscription structure, networking, identity, logging and baseline policies. Teams build inside the guardrails, like bumper lanes at the bowling alley.

<strong>Account/organization structure</strong>
• Separate environments (prod, dev, test) and sensitive workloads into different accounts/subscriptions/projects. That is blast-radius control: if one room burns, the others do not.
• A central <strong>security/logging</strong> account that workloads cannot modify. The witness the criminals cannot bribe.
• <strong>Organization policies / SCPs</strong> that prevent dangerous actions (disable logging, create public buckets, use unapproved regions).

<strong>Identity</strong>
• Central identity provider with MFA and SSO. No long-lived access keys for humans. Use roles and short-lived credentials.
• Least-privilege IAM, permission boundaries, regular review (tools show unused permissions).
• Workload identity (roles for services) instead of embedded keys. Secrets live in a secrets manager.
• A break-glass admin account, sealed and monitored. Emergency use only, and everyone gets alerted when it is touched.

<strong>Network</strong>
• Private subnets for workloads. Public exposure only through controlled entry points (load balancers, WAF, API gateways, CDN).
• Security groups tight, no admin ports open to the internet. Private endpoints for platform services.
• Egress control and DNS filtering (watch what leaves, not just what arrives). Hub-and-spoke or transit gateway design with inspection.
• Segmentation between tiers.

<strong>Data</strong>
• Encrypt at rest and in transit. Customer-managed keys for sensitive data (KMS/HSM), key rotation and access separation.
• Block public access to storage by default, versioning, object lock for backups (ransomware resilience).
• Data classification tags with policy enforcement.

<strong>Detection and response</strong>
• Centralized logs (audit logs, flow logs, DNS logs) with alerts. Threat detection services. CSPM for drift and misconfigurations (the "who changed this?" detector).
• Playbooks and automated remediation (auto-revert a public bucket before anyone notices).

<strong>Workloads</strong>
• Hardened images, patching, container scanning, minimal base images, runtime protection, admission policies in Kubernetes.
• <strong>Infrastructure as Code</strong> with policy-as-code scanning before deploy. Immutable infrastructure: never patch a live server by hand, replace it.

<strong>Resilience</strong>: multi-AZ, tested backups, cross-region copies for critical data, runbooks.

<strong>Governance</strong>: tagging, cost visibility (plot twist: security issues sometimes show up as odd bills, like crypto-mining), compliance mapping, shared-responsibility documentation.

<strong>Multi-cloud</strong>: common identity and logging, consistent policy, but beware the complexity monster.

<strong>Common anti-patterns</strong>: one giant account, root keys in use, wide-open security groups, secrets in code, no central logging, manual console changes without tracking.

<strong>Design checklist</strong>: who can change what, how would we know, how would we recover, what is the blast radius.`,
      memory: 'Guardrails first (landing zone), identity as the new perimeter, private by default, encrypt everything, log everything, automate the repairs. Basically: lock the doors, label the boxes, and install the nanny cam.',
      examTip: 'Use short-lived role credentials and a secrets manager. Long-lived keys in code are the most frequent cause of cloud account takeovers. Never commit your keys, the internet reads everything.',
      facts: ["Landing zone with guardrails", "Separate accounts for environments", "Identity is the perimeter", "Private subnets by default", "Policy-as-code in CI", "Central immutable logging"]
    },
    {
      id: 'secure-sdlc-devsecops', title: 'Secure SDLC and DevSecOps', tags: ['arch', 'sec'],
      chain: ["Shift security left", "Threat model early", "Scan code, deps, images", "Protect the pipeline", "Monitor after release"],
      blurb: 'Okay, so fixing a bug in design costs a coffee. Fixing it in production costs a weekend and your dignity. Build security into the pipeline, not slapped onto the end like a sticker.',
      detail: `Okay, so the <strong>secure software development lifecycle (SSDLC)</strong> means putting security activities into every phase, not saving them for a panicked review the day before launch.
1. <strong>Requirements</strong>: security and privacy requirements, abuse cases (how would a villain misuse this feature?).
2. <strong>Design</strong>: threat modeling, secure patterns, architecture review.
3. <strong>Development</strong>: secure coding standards, peer review, IDE linting, secret scanning, training.
4. <strong>Testing</strong>: automated security tests, pentest.
5. <strong>Release/deploy</strong>: signed artifacts, hardened config, change control.
6. <strong>Operate</strong>: monitoring, patching, incident response, vulnerability management.
7. <strong>Retire</strong>: data disposal, decommission. Do not leave old servers lying around like exes' stuff.

<strong>DevSecOps</strong>: security automated into CI/CD, shared responsibility, fast feedback. The slogan is "shift left", meaning catch problems earlier on the timeline, when they are cheap.

<strong>Pipeline checks (the gossip squad on your code)</strong>
• <strong>Secrets scanning</strong> (pre-commit and in CI): API keys, passwords, tokens. If one leaks, revoke it immediately, no "maybe nobody saw".
• <strong>SAST</strong> (static analysis): finds code issues without running it (injection patterns, unsafe functions).
• <strong>SCA</strong> (software composition analysis): vulnerable dependencies and license risks. Dependabot, Renovate, Snyk, Trivy.
• <strong>DAST</strong>: tests the running app from outside (ZAP, Burp).
• <strong>IAST</strong>, <strong>fuzzing</strong> (throw weird garbage at the program and see what cracks).
• <strong>Container and image scanning</strong>, <strong>IaC scanning</strong> (Terraform, Kubernetes manifests).
• <strong>Unit/integration tests for security</strong> (authorization checks, input validation).
• <strong>Quality gates</strong>: fail the build on critical issues, with an exception process for the drama.

<strong>Software supply chain security</strong>
• <strong>SBOM</strong> (software bill of materials): the ingredients list of your software, so you can find out fast if you use a vulnerable component (Log4Shell, December 2021, hit countless products).
• <strong>Pin dependencies</strong>, use lock files, private registries, verify hashes/signatures.
• <strong>Provenance and signing</strong> (Sigstore, SLSA framework). Reproducible builds where possible.
• <strong>Protect CI/CD</strong>: least-privilege runners, short-lived credentials, protected branches, required reviews, no secrets in logs. Plot twist: attacks on build systems (SolarWinds, 2020) inject malware into trusted updates, so the poison arrives in a package everyone trusts.
• Typosquatting (fake packages with look-alike names) and dependency confusion in package managers.

<strong>Secure coding basics</strong>: validate input, encode output, parameterize queries, use vetted crypto libraries, handle errors safely, avoid hardcoded secrets, least privilege, memory-safe languages where possible. Use OWASP cheat sheets and ASVS.

<strong>Code review</strong>: a security checklist, plus a second pair of eyes for risky areas (auth, crypto, deserialization).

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
      blurb: 'Okay, so identity is the new perimeter. The people (and machines) who can do the most damage deserve the strongest protection. The VIPs of your network are also the juiciest targets.',
      detail: `Okay, so in a world with no castle wall, the thing that matters is <em>who you are</em>. Identity is the front door, the hallway and the vault. And the accounts with the most power are the ones every attacker is gossiping about.

<strong>Target architecture</strong>
• A single authoritative <strong>identity provider (IdP)</strong> (Entra ID, Okta, Google, Keycloak...) with HR as the source of truth for joiners/movers/leavers. HR knows who just got hired and who just got fired, so let them be the source.
• <strong>SSO + MFA</strong> for everything possible, phishing-resistant for admins and sensitive apps.
• <strong>Federation</strong> (SAML/OIDC) with SaaS and cloud providers. <strong>SCIM</strong> for automated provisioning, so accounts appear and vanish without a human typing them.
• <strong>Conditional access</strong>: decisions using user, device, location, risk.
• <strong>Machine identities</strong>: certificates, workload identity, short-lived tokens. Service accounts need owners and rotation. Yes, robots have identities too, and nobody remembers who made them.
• <strong>Customer identity (CIAM)</strong> kept separate from workforce identity.

<strong>Privileged access management (PAM)</strong>
• Inventory all <strong>privileged accounts</strong> (domain admins, root, cloud admins, database admins, service accounts, API keys).
• <strong>Separate</strong> admin accounts from everyday accounts. Your admin account should not be reading memes. <strong>Tiered administration</strong>: Tier 0 (identity systems) never logs in to lower-tier machines.
• <strong>Vault</strong> credentials, <strong>check-out</strong> with approval, <strong>rotate</strong> after use, <strong>record sessions</strong>. Like borrowing the vault key with a signature and a camera.
• <strong>Just-in-time (JIT)</strong> elevation, <strong>just-enough access</strong>, no standing admin rights. Power on loan, not on permanent display.
• <strong>Privileged access workstations</strong> for admin work.
• <strong>Break-glass</strong> accounts with alerts when used.
• <strong>Local admin password management</strong> (LAPS) so every machine has a unique password (this stops lateral movement with one shared password, the classic "one leaked key opens every door" disaster).

<strong>Governance</strong>
• <strong>Joiner-Mover-Leaver</strong> automation. Remove access promptly, because the ex-employee account is the party crasher.
• <strong>Access reviews / recertification</strong> by managers and owners at least quarterly for sensitive roles.
• <strong>Segregation of duties</strong> rules (conflicting permissions that one person should never hold together).
• <strong>Role design</strong>: roles mapped to jobs, not to individuals. Avoid role explosion.

<strong>Authentication strategy</strong>: passkeys/FIDO2 for staff, retire passwords and SMS where possible, protect recovery flows (the "forgot password" door is a favorite for attackers), monitor risky sign-ins.

<strong>Detect identity attacks (what the red flags look like)</strong>: impossible travel, MFA fatigue spikes (someone spamming approval prompts), new device + new location, abnormal token use, mass access to files, new admin role assignments, Kerberoasting patterns, golden/silver ticket indicators.

<strong>Cloud identity specifics</strong>: avoid root accounts, use roles and permission boundaries, review unused permissions, restrict who can create access keys, enforce MFA, protect federated trust relationships.

<strong>Measure</strong>: percent of accounts with MFA, number of standing admins, time to deprovision, stale accounts, privileged sessions recorded.

<strong>Biggest wins in order</strong>: MFA everywhere, remove standing admin, automate offboarding, centralize logging of identity events, protect the IdP itself like the crown jewel it is.`,
      memory: 'Admin keys: few, vaulted, time-limited, watched. A shared, permanent root password is a bomb with a long fuse, and everyone knows where the match is.',
      examTip: 'Compromise of the identity provider is a "game over" scenario for many organizations. Protect and monitor it more than anything else. It holds the keys to every other door.',
      facts: ["IdP + SSO + MFA", "JIT and no standing admin", "Vault and rotate privileged credentials", "LAPS for unique local admin passwords", "Joiner-mover-leaver automation", "Review access regularly"]
    },
    {
      id: 'resilient-risk-architecture', title: 'Risk-Driven Architecture and Resilience', tags: ['arch', 'sec'],
      chain: ["Know the crown jewels", "Business impact analysis", "Design controls to match risk", "Plan for failure", "Test with exercises"],
      blurb: 'Okay, so security spending should follow risk, not fear or fashion. And the best architectures assume something will break, then plan the comeback. Honest question: do you have a Plan B?',
      detail: `Okay, so here is the juicy truth: you cannot protect everything equally, and you should not try. Spend where the pain would be worst. And then rehearse the bad day, because a plan nobody practiced is just a hope in a nice font.

<strong>Start with the business</strong>
• What does the organization do, and what would hurt most if it stopped or leaked? Identify the <strong>crown jewels</strong> (key data, systems, processes).
• <strong>Business impact analysis (BIA)</strong>: for each process, the cost of downtime per hour, regulatory duties, dependencies, and <strong>RTO/RPO</strong> (how fast you must be back, and how much data you can afford to lose).

<strong>Threat-informed risk</strong>
• Who are the likely adversaries and what do they want (ransomware crews, fraudsters, insiders)?
• Map likely attack paths (ATT&CK) to your architecture. Where are the gaps?
• Rate risk with likelihood x impact (quantitative where possible: ALE, or FAIR methodology) and prioritize.
• Choose <strong>risk treatments</strong>: mitigate, transfer, avoid, accept, with owners and dates. Nobody gets to say "someone will handle it".

<strong>Control selection logic</strong>
• Preventive controls for the most likely and most damaging paths.
• Detective controls where prevention is not feasible.
• Corrective/recovery for what you cannot prevent.
• Balance cost: a 1,000,000 asset does not justify a 5,000,000 control. Do not buy a diamond lock for a shed.
• Prefer controls that reduce many risks at once (MFA, segmentation, patching, backups, logging). The overachievers of the control world.

<strong>Design for resilience</strong>
• Eliminate <strong>single points of failure</strong>. Redundancy at the right layer (zones, regions, providers).
• <strong>Graceful degradation</strong>: core functions keep working when parts fail.
• <strong>Immutable, offline backups</strong> and regularly tested restores. Plot twist: a backup you never tested is a rumor.
• <strong>Blast-radius limits</strong>: segmentation, separate accounts, rate limits, circuit breakers.
• <strong>Observability</strong>: logs, metrics, traces that make failures visible quickly.
• <strong>Runbooks</strong> and <strong>on-call</strong> that people actually know.
• <strong>Chaos engineering</strong> and failure drills (carefully, and in a controlled setting): practice failure before it happens.

<strong>Exercises</strong>
• <strong>Tabletop</strong>: a facilitated discussion of a scenario (ransomware on Friday evening). Who decides? Who calls whom? Where are the backups? It is amazing how many people discover they have no idea.
• <strong>Technical drills</strong>: restore tests, failover tests, red/purple team.
• Record gaps, assign actions, retest.

<strong>Metrics that matter</strong>
• Mean time to detect and respond. Backup restore success rate and time. Percent of critical assets with owners and monitoring. Patch latency for exploited vulnerabilities. Phishing report rate. Open high risks past due.
Avoid vanity metrics (number of blocked attacks). Big numbers, zero meaning.

<strong>Residual risk and exceptions</strong>: document who accepted what, why, and when it will be reviewed.

<strong>Roadmap thinking</strong>: Now (quick wins: MFA, patching, backups), Next (segmentation, logging, IAM cleanup), Later (zero trust maturity, automation).

<strong>Link to this suite</strong>: probability and expected value (Math), redundancy and majority voting (Acheron in BioChem course), and risk in a BCI wearable (privacy, safety). Everything in this course is gossiping with everything else.`,
      memory: 'Protect what matters most, in proportion to the risk, and rehearse the day it goes wrong. A plan nobody practiced is a hope with a title page.',
      examTip: 'Never present risk as a list of scary things. Present it as likelihood, impact, options and a recommendation tied to business goals. Fear is not a strategy.',
      facts: ["Crown jewels first", "BIA gives RTO and RPO", "Quantify risk where possible (ALE, FAIR)", "Remove single points of failure", "Tabletop exercises", "Metrics: detect, respond, restore"]
    },
    {
      id: 'security-communication-docs', title: 'Architecture Documentation and Communicating Risk', tags: ['arch'],
      chain: ["Draw the system clearly", "Record decisions", "Tailor to the audience", "Explain options and trade-offs", "Build a portfolio"],
      blurb: 'Okay, so an architect who cannot explain the design is just a person with opinions. Diagrams, decision records and clear writing are the real tools. Tell the story well, or nobody acts on it.',
      detail: `Okay, so here is the plot twist of the whole architect path: the best design in the world is worthless if nobody understands it. Your real job is storytelling with diagrams.

<strong>Diagrams that earn their keep</strong>
• <strong>Context diagram</strong>: the system and the outside world.
• <strong>Network/zone diagram</strong>: segments, firewalls, flows, trust boundaries.
• <strong>Data flow diagram</strong>: where sensitive data goes (and where it is stored/encrypted).
• <strong>Identity and access diagram</strong>: who can get to what.
• <strong>Sequence diagram</strong> for auth flows.
• <strong>Deployment diagram</strong> (cloud accounts, regions).
Use consistent symbols (C4 model, UML, ArchiMate), label protocols and ports, mark trust boundaries, show what is encrypted. Keep each diagram to one idea, readable in 30 seconds. If it takes longer, it is a puzzle, not a diagram.

<strong>Documents</strong>
• <strong>Architecture decision records (ADRs)</strong>: short notes with context, options considered, decision, consequences. Future teams will thank you, because nobody remembers why we picked that thing three years ago.
• <strong>Security requirements</strong> and <strong>control mappings</strong>.
• <strong>Threat model</strong> and <strong>risk register entries</strong>.
• <strong>Reference architectures</strong> and <strong>patterns</strong> (the paved road).
• <strong>Runbooks</strong> and <strong>standards</strong>.
• <strong>Exception requests</strong> with compensating controls and expiry dates. Exceptions should come with an expiry date, like milk.

<strong>Communicating with audiences (different rooms, different gossip)</strong>
• <strong>Executives/board</strong>: business impact in money, time, reputation, regulation. A few clear options, one recommendation. No jargon. Show trends and progress against a framework (like NIST CSF).
• <strong>Engineers</strong>: concrete requirements, examples, templates, and the why. Offer help and tooling, not only rules.
• <strong>Auditors</strong>: evidence, mapping to controls.
• <strong>Customers</strong>: honest, plain-language security overviews.

<strong>Risk communication formula</strong>: situation, risk (likelihood and impact), options (with cost/effort), recommendation, decision needed and by when.
Example: "Our customer database is reachable from the whole corporate network. A compromised laptop could expose 2 million records (impact: about 4 million in fines and notification costs). Option A: segment (3 weeks, medium cost). Option B: add monitoring only (1 week, low cost, detection but no prevention). I recommend A, with B as a bridge. Decision needed by the 15th."
See what happened there? Numbers, options, a recommendation and a deadline. That is how you get a yes.

<strong>Handling "no"</strong>: say "not like that, but here is a safe way to reach the goal". Be a partner, not a gatekeeper.

<strong>Soft skills</strong>: listen first, learn the business, build relationships, admit uncertainty, document agreements, follow up.

<strong>Portfolio ideas (to build and show)</strong>
• A diagrammed home-lab architecture with segmentation, SIEM and write-up.
• A threat model of an app (for example a BCI headband plus phone app plus cloud).
• A cloud landing zone design with IaC and policy-as-code.
• A small ADR set with trade-offs.
• Blog posts or talks explaining concepts simply (the gossip style works, obviously).
• Contributions to open-source security tools.

<strong>Continuing education</strong>: follow NIST, CISA, OWASP, vendor security blogs, breach reports (Verizon DBIR), threat reports, conferences (local BSides are friendly), and keep this course's Quick Reference handy.

<strong>Final thought</strong>: great security architecture is invisible when it works, and obvious when it is missing. Learn to make the safe path the easy path.`,
      memory: 'Draw it, decide it, explain it. If a diagram needs a legend longer than the diagram, it is too complicated, and nobody is reading it.',
      examTip: 'Lead with the decision you need, then the reasons. Executives read the first two lines and decide whether the rest matters, so make those two lines count.',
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
      blurb: 'Okay, so cryptography is the toolbox that turns the CIA triad into actual math. Four promises, a handful of building blocks, and one golden rule. Plot twist: the algorithm is NOT the secret. Everybody knows the recipe. Only the key stays hush-hush.',
      detail: `Okay, so here is the tea on what crypto actually promises you. Four things, and every tool in this section is chasing one of them.

<strong>What crypto provides</strong>
• <strong>Confidentiality</strong>: encryption. Nobody nosy gets to read it.
• <strong>Integrity</strong>: hashes, MACs, signatures. Somebody tampered? You will know.
• <strong>Authentication</strong>: MACs, signatures, certificates. Proof of who is actually talking.
• <strong>Non-repudiation</strong>: digital signatures. The signer cannot say "wasn't me" later. Caught red-handed.

<strong>Vocabulary (the cast of characters)</strong>
• <strong>Plaintext</strong>: the readable data, the juicy secret. <strong>Ciphertext</strong>: the scrambled output, looks like keyboard-smash. <strong>Cipher</strong>: the algorithm doing the scrambling. <strong>Key</strong>: the secret parameter. <strong>Encrypt/decrypt</strong>: scramble and unscramble.
• <strong>Symmetric</strong>: same key encrypts and decrypts. Fast, great for bulk data. Like a diary lock where everyone shares one key.
• <strong>Asymmetric</strong>: a public/private key pair. For key exchange and signatures. Like a mailbox: anyone can drop a letter in, only you have the key to open it.
• <strong>Hash</strong>: a one-way fingerprint. Easy to make, impossible to reverse.
• <strong>Nonce / IV</strong>: a number used once so identical messages produce different ciphertext. Otherwise the gossip repeats itself and people notice.
• <strong>Salt</strong>: random data added before hashing passwords.
• <strong>Key exchange</strong>: two strangers agreeing on a shared secret while shouting across a crowded room. Yes, that is possible. Wild.

<strong>Kerckhoffs's principle</strong> (1883): a system should stay secure even if everything about it except the key is public. So use standard, public, heavily reviewed algorithms. Thousands of nerds trying to break it for fun is the best security audit money cannot buy. <strong>Never invent your own crypto.</strong> Seriously. Everyone who tried regretted it.

<strong>Security strength</strong> is measured in <strong>bits</strong>: an n-bit key means about 2^n work for brute force. 128 bits (2^128, about 3.4 x 10^38) is infeasible to brute force. That is a number so big the universe runs out of time first. See the Math course for entropy and powers of two.

<strong>Kinds of attacks</strong> (how the drama starts): brute force, <strong>known-plaintext</strong>, <strong>chosen-plaintext</strong>, <strong>side channels</strong> (timing, power, cache, basically eavesdropping on the vibes), <strong>implementation flaws</strong> (the real-world favorite, the math is fine, the coder messed up), <strong>downgrade attacks</strong>, <strong>man-in-the-middle</strong>.

<strong>In practice</strong>: nearly everything uses a <strong>hybrid</strong> design. Asymmetric crypto agrees on a key, then symmetric crypto encrypts the data quickly. The slow fancy one makes the introduction, the fast one does the actual talking. That is HTTPS in one sentence.

<strong>Where crypto appears</strong>: HTTPS/TLS, Wi-Fi (WPA2/3), disk encryption, messaging (Signal), VPNs, password storage, software updates (signatures), cryptocurrencies, DNSSEC, SSH, email (PGP, S/MIME), code signing, tokens (JWT). Basically everywhere.

<strong>Rule of thumb</strong>: use well-known libraries (libsodium, OpenSSL, platform APIs), with safe defaults, and focus on key management.

<strong>Cryptography is not</strong> security by itself. Strong encryption with a weak password, stolen keys or a phished user is a steel door with the key under the mat.

<strong>Also called</strong>: cryptology = cryptography (making codes) + cryptanalysis (breaking them). The makers and the breakers, forever rivals.`,
      memory: 'Four promises: Hide it, Prove it is unchanged, Prove who sent it, Cannot deny it. The recipe is public gossip, only the key is the secret.',
      examTip: 'Kerckhoffs: the secret lives in the key. If a vendor brags that their algorithm is "secret and proprietary", that is a red flag, not a feature. Run.',
      facts: ["Confidentiality, integrity, authenticity, non-repudiation", "Symmetric vs asymmetric", "Kerckhoffs's principle", "128-bit keys are infeasible to brute force", "Hybrid encryption in practice", "Never roll your own crypto"]
    },
    {
      id: 'symmetric-aes', title: 'Symmetric Encryption and AES', tags: ['crypto'],
      chain: ["One shared key", "Block ciphers: AES", "128, 192 or 256-bit keys", "Modes decide safety", "GCM encrypts and authenticates"],
      blurb: 'Okay, so AES is the fast workhorse that secures nearly everything you do online. Plot twist: the cipher is rock solid. What gets people in trouble is the mode and nonce drama. Pick the wrong mode or reuse a nonce, and the whole thing falls apart.',
      detail: `<strong>Symmetric</strong> means the same key encrypts and decrypts. It is fast (hardware support, billions of bytes per second). The one big problem: how do two people share that key safely? Asymmetric key exchange solves that, and the next concept spills it.

<strong>AES (Advanced Encryption Standard)</strong>, chosen by NIST in 2001 (it started life as Rijndael, the underdog that won the contest):
• <strong>Block cipher</strong>: works on <strong>128-bit (16-byte) blocks</strong>. Think of it chewing data in 16-byte bites.
• Key sizes <strong>128, 192, 256</strong> bits. 10, 12, 14 rounds respectively (rounds are how many times it scrambles the scramble).
• No practical attack is known against full AES. AES-128 is fine for most uses, AES-256 for long-term and "post-quantum" margin.

<strong>Modes of operation</strong> (how to encrypt more than one block, and where the drama lives):
• <strong>ECB</strong>: encrypts each block separately. <strong>Never use.</strong> Identical plaintext blocks give identical ciphertext blocks, leaking patterns. The famous ECB penguin picture still shows the penguin. Encrypted, and you can still see the bird. Embarrassing.
• <strong>CBC</strong>: chains blocks together with a random IV. Needs padding, and does not authenticate, so it gets hit by padding-oracle attacks.
• <strong>CTR</strong>: turns AES into a stream cipher with a counter. Fast, needs unique nonces, no authentication.
• <strong>GCM</strong> (Galois/Counter Mode): <strong>authenticated encryption (AEAD)</strong>. It encrypts AND detects tampering with an authentication tag. <strong>The modern default</strong> (TLS 1.3, many APIs). <strong>Critical rule: never reuse a nonce with the same key.</strong> It can leak the key's authentication secrets and plaintext relationships. One slip and the tea is spilled.
• <strong>ChaCha20-Poly1305</strong>: another AEAD, fast in software, common on phones (also in TLS 1.3 and WireGuard).
• <strong>XTS</strong>: the one made for disk encryption.

<strong>Stream ciphers</strong>: encrypt byte by byte using a keystream (ChaCha20). RC4 is broken. Do not use. It is old news.

<strong>Old ciphers to avoid</strong>: DES (56-bit key, brute-forced in the 1990s), 3DES (deprecated), RC4, Blowfish for new designs. The has-beens.

<strong>Key and IV handling</strong>: generate keys with a cryptographically secure random generator. Store them in a KMS/HSM. Different keys for different purposes. Rotate them.

<strong>Why encryption alone is not enough</strong>: without authentication, an attacker can flip bits in the ciphertext and change the plaintext predictably. They cannot read it, but they can doctor it. Always use <strong>AEAD</strong> (GCM or ChaCha20-Poly1305).

<strong>Use</strong>: disk encryption (BitLocker, FileVault, LUKS), Wi-Fi (WPA2 CCMP is AES), TLS data, database encryption, file encryption tools.

<strong>Back-of-envelope</strong>: brute-forcing a 128-bit key at 10^12 guesses per second would need about 10^19 years, about a billion times the age of the universe. Good luck with that.

<strong>Code advice</strong>: use high-level libraries (libsodium's secretbox, Python's cryptography library Fernet/AESGCM) so you never touch modes and padding directly. Let the pros handle the drama.`,
      memory: 'AES is the standard lock. The mode is how you use the lock on a long message. ECB is a lock that leaves the same shape for the same data (gossip leaks, bad). GCM is lock plus tamper seal (good).',
      examTip: 'If you see "AES-ECB", something is wrong, side-eye it. If you see "AES-GCM" with a random unique nonce per message, that is the healthy default.',
      facts: ["AES: 128-bit blocks", "Keys 128/192/256 bits", "ECB leaks patterns", "GCM is authenticated", "Never reuse a nonce", "DES and RC4 are broken"]
    },
    {
      id: 'asymmetric-rsa-ecc', title: 'Asymmetric Crypto: RSA, ECC and Key Exchange', tags: ['crypto'],
      chain: ["Public key locks, private key unlocks", "RSA uses big primes", "ECC gets the same strength with smaller keys", "Diffie-Hellman agrees a secret", "Used for keys and signatures, not bulk data"],
      blurb: 'Okay, so two keys that are mathematically linked: hand one out to the whole world, guard the other with your life. Plot twist: this idea made the entire internet possible. Strangers can now share secrets without ever meeting.',
      detail: `<strong>Asymmetric (public-key)</strong> cryptography: a <strong>public key</strong> (shareable, post it on a billboard) and a <strong>private key</strong> (secret, tell no one).
• <strong>Encryption</strong>: encrypt with the recipient's public key, only their private key decrypts. Anyone can drop a letter in the mailbox, only you hold the key.
• <strong>Digital signatures</strong>: sign with your private key, anyone verifies with your public key. It flips the whole thing.
• Much slower than symmetric, so it only gets the small jobs: <strong>agreeing keys</strong> and <strong>signing</strong>. The diva that cannot carry heavy bags.

<strong>RSA</strong> (1977): its security comes from how hard it is to <strong>factor</strong> the product of two huge primes. Multiplying is easy, un-multiplying is a nightmare (see the toy example in the Math course).
• Key sizes: <strong>2048 bits</strong> minimum today, 3072 or 4096 for long-term.
• Must be used with proper padding (OAEP for encryption, PSS for signatures). "Textbook RSA" is insecure. Do not go out without padding.

<strong>Elliptic curve cryptography (ECC)</strong>: security from the <strong>elliptic curve discrete logarithm</strong> problem (a very mean puzzle about points on a curve).
• Much smaller keys for the same strength: <strong>256-bit ECC is about as strong as 3072-bit RSA</strong>. Faster, smaller certificates, perfect for phones and IoT. The slim, efficient cousin.
• Names to know: <strong>ECDSA</strong> and <strong>EdDSA (Ed25519)</strong> for signatures, <strong>ECDH / X25519</strong> for key exchange. Curves: P-256, Curve25519.

<strong>Diffie-Hellman (DH/ECDH)</strong> key exchange: two parties each generate secrets, swap public values, and both compute the same shared secret. An eavesdropper who sees the public values cannot. Magic? No, math. Used in TLS, SSH, VPNs, Signal.
• <strong>Ephemeral</strong> versions (DHE/ECDHE) give <strong>forward secrecy</strong>: brand new temporary keys per session, so stealing a server's long-term key later cannot decrypt recorded old traffic. Yesterday's gossip stays buried.
• Plain DH is unauthenticated: a man-in-the-middle can sit between you two and play both sides. Fix: authenticate the exchange with signatures/certificates.

<strong>Equivalent strengths (approx., NIST)</strong>
• 112-bit security: RSA 2048. 128-bit: RSA 3072, ECC 256. 192-bit: RSA 7680, ECC 384. 256-bit: RSA 15360, ECC 521. See how RSA bloats? ECC stays slim.

<strong>Typical uses</strong>: TLS handshake, SSH keys, code signing, email signing, JWT signatures, cryptocurrency wallets, passkeys (FIDO2), software updates.

<strong>Threat to be aware of</strong>: a large quantum computer running Shor's algorithm would break RSA and ECC. Yes, both. That is why post-quantum algorithms are being deployed (the plot thickens in a later concept).

<strong>Practice</strong>: <code>ssh-keygen -t ed25519</code> creates a modern key pair. Keep the private key protected with a passphrase and permissions 600.

<strong>Mistakes</strong>: reusing keys across systems, short keys, trusting a public key without verifying it (that is what certificates are for, coming up), weak randomness, no padding.`,
      memory: 'Public key is an open padlock you hand out to everyone. Private key is the only key that opens it. For signatures it flips: only you can stamp, anyone can check the stamp.',
      examTip: 'Asymmetric for exchanging keys and signing, symmetric for bulk data. Forward secrecy needs ephemeral key exchange (ECDHE).',
      facts: ["Public encrypts, private decrypts", "Sign with private, verify with public", "RSA 2048+ bits", "ECC 256 is about RSA 3072", "ECDHE gives forward secrecy", "Shor breaks RSA and ECC"]
    },
    {
      id: 'hashing', title: 'Hash Functions', tags: ['crypto'],
      chain: ["Any input in", "Fixed-size fingerprint out", "One-way", "Tiny change, totally different hash", "Collisions must be infeasible"],
      blurb: 'Okay, so a hash is a digital fingerprint. Easy to make, impossible to reverse, and if you change a single bit the whole thing looks completely different. Plot twist: it is not encryption. Nobody can decrypt it, because there is nothing to decrypt.',
      detail: `A <strong>cryptographic hash function</strong> takes any data, a word or a whole movie, and spits out a fixed-size output (the digest). Always the same size. Always.

<strong>Properties</strong> (the résumé)
• <strong>Deterministic</strong>: same input, same hash. Every time.
• <strong>Fast to compute</strong>.
• <strong>Pre-image resistance</strong>: cannot find an input from a hash (one-way). You cannot un-blend the smoothie.
• <strong>Second pre-image resistance</strong>: given an input, cannot find a different input with the same hash.
• <strong>Collision resistance</strong>: cannot find ANY two inputs with the same hash.
• <strong>Avalanche effect</strong>: change one bit and about half of the output bits flip. Tiny gossip, giant ripple.

<strong>Common functions</strong> (who is in, who is canceled)
• <strong>MD5</strong> (128-bit): broken. Collisions are easy. Do not use for security.
• <strong>SHA-1</strong> (160-bit): broken for collisions (first practical collision 2017). Retired.
• <strong>SHA-2</strong> (SHA-224/256/384/512): secure and everywhere. <strong>SHA-256</strong> is the default.
• <strong>SHA-3</strong> (Keccak): a totally different design, standardized in 2015. The backup plan.
• <strong>BLAKE2/BLAKE3</strong>: very fast modern hashes.

<strong>Uses</strong>
• <strong>File integrity</strong>: compare your downloaded file's hash with the published one (<code>sha256sum file</code>). Mismatch means somebody messed with it.
• <strong>Digital signatures</strong> sign the hash of a message, not the whole message.
• <strong>Password storage</strong> (but with slow, salted password hashes, not plain SHA-256. Next concept has the drama).
• <strong>HMAC</strong> (keyed hash for authentication).
• <strong>Blockchain</strong>, Git commit IDs, deduplication, certificate fingerprints, malware IoCs (file hashes), forensic evidence verification.

<strong>The birthday bound</strong>: an n-bit hash has collisions after about 2^(n/2) tries. SHA-256 gives 2^128 collision resistance, still infeasible. MD5's 2^64 is within reach (and it has structural weaknesses too). Poor MD5.

<strong>Length extension</strong>: plain SHA-256(secret + message) is NOT a safe MAC. Use HMAC.

<strong>Hashing is not encryption</strong>: no key, no decryption. But careful, short or guessable inputs can be brute-forced. Hash the word "password" and you get a known hash that attackers have already precomputed. They have the receipts.

<strong>Rainbow tables</strong>: giant precomputed hash lookup lists, defeated by salting.

<strong>Try it</strong>: hash "hello", then "hellp" and see how wildly different the results are. Avalanche in action.

<strong>Size note</strong>: SHA-256 output is 256 bits = 32 bytes = 64 hex characters.`,
      memory: 'A hash is a blender: easy to blend the fruit into a smoothie, impossible to recover the original fruit from the smoothie, and a different fruit gives a different smoothie.',
      examTip: 'Collision resistance is why MD5 and SHA-1 were retired for signatures, even though no one can "reverse" them. Reversal and collisions are different attacks, do not mix them up.',
      facts: ["SHA-256 is 64 hex characters", "MD5 and SHA-1 are broken", "Avalanche effect", "Collision bound about 2^(n/2)", "Hash is one-way, not encryption", "Use HMAC for keyed hashes"]
    },
    {
      id: 'password-hashing-kdf', title: 'Password Hashing and Key Derivation', tags: ['crypto', 'sec'],
      chain: ["Fast hashes help attackers", "Use slow, memory-hard functions", "Add a unique salt", "Argon2, bcrypt, scrypt, PBKDF2", "Tune the cost over time"],
      blurb: 'Okay, so this is the rare case where slow is GOOD. If a thief steals your password database, you want every single guess to be painfully expensive. Plot twist: the fast hash you just learned is the wrong tool here.',
      detail: `<strong>The problem</strong>: SHA-256 is designed to be FAST. A modern GPU can try billions of SHA-256 or MD5 guesses per second. A stolen database of fast hashes falls like a house of cards.

<strong>The fix: password hashing functions</strong> that are deliberately <strong>slow and memory-hungry</strong>. The attacker's GPUs hate them:
• <strong>Argon2id</strong> (winner of the Password Hashing Competition, 2015): memory-hard, the current recommendation. The reigning champ.
• <strong>scrypt</strong>: memory-hard too.
• <strong>bcrypt</strong> (1999): adjustable cost factor, still widely used and fine. 72-byte input limit, so long passwords get clipped.
• <strong>PBKDF2</strong>: iterated HMAC. Standard-compliant (FIPS) but not memory-hard, so it needs very high iteration counts (hundreds of thousands, per current OWASP guidance).

<strong>Salt</strong>: a unique random value (16+ bytes) per password, stored right next to the hash. Not a secret, just a name tag.
• Defeats <strong>rainbow tables</strong> and precomputation.
• Identical passwords get different hashes, so one cracked password does not reveal everyone else who picked "123456". No more mass outing.

<strong>Pepper</strong>: a secret value kept separately from the database (in a KMS/HSM or config). A backup defense if only the database leaks.

<strong>Choosing cost</strong>: tune it so one hash takes roughly 100 to 500 ms on your server. That barely bothers a user logging in, but it multiplies an attacker's cost enormously. If each guess costs 0.2 s of CPU, a billion guesses = 6 CPU-years.
Increase cost over time as hardware improves. Rehash at next login.

<strong>Math tie</strong>: password entropy plus hash cost sets cracking time. A 40-bit-entropy human password (1 trillion possibilities) at 10^10 guesses per second against raw MD5 falls in 100 seconds. Against Argon2 at 10 guesses per second per core: millennia. Same password, wildly different fate.

<strong>Key derivation functions (KDFs)</strong>: they turn a password or a master secret into encryption keys.
• <strong>PBKDF2, scrypt, Argon2</strong> for passwords (disk encryption, password managers, wallets).
• <strong>HKDF</strong>: derives multiple keys from an already-strong secret (like key exchange output) quickly. Not for low-entropy passwords.

<strong>Do not</strong>: store plaintext, use unsalted hashes, use plain MD5/SHA-1/SHA-256, invent your own scheme, truncate passwords silently, email passwords. All of these end up in a breach headline.

<strong>Do</strong>: use a library's password API, enforce breached-password checks, rate limit, offer MFA/passkeys.

<strong>If a breach happens</strong>: force resets, notify users, check which hash type was used. bcrypt with a good cost buys you time. MD5 means assume every password is already known.`,
      memory: 'For passwords, slow is a feature: make every wrong guess cost the attacker real time and memory. Salt every password so cracking is one-by-one, no group outings.',
      examTip: 'Plain SHA-256, even salted, is the wrong tool for passwords. Pick Argon2id (or bcrypt/scrypt) and let the library handle the salts.',
      facts: ["Argon2id recommended", "bcrypt, scrypt, PBKDF2 alternatives", "Salt per password", "Pepper kept outside the DB", "Tune to about 100 to 500 ms", "HKDF for strong secrets only"]
    },
    {
      id: 'signatures-mac', title: 'MACs and Digital Signatures', tags: ['crypto'],
      chain: ["Integrity needs a secret or a key pair", "HMAC: shared secret", "Signature: private key signs", "Anyone verifies with the public key", "Proves origin and integrity"],
      blurb: 'Okay, so two ways to prove a message is genuine and untouched. A shared-secret wax seal, or a signature nobody else can forge. Plot twist: only one of them can stop someone saying "that was not me".',
      detail: `<strong>MAC (message authentication code)</strong>: a tag computed from a message plus a <strong>shared secret key</strong>. The receiver recomputes the tag and compares. Match means all good.
• <strong>HMAC-SHA256</strong>: the standard construction, HMAC(key, message). Resists length-extension attacks.
• Proves <strong>integrity and authenticity</strong> (only someone with the key could make it), but NOT non-repudiation. Both sides hold the key, so either one could have made the tag. Classic he-said-she-said.
• Uses: API request signing, cookies/tokens (JWT HS256), TLS record integrity, SSH.
• AEAD modes (GCM, ChaCha20-Poly1305) have a MAC built in.
• Use <strong>constant-time comparison</strong> when verifying, to avoid timing leaks. Otherwise a slow "no" tells the attacker how close they got.

<strong>Digital signature</strong>: computed with the sender's <strong>private key</strong> over the hash of the message. Anyone can verify with the <strong>public key</strong>.
1. Hash the message.
2. Sign the hash with the private key.
3. Receiver hashes the message, verifies the signature with the public key.
• Proves <strong>integrity, authenticity and non-repudiation</strong>. The full package.
• Algorithms: <strong>RSA-PSS</strong>, <strong>ECDSA</strong>, <strong>EdDSA (Ed25519)</strong>.
• ECDSA needs a fresh random number per signature, and reuse or bias can leak the private key. This really happened in real systems. Ed25519 avoids that mess by design.

<strong>Uses</strong>
• <strong>Software updates and code signing</strong>: your OS only installs updates signed by the vendor.
• <strong>TLS certificates</strong>: CAs sign them.
• <strong>Email</strong> (S/MIME, PGP), <strong>documents</strong> (PDF signatures), <strong>Git commit signing</strong>.
• <strong>Secure boot</strong> and firmware verification (big deal for wearables and IoT).
• <strong>JWT</strong> (RS256, ES256), <strong>blockchain transactions</strong>.
• <strong>DKIM</strong> email signing, <strong>DNSSEC</strong>.

<strong>MAC vs signature</strong> (the showdown)
• MAC: fast, symmetric, shared key. Fine inside one trust domain, like a team that trusts each other.
• Signature: slower, asymmetric, many verifiers, non-repudiation. Built for strangers.

<strong>Replay protection</strong>: include timestamps, nonces or sequence numbers inside the signed/MACed data. Otherwise an attacker just replays an old valid message. Same tea, served twice.

<strong>Key protection</strong>: private signing keys belong in an HSM, KMS or secure element. A stolen signing key lets attackers ship malware that looks "legitimate". That happened in several famous supply-chain incidents. Ouch.

<strong>Timestamping and revocation</strong>: signatures need valid certificates and, for long-term validity, trusted timestamps.

<strong>Example</strong>: a BCI headband checks the Ed25519 signature of a firmware update using a public key burned into the device. If the signature fails, it refuses to install. No signature, no entry.`,
      memory: 'A MAC is a wax seal that both of you know how to make. A signature is a seal only the sender can make and everyone can recognize.',
      examTip: 'Only digital signatures give NON-repudiation. A MAC cannot, because both parties know the secret key and either could have created the tag.',
      facts: ["HMAC with a shared secret", "Signature: private key signs, public verifies", "Provides non-repudiation", "Ed25519 and ECDSA", "Secure boot verifies signatures", "Protect signing keys in an HSM"]
    },
    {
      id: 'pki-certificates', title: 'PKI and Certificates', tags: ['crypto'],
      chain: ["How do we trust a public key?", "Certificate binds a key to an identity", "Certificate Authority signs it", "Chain of trust to a root", "Check validity and revocation"],
      blurb: 'Okay, so a public key is useless if you cannot tell whose it is. A certificate is a signed ID card for a key, and the CA is the notary who stamps it. Plot twist: the whole internet runs on trusting a short list of notaries.',
      detail: `<strong>The problem</strong>: you get a public key from a website. Is it really the bank's, or some attacker in a hoodie pretending? How would you even know?

<strong>Certificate (X.509)</strong>: a signed document, basically an ID card, containing:
• <strong>Subject</strong> (domain names via Subject Alternative Name, organization).
• <strong>Public key</strong>.
• <strong>Issuer</strong> (the CA) and its <strong>signature</strong>.
• <strong>Validity</strong> dates, key usage, extensions.

<strong>Certificate Authority (CA)</strong>: a trusted party that checks identity (domain control, or organization for OV/EV) and signs certificates. The passport office of the internet.

<strong>Chain of trust</strong>: <strong>Root CA</strong> (self-signed, pre-installed in your OS/browser "trust store") signs <strong>Intermediate CAs</strong>, which sign <strong>leaf (end-entity) certificates</strong>. Your browser checks each signature up the ladder to a trusted root. Roots are kept offline for safety, like crown jewels in a vault.

<strong>Getting a certificate</strong>: generate a key pair, create a <strong>CSR</strong> (certificate signing request) with the public key and name, and the CA validates and signs. <strong>Let's Encrypt</strong> (free, automated via ACME) issues short-lived certificates (<strong>90 days</strong>), which forces everyone to automate.
• Trend: certificate lifetimes keep shrinking (industry moving toward about 47 days over the next years). Automation is a must, no more calendar reminders.

<strong>Validation levels</strong>: DV (domain validated), OV (organization), EV (extended). Browsers no longer show special EV UI, so DV is fine for most.

<strong>Certificate Transparency (CT)</strong>: public append-only logs of all issued certificates, so mis-issuance can be spotted. Domain owners can watch for rogue certs with their name on them. Nosy neighbors, but useful.

<strong>Revocation</strong> (what if a key is compromised?): <strong>CRL</strong> (a list of revoked serials), <strong>OCSP</strong> (online check), <strong>OCSP stapling</strong> (server attaches a fresh signed response). Short lifetimes reduce reliance on revocation.

<strong>What can go wrong</strong> (the scandals)
• <strong>Expired certificate</strong>: outages. Monitor those expiry dates.
• <strong>Name mismatch</strong> or wrong chain (missing intermediate).
• <strong>Compromised CA</strong> (DigiNotar 2011): all trust in it collapses. Total reputation death.
• <strong>Self-signed certificates</strong>: encrypt but do not authenticate. Fine in labs, risky if users click through warnings.
• <strong>Private key theft</strong>.
• <strong>Malware installing a rogue root</strong> to intercept traffic.
• <strong>Certificate pinning</strong> reduces risk but is operationally brittle.

<strong>Other uses</strong>: client certificates (mutual TLS) for devices and APIs, code signing, S/MIME email, VPN authentication, device identity for IoT, internal PKI (private CA) with tools like step-ca or Active Directory Certificate Services.

<strong>Tools</strong>: <code>openssl x509 -in cert.pem -text -noout</code> shows the details. Browsers show the chain in the padlock menu.

<strong>Hardware</strong>: HSMs protect CA private keys.

<strong>Key idea</strong>: PKI turns "trust this one key" into "trust a small set of roots, and everything they vouch for". Friend of a friend, but with math.`,
      memory: 'A certificate is a passport. The CA is the passport office. Your browser keeps a list of passport offices it trusts, and checks the stamps.',
      examTip: 'Browsers trust a site only if the chain leads to a root in their trust store, the name matches, the dates are valid, and it has not been revoked. Four checks, any fail means a warning.',
      facts: ["X.509 certificates", "Root, intermediate, leaf", "CSR requests a certificate", "Let's Encrypt: 90-day certs", "CRL and OCSP for revocation", "Certificate Transparency logs"]
    },
    {
      id: 'tls-https', title: 'TLS and HTTPS', tags: ['crypto', 'net'],
      chain: ["Client says hello", "Server proves identity with a certificate", "Key exchange (ECDHE)", "Symmetric keys derived", "Encrypted, authenticated traffic"],
      blurb: 'Okay, so this is the padlock in your browser. A few steps that turn a hostile network into a private channel, in about one round trip. Plot twist: it is basically everything you just learned, working together as a team.',
      detail: `<strong>TLS</strong> (Transport Layer Security) secures TCP connections. HTTPS = HTTP over TLS. TLS replaced SSL (SSL 2.0/3.0 are obsolete, dead and buried). Versions: TLS 1.0/1.1 deprecated, <strong>TLS 1.2</strong> acceptable, <strong>TLS 1.3</strong> (2018) preferred.

<strong>What it provides</strong>: confidentiality (encryption), integrity (AEAD tags), server authentication (certificate), optional client authentication (mutual TLS).

<strong>Simplified TLS 1.3 handshake</strong> (the first-date conversation)
1. <strong>ClientHello</strong>: "Hi, here are the cipher suites I speak, here is my ephemeral ECDHE public value (key share), and here is the server name I want (SNI)."
2. <strong>ServerHello</strong>: "Cool, I pick this suite, here is my key share."
3. Both compute the shared secret and derive session keys (HKDF). Everything after this is encrypted.
4. Server sends its <strong>certificate</strong> and a <strong>signature</strong> proving it holds the private key. Show your ID.
5. Client validates the certificate chain, name and dates. <strong>Finished</strong> messages confirm both sides agree.
6. <strong>Application data</strong> flows, encrypted with AES-GCM or ChaCha20-Poly1305.

Only about <strong>1 round trip</strong> in TLS 1.3 (0-RTT resumption exists but has replay risks).

<strong>Cipher suites</strong>: in TLS 1.3 you only get strong AEAD suites (AES-128-GCM, AES-256-GCM, ChaCha20-Poly1305) with ephemeral key exchange. TLS 1.2 had many weak options (RC4, CBC, static RSA key exchange, export ciphers) that must be disabled. TLS 1.3 fired all the bad employees.

<strong>Forward secrecy</strong>: ephemeral keys per session. Stealing the server's key later does not reveal past sessions.

<strong>Related protections</strong>
• <strong>HSTS</strong>: a header telling browsers to always use HTTPS (stops SSL stripping).
• <strong>Certificate Transparency</strong>, <strong>OCSP stapling</strong>.
• <strong>ALPN</strong> (negotiates HTTP/2 or HTTP/3). <strong>HTTP/3 (QUIC)</strong> runs over UDP with TLS 1.3 built in.
• <strong>ECH</strong> (Encrypted Client Hello) hides the server name too. Even the guest list gets private.

<strong>Attacks and lessons</strong> (the hall of shame)
• <strong>Downgrade</strong> attacks, <strong>POODLE</strong> (SSL 3.0), <strong>BEAST</strong>, <strong>CRIME/BREACH</strong> (compression leaks), <strong>Heartbleed</strong> (2014, an OpenSSL memory bug that bled secrets), <strong>ROBOT</strong> (RSA padding oracle).
• Misconfiguration: expired certificates, missing intermediates, weak protocols enabled, mixed content (HTTP resources on HTTPS pages).

<strong>Testing</strong>: <code>openssl s_client -connect example.com:443</code>, SSL Labs server test, Mozilla's TLS configuration generator.

<strong>TLS everywhere</strong>: web, email transport (STARTTLS), databases, APIs, service-to-service (mTLS in zero trust), MQTT for IoT. BLE has its own secure pairing.

<strong>Inspection</strong>: organizations sometimes decrypt TLS at a proxy for security scanning, a deliberate "authorized man-in-the-middle" with a corporate root certificate. Privacy and legal considerations apply, so get it done openly and with authorization.

<strong>Checklist</strong>: TLS 1.2+ only (prefer 1.3), strong suites, valid certificate chain, automatic renewal, HSTS, redirect HTTP to HTTPS, no mixed content.`,
      memory: 'TLS handshake in one line: say hello, prove who you are, agree on a secret with temporary keys, then talk in a code only you two know.',
      examTip: 'TLS 1.3 removed the old weak options and always uses forward secrecy. If an answer says "disable TLS 1.0/1.1 and prefer 1.3", it is the safe pick.',
      facts: ["HTTPS = HTTP over TLS", "TLS 1.3 about 1 round trip", "Certificates authenticate the server", "ECDHE gives forward secrecy", "HSTS forces HTTPS", "Heartbleed was a bounds-check bug"]
    },
    {
      id: 'key-management-randomness', title: 'Key Management and Randomness', tags: ['crypto', 'arch'],
      chain: ["Strong crypto, weak keys = weak", "Randomness must be unpredictable", "Generate, store, use, rotate, destroy", "HSM and KMS protect keys", "Never hardcode secrets"],
      blurb: 'Okay, so the juicy truth: most real crypto failures are NOT broken math. They are leaked keys, predictable random numbers and secrets pasted into a Git repo. The lock is perfect. The key is under the doormat.',
      detail: `<strong>Randomness</strong> (the secret sauce nobody thinks about)
• Keys, nonces, salts and session IDs must be <strong>unpredictable</strong>. Use a <strong>CSPRNG</strong> (cryptographically secure pseudo-random number generator): <code>/dev/urandom</code>, <code>getrandom()</code>, <code>secrets</code> in Python, <code>crypto.randomBytes</code> in Node, Web Crypto API.
• <strong>Never</strong> use <code>rand()</code>, <code>Math.random()</code>, or time-seeded generators for security. They only look random. An attacker can guess the pattern.
• <strong>Entropy</strong> sources: hardware events, CPU instructions (RDRAND), OS pools. Embedded devices at boot can have low entropy, which produced duplicate keys (a documented real problem with routers). Two strangers with the same house key. Awkward.
• True random number generators in secure chips help.
• Math tie: entropy in bits is log2 of the number of equally likely possibilities (Math course).

<strong>Key lifecycle</strong> (birth to funeral)
1. <strong>Generate</strong> with a CSPRNG and sufficient length.
2. <strong>Distribute</strong> securely (key exchange, wrapped keys).
3. <strong>Store</strong> protected: HSM, KMS, secure enclave, TPM, encrypted key files with strong permissions.
4. <strong>Use</strong> only for one purpose (encryption keys and signing keys stay separate).
5. <strong>Rotate</strong> regularly and after suspected compromise.
6. <strong>Back up</strong> carefully (key loss = data loss).
7. <strong>Revoke/destroy</strong> when done. Cryptographic erase: destroy the key and the encrypted data becomes unrecoverable. The ultimate shredder.

<strong>Key hierarchies</strong>: a <strong>master key</strong> (in an HSM) wraps <strong>data-encryption keys</strong> (DEKs). <strong>Envelope encryption</strong> in cloud KMS: the DEK encrypts the data, the KEK (in KMS) encrypts the DEK. Rotating the KEK is cheap. Keys protecting keys protecting keys, like nesting dolls.

<strong>Tools</strong>
• <strong>HSM</strong> (hardware security module): a tamper-resistant device that holds keys and performs operations without ever exposing them. A bodyguard for secrets.
• <strong>Cloud KMS</strong> (AWS KMS, Azure Key Vault, GCP KMS), <strong>HashiCorp Vault</strong>, <strong>TPM</strong>, <strong>secure elements</strong> in phones and IoT chips.
• <strong>Secrets managers</strong> for API keys and passwords.
• <strong>Key ceremonies</strong> for root keys (split knowledge, multiple custodians, logging, offline). Very dramatic, very serious.

<strong>Common failures</strong> (the greatest hits of embarrassment)
• Keys and tokens committed to Git. Bots scan GitHub within minutes. Rotate immediately, do not just delete.
• Hardcoded keys in firmware and apps (extractable by reverse engineering).
• Same key on every device (one extraction breaks the whole fleet).
• Weak or reused passwords as keys. Keys in environment variables dumped in logs.
• Predictable randomness. Nonce reuse.
• No rotation plan, no inventory of keys.
• Insider access without audit.

<strong>Good practices</strong>: per-device unique keys provisioned in manufacturing or onboarding, least privilege on key use (use, not read), audit logs of key operations, split roles (key admins vs users), separate environments, automated rotation, secret scanning in CI.

<strong>Shamir's Secret Sharing</strong>: split a key into N shares so any K of them recover it (e.g. 3 of 5 custodians). No single person holds the whole secret, so no single person can spill it. Used for root keys.

<strong>For wearables and BCIs</strong>: store keys in a secure element, derive per-session keys, encrypt data on the device, and make factory resets wipe keys.`,
      memory: 'The lock can be perfect, but if the key is under the doormat (in the repo), it is not a lock anymore. Guard the keys more than the algorithms.',
      examTip: 'If a secret ever hits a public repo, assume it is compromised: rotate it. Deleting the commit does not undo the exposure, the internet already saw it.',
      facts: ["Use a CSPRNG", "Never Math.random() for secrets", "HSM and KMS store keys", "Envelope encryption: DEK and KEK", "Rotate and audit", "Unique key per device"]
    },
    {
      id: 'classical-cryptanalysis', title: 'Classical Ciphers and Why They Break', tags: ['crypto', 'basics'],
      chain: ["Caesar shifts letters", "Substitution has 26! keys", "Frequency analysis breaks it", "Vigenere hides frequencies", "One-time pad is unbreakable but impractical"],
      blurb: 'Okay, so old ciphers are fun puzzles and perfect lessons, because every single one fell to patterns in the language. Learn how they got caught, and you understand why modern ciphers are built the way they are.',
      detail: `<strong>Caesar cipher</strong>: shift each letter by k (mod 26, see Math: modular arithmetic). With k = 3, A becomes D. Only 25 possible keys, so brute force takes seconds. ROT13 (k = 13) is its own inverse and is used to hide spoilers, not secrets. It is a "cover your eyes" sign, not a vault.

<strong>Monoalphabetic substitution</strong>: each letter maps to a different letter. The number of keys is 26! = about 4 x 10^26, too many to try. Sounds safe, right? Plot twist: it falls to <strong>frequency analysis</strong>. In English, E is about 12.7% of letters, T 9.1%, A 8.2%, O 7.5%, and J, Q, X, Z are rare. The most common ciphertext letter is probably E. Combine that with common words (THE) and patterns, and the message gives itself away. Al-Kindi described this around 850 AD. Yes, over a thousand years ago.

<strong>Vigenere cipher</strong>: a repeating keyword shifts letters differently by position (a series of Caesar ciphers). It flattened the frequencies and stumped people for centuries ("le chiffre indechiffrable", the unbreakable cipher, they said). Broken in the 1800s by <strong>Kasiski examination</strong> (repeated patterns reveal the key length) and <strong>index of coincidence</strong>. Once you know the length, each position is just a Caesar cipher. Unbreakable, until it was not.

<strong>Transposition</strong>: rearrange the letters rather than substitute them (rail fence, columnar). It preserves letter frequencies, so it is easy to spot.

<strong>Enigma</strong> (WWII): a rotor machine with a huge key space (about 10^23 settings with the plugboard). Broken through design flaws (a letter could never encrypt to itself, a rookie mistake), operator habits (repeated phrases, predictable weather reports), captured materials, and electromechanical machines (the Polish bomba, then Turing's Bombe at Bletchley Park). Lesson: <strong>implementation and human factors break strong designs</strong>. People are always the leak.

<strong>One-time pad (OTP)</strong>: XOR the message with a truly random key as long as the message, used once. <strong>Perfectly secret</strong> (Shannon proved it in 1949). The catch: keys are as long as the data, must be truly random, shared securely, and never reused. Reuse breaks it badly (the Venona project decrypted Soviet traffic from reused pads). One lazy shortcut and decades of secrets spill.

<strong>XOR basics</strong>: A XOR B XOR B = A. Do it twice and you are back where you started. Stream ciphers (ChaCha20) are practical cousins of OTP: they expand a short key into a long pseudo-random stream.

<strong>Lessons for modern crypto</strong>
• Hide patterns. Good ciphers have <strong>confusion</strong> (a complex relation between key and ciphertext) and <strong>diffusion</strong> (one plaintext bit affects many ciphertext bits). AES is built on both.
• A large key space is necessary, not sufficient.
• Reusing keys or nonces is fatal.
• Humans and implementations are the weak links.
• Public scrutiny beats secrecy (Kerckhoffs, remember him?).

<strong>Fun exercise</strong>: write a short Python script that breaks a Caesar cipher by trying all 26 shifts and scoring English letter frequencies. Then try a monoalphabetic cipher with frequency counting (a first taste of the statistics from the Math course).

<strong>Modern echoes</strong>: ECB mode leaking patterns, reused nonces in GCM, weak random numbers. Same story as the old ciphers, new costumes.`,
      memory: 'Every classical cipher died of the same disease: leftover patterns. Modern ciphers are built to leave none behind.',
      examTip: 'The one-time pad is the only provably unbreakable cipher, but only if the key is truly random, as long as the message, and used exactly once. Miss one rule and the magic is gone.',
      facts: ["Caesar: 25 keys", "Substitution: 26! keys but frequency analysis breaks it", "E is about 12.7% in English", "Vigenere broken by Kasiski", "OTP is perfectly secret if never reused", "Enigma fell to flaws and habits"]
    },
    {
      id: 'post-quantum', title: 'Quantum Computers and Post-Quantum Cryptography', tags: ['crypto', 'arch'],
      chain: ["Shor breaks RSA and ECC", "Grover halves symmetric strength", "Harvest now, decrypt later", "NIST standardized PQC algorithms", "Migrate with crypto agility"],
      blurb: 'Okay, so a big enough quantum computer would break today\'s public-key crypto. Nobody has one yet. Plot twist: secrets that must last decades are already at risk, because spies are saving your traffic for later.',
      detail: `<strong>The threats</strong> (two villains, very different power levels)
• <strong>Shor's algorithm</strong> (1994): a quantum computer can factor large numbers and compute discrete logs efficiently. That <strong>breaks RSA, Diffie-Hellman and elliptic-curve crypto</strong> (key exchange and signatures). The big bad.
• <strong>Grover's algorithm</strong>: speeds up brute-force search quadratically, effectively <strong>halving the bit strength</strong> of symmetric keys and hashes. AES-128 drops to about 64-bit-equivalent security (uncomfortable), <strong>AES-256 keeps about 128-bit</strong> (fine). SHA-256 stays strong for most uses. The annoying sidekick, easy to handle with longer keys.

<strong>Reality check</strong>: today's quantum computers have hundreds to a few thousand noisy qubits. Breaking RSA-2048 would need millions of high-quality (error-corrected) qubits, which no one has. Estimates for when that shows up range from the 2030s to much later, and nobody knows for sure.

<strong>Why act now: "harvest now, decrypt later"</strong>. Adversaries can record encrypted traffic today and decrypt it years later when the quantum machine arrives. Anything that must stay secret for 10+ years (health data, government secrets, intellectual property, neural data) is already at risk. The gossip has a long shelf life.

<strong>Post-quantum cryptography (PQC)</strong>: ordinary classical algorithms believed to resist quantum attacks, built on different hard problems (lattices, hashes, codes). No quantum hardware needed to run them.
NIST standards (finalized <strong>August 2024</strong>):
• <strong>ML-KEM</strong> (FIPS 203, from CRYSTALS-Kyber): key encapsulation (key exchange).
• <strong>ML-DSA</strong> (FIPS 204, from CRYSTALS-Dilithium): digital signatures.
• <strong>SLH-DSA</strong> (FIPS 205, from SPHINCS+): hash-based signatures.
• More algorithms (e.g. HQC, FN-DSA/Falcon) in progress.
Trade-offs: bigger keys and signatures (a few KB instead of tens to hundreds of bytes), different performance profiles. Safer, but chunkier.

<strong>Deployment so far</strong>: major browsers and CDNs already use <strong>hybrid key exchange</strong> (X25519 + ML-KEM) in TLS, so traffic stays safe if either algorithm holds. Belt and suspenders. Messaging apps (Signal, iMessage) have added PQC protections.

<strong>Quantum key distribution (QKD)</strong>: uses quantum physics (see the Physics course) to detect eavesdropping on a key exchange. It needs special hardware and links, has limited range, and does not replace authentication. Mostly niche. PQC is the mainstream answer.

<strong>Migration plan</strong>
1. <strong>Inventory</strong> where you use public-key crypto (TLS, VPN, code signing, PKI, firmware signing, SSH, IoT devices).
2. Classify data by required secrecy lifetime.
3. Adopt <strong>crypto agility</strong>: design systems so algorithms can be swapped without rewrites.
4. Prefer hybrid modes during the transition.
5. Use AES-256 and SHA-384/512 where long-term strength matters.
6. Watch standards (NIST, IETF, CNSA 2.0 timelines for government systems).
7. Long-lived devices (wearables, implants, infrastructure) need updatable cryptography NOW, since they will outlive the transition.

<strong>Related</strong>: quantum computers can also help defenders and researchers (simulating molecules, as in the BioChem and Physics courses). Not all villain, some hero.`,
      memory: 'Shor breaks the locks (RSA, ECC). Grover only makes the key search faster, so just use longer keys (AES-256). Start swapping the locks before the lockpick exists.',
      examTip: 'Symmetric crypto survives quantum computers with bigger keys. It is the public-key part (RSA, ECC, DH) that needs replacing.',
      facts: ["Shor breaks RSA and ECC", "Grover halves symmetric strength", "Use AES-256", "Harvest now, decrypt later", "ML-KEM and ML-DSA standardized in 2024", "Crypto agility and hybrid modes"]
    },
    {
      id: 'crypto-mistakes-applied', title: 'Applied Crypto: Common Mistakes and Everyday Tools', tags: ['crypto', 'sec'],
      chain: ["Use proven libraries", "Pick authenticated encryption", "Protect keys, not secrets in code", "Encrypt data in the right places", "Verify, do not just trust"],
      blurb: 'Okay, so here is the practical checklist: what to use, what to avoid, and how crypto shows up in disks, messages, VPNs and wearables. Plot twist: the winning move is being boring.',
      detail: `<strong>Top mistakes</strong> (the greatest hits of "oops")
1. <strong>Rolling your own crypto</strong> or a "clever" scheme.
2. <strong>ECB mode</strong>, unauthenticated CBC, or encryption without integrity.
3. <strong>Reusing nonces/IVs</strong> (catastrophic with GCM, CTR).
4. <strong>Hardcoded keys/secrets</strong> in code, apps, firmware, repos.
5. <strong>Using MD5/SHA-1</strong> for security. <strong>Fast hashes for passwords</strong>.
6. <strong>Weak randomness</strong> (<code>rand()</code>, predictable seeds).
7. <strong>Skipping certificate validation</strong> ("verify=False" in code, ignoring errors). Basically telling the bouncer to stop checking IDs.
8. <strong>Old protocols</strong> (SSLv3, TLS 1.0/1.1), weak cipher suites.
9. <strong>Short keys</strong> (RSA-1024, DES).
10. <strong>Poor key management</strong>: no rotation, shared keys, no backups.
11. <strong>Comparing MACs with == </strong> (timing leak): use constant-time compare.
12. <strong>Leaking info through errors</strong> (padding oracles).
13. <strong>Encrypting but not authenticating</strong>.
14. <strong>Home-made password reset and token generation</strong>.
15. <strong>Believing "encrypted" means "safe"</strong> while the keys sit right next to the data.

<strong>What to use instead (defaults)</strong>
• <strong>Library</strong>: libsodium/NaCl, Tink, platform crypto, Python <code>cryptography</code>, Web Crypto.
• <strong>Symmetric</strong>: AES-256-GCM or ChaCha20-Poly1305 (AEAD).
• <strong>Key exchange</strong>: X25519/ECDHE. <strong>Signatures</strong>: Ed25519 or ECDSA P-256 / RSA-PSS 3072.
• <strong>Hash</strong>: SHA-256/SHA-3/BLAKE2. <strong>Passwords</strong>: Argon2id.
• <strong>Transport</strong>: TLS 1.3. <strong>Remote shell</strong>: SSH with Ed25519 keys.
• <strong>Randomness</strong>: OS CSPRNG.

<strong>Everyday crypto tools</strong> (where it lives in your life)
• <strong>Full-disk encryption</strong>: BitLocker, FileVault, LUKS. Protects lost devices.
• <strong>File encryption</strong>: age, GPG, 7-Zip AES, VeraCrypt containers.
• <strong>Messaging</strong>: the Signal protocol (end-to-end encryption with forward secrecy and post-compromise security). E2EE means even the provider cannot read your messages. The gossip stays between you two.
• <strong>VPNs</strong>: WireGuard (modern, small, fast, ChaCha20 + Curve25519), IPsec/IKEv2, OpenVPN.
• <strong>Password managers</strong>: encrypt the vault with a key derived from your master password.
• <strong>Backups</strong>: encrypt before upload, keep the keys separate.
• <strong>Databases</strong>: TDE (transparent data encryption), field-level encryption for sensitive columns, tokenization.
• <strong>Cloud</strong>: KMS-managed keys, customer-managed keys for control.
• <strong>Email</strong>: TLS in transit, S/MIME or PGP for E2E (usability is hard, everyone struggles).
• <strong>Code and updates</strong>: signed packages, signed commits, reproducible builds.

<strong>IoT and wearable devices (Circuit and Neuro courses)</strong>
• Secure boot and signed firmware. Unique per-device keys in a secure element. Authenticated BLE pairing (LE Secure Connections). TLS/DTLS to the cloud. Minimal data collection, and encrypt biosignals on the device when feasible. Plan for key rotation and updates over the device's lifetime. Resource-limited? Look at lightweight standards (NIST's Ascon for constrained devices).

<strong>Encryption does not stop</strong>: phishing, malware on the endpoint (it reads the data after it is decrypted, front row seat), weak passwords, insider misuse, or metadata analysis (who talks to whom, and when). Even without the words, the pattern of who texts whom is its own gossip column.

<strong>Verification habits</strong>: check file hashes and signatures of downloads, verify certificate fingerprints for sensitive links, compare Signal safety numbers for high-risk contacts.

<strong>Learning path</strong>: do the CryptoPals challenges (hands-on, breaks real mistakes), read "Serious Cryptography" (Aumasson), try Cryptohack, and keep watching NIST announcements. Only practice on your own labs and challenge sites built for it.

<strong>Closing thought</strong>: use boring, standard crypto, protect the keys, keep software updated, and spend your effort on the human and system weak points. That is where the real drama always is.`,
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
      blurb: 'Okay, so every service on a machine lives behind a numbered door. These are the doors you must know cold, grouped by who works behind them.',
      detail: `Okay, so a port is just a numbered door on a computer. Each service sits behind its own door and waits for knocks. Here is the full guest list, grouped by gossip circle.

<strong>Web</strong>: HTTP 80, HTTPS 443, HTTP alt 8080/8443. The loud, popular crowd. Everybody knocks here.

<strong>Remote access</strong>: SSH 22 (also SFTP, SCP), Telnet 23 (insecure), RDP 3389, VNC 5900. Tea: Telnet sends everything in plain text, like shouting your password across a cafeteria. SSH is the same job, but whispering.

<strong>File transfer</strong>: FTP 20/21, SFTP 22, FTPS 990, TFTP 69/UDP, SMB 445, NFS 2049. FTP is the old uncle who still talks in plain text. SFTP and FTPS are the grown-up versions.

<strong>Email</strong>: SMTP 25, SMTP submission 587 (STARTTLS), SMTPS 465, POP3 110, POP3S 995, IMAP 143, IMAPS 993. SMTP sends the mail, POP3 and IMAP pick it up. The "S" versions are the same gossip, just in a locked room.

<strong>Infrastructure</strong>: DNS 53 (UDP/TCP), DHCP 67/68 (UDP), NTP 123 (UDP), SNMP 161/162 (UDP), Syslog 514 (UDP), LDAP 389, LDAPS 636, Kerberos 88, RADIUS 1812/1813, TACACS+ 49, SIP 5060/5061, NetBIOS 137-139, IKE 500 and 4500 (UDP), BGP 179, RPC 135. The boring backstage crew. Nobody claps for them, but the whole show collapses without them.

<strong>Databases</strong>: MS SQL 1433, MySQL 3306, PostgreSQL 5432, Oracle 1521, MongoDB 27017, Redis 6379. This is where the juicy secrets live. Attackers love these doors.

<strong>Other</strong>: ICMP (protocol 1, no ports), ESP (protocol 50), AH (protocol 51), GRE (47). Plot twist: these are protocol numbers, not ports. They show up without knocking on any door.

<strong>Secure replacements</strong>: Telnet to SSH, FTP to SFTP/FTPS, HTTP to HTTPS, SNMPv1/2 to v3, LDAP to LDAPS, POP3/IMAP/SMTP to their TLS versions. Same job, now with a bouncer.

<strong>Port ranges</strong>: well-known 0 to 1023, registered 1024 to 49151, dynamic 49152 to 65535. Think VIP section, member section, and the walk-in crowd.

<strong>TCP vs UDP</strong>: TCP for reliability (web, email, SSH). It is the friend who confirms every text was received. UDP for speed and simple queries (DNS, DHCP, VoIP, NTP, SNMP, syslog, TFTP). It is the friend who yells the news and runs off.

<strong>Security notes</strong>: do not expose RDP (3389), SMB (445), databases or SSH to the whole internet. Restrict by VPN, allow-lists and MFA. Leaving those doors open to everyone is basically posting your house key on a billboard.

<strong>OSI memory</strong>: Layers 1 to 7: Physical, Data link, Network, Transport, Session, Presentation, Application. PDUs (protocol data units, the name of the "chunk" at each layer): bits, frames, packets, segments, data.

<strong>Private IPv4 ranges</strong>: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. APIPA 169.254.0.0/16 (the "DHCP ghosted me" address). Loopback 127.0.0.0/8 (a machine talking to itself).

<strong>Wi-Fi channels</strong> (2.4 GHz, non-overlapping): 1, 6, 11. Those three are the only ones that do not step on each other's toes.`,
      memory: 'Memorize the first dozen like a group chat roster: 22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 123 NTP, 143 IMAP, 161 SNMP, 389 LDAP, 443 HTTPS, 445 SMB, 3389 RDP.',
      examTip: 'Learn them in gossip pairs, the insecure one and its glow-up: 23 and 22, 80 and 443, 21 and 22, 389 and 636, 110 and 995, 143 and 993. Exam writers love asking "what is the secure replacement?"',
      facts: ["22 SSH, 23 Telnet", "25 SMTP, 53 DNS", "80 HTTP, 443 HTTPS", "389 LDAP, 636 LDAPS", "445 SMB, 3389 RDP", "UDP: DNS, DHCP, NTP, SNMP, syslog"]
    },
    {
      id: 'ref-numbers-formulas', title: 'Cheat Sheet: Numbers and Formulas', tags: ['ref'],
      chain: ["Subnetting", "Risk", "Availability", "Crypto sizes", "Scoring"],
      blurb: 'Okay, so these numbers keep crashing every exam and every real job. Know them and you look like you have inside information.',
      detail: `Okay, so cybersecurity has a handful of numbers that follow you everywhere. Here is the tea on each one.

<strong>Subnetting</strong> (chopping a network into smaller neighborhoods)
• Hosts = 2^(host bits) - 2. Why minus 2? One address is the network name and one is the shout-to-everyone broadcast, so neither can be a resident. /24 = 254, /25 = 126, /26 = 62, /27 = 30, /28 = 14, /29 = 6, /30 = 2.
• Block size = 256 - mask byte. /26 mask 192 gives 64. /27 mask 224 gives 32. Block size is how far apart the neighborhoods start.
• Masks: /8 255.0.0.0, /16 255.255.0.0, /24 255.255.255.0, /25 .128, /26 .192, /27 .224, /28 .240, /29 .248, /30 .252.

<strong>Risk</strong> (how worried should the boss be?)
• Risk = likelihood x impact. SLE (single loss expectancy, the cost of one bad day) = asset value x exposure factor. ALE (annual loss expectancy, the yearly drama bill) = SLE x ARO (annualized rate of occurrence, how often the drama happens).
• RTO (recovery time objective): how fast to restore. RPO (recovery point objective): how much data you can afford to lose. MTTR is the average repair time, MTBF is the average time between failures.

<strong>Availability</strong> (the famous "nines")
• 99% = 3.65 days/year. 99.9% = 8.76 hours. 99.99% = 52.6 minutes. 99.999% = 5.26 minutes. Plot twist: each extra nine sounds tiny and costs a fortune.

<strong>Crypto sizes</strong>
• AES: 128-bit block, key 128/192/256. SHA-256: 256-bit (64 hex characters). MD5 128-bit (32 hex), SHA-1 160-bit (40 hex). MD5 and SHA-1 are the retired has-beens.
• RSA 2048 about 112-bit strength. RSA 3072 about 128. ECC 256 about 128. ECC gets the same muscle with a way smaller key.
• Collision bound about 2^(n/2). Brute force 2^n. +10 bits = about 1000x work.
• Password entropy (how unpredictable it is) = length x log2(alphabet): 26 letters 4.7 bits, 62 alphanumeric 5.95, 94 printable 6.55.

<strong>Scores and ratings</strong>
• CVSS (the severity score for bugs): 0.1-3.9 low, 4.0-6.9 medium, 7.0-8.9 high, 9.0-10.0 critical.
• Wi-Fi RSSI (signal strength): -50 dBm great, -70 okay, -80 poor.
• GDPR: breach notification 72 hours, fines up to 4% of turnover or 20 million euros. Ouch.
• Cat6a: 10 Gbit/s to 100 m. Copper max segment: 100 m.
• PoE (power over Ethernet): 802.3af 15.4 W, 802.3at 30 W, 802.3bt up to 90 W.

<strong>ML metrics</strong> (is the AI actually any good?)
• Precision = TP/(TP+FP). Recall = TP/(TP+FN). F1 = 2PR/(P+R). AUC 0.5 random, 1.0 perfect. AUC 0.5 means the model is flipping a coin and charging you for it.

<strong>Linux permissions</strong>: r=4, w=2, x=1. 755 = rwxr-xr-x. 644 = rw-r--r--. 600 = rw-------. Add the numbers for each person: owner, group, everyone else.

<strong>Time</strong>: Kerberos clock skew limit about 5 minutes (its tickets get picky if your clock is off). Let's Encrypt certificates 90 days. NIST incident phases: prepare, detect and analyze, contain, eradicate and recover, post-incident.`,
      memory: 'Block size = 256 minus the mask byte. Each extra 9 of availability cuts downtime 10x. Each extra 10 bits of key multiplies work by about 1,000. Three little rules that carry half the math.',
      examTip: 'When a subnetting question shows up, do not panic. Write the block size first, then list the network addresses in steps of that size. The answer is just sitting in the list.',
      facts: ["Hosts = 2^h - 2", "ALE = SLE x ARO", "99.9% = 8.76 h/year", "CVSS critical = 9.0 to 10.0", "SHA-256 = 64 hex characters", "755 = rwxr-xr-x"]
    },
    {
      id: 'ref-acronyms-mnemonics', title: 'Cheat Sheet: Acronyms and Mnemonics', tags: ['ref', 'sec'],
      chain: ["Concepts", "Network", "Attacks", "Operations", "Crypto"],
      blurb: 'Okay, so security loves alphabet soup. Here is the decoder ring for the acronyms that show up everywhere.',
      detail: `Okay, so this field has more acronyms than a group chat has inside jokes. Here is who is who.

<strong>Core concepts</strong>: CIA (Confidentiality, Integrity, Availability, the holy trinity), AAA (Authentication, Authorization, Accounting, who are you, what can you do, what did you do), MFA, SSO, RBAC/ABAC/MAC/DAC, PKI, ZTNA.

<strong>Network</strong>: OSI, TCP/IP, VLAN, STP, NAT/PAT, DHCP, DNS, ARP, ICMP, OSPF, BGP, VPN, IPsec, SD-WAN, SDN, QoS, PoE, SSID, WPA3, RADIUS.

<strong>Security operations</strong> (the people and tools who watch the drama): SIEM, SOAR, EDR/XDR, IDS/IPS, WAF, NGFW, DLP, CASB, CSPM, UEBA, SOC, NOC, IoC, TTP, MTTD/MTTR, IR (PICERL).

<strong>Risk and governance</strong> (the paperwork squad): GRC, BIA, BCP, DRP, RTO, RPO, SLE/ARO/ALE, SLA, MOU, NDA, AUP, DPO, PII/PHI, GDPR, HIPAA, PCI DSS, SOC 2, ISO 27001, NIST CSF.

<strong>Attacks</strong> (the villains, here so you can spot them and defend): DoS/DDoS, MITM/on-path, XSS, CSRF, SQLi, RCE, SSRF, BEC, APT, C2, RAT, ARP/DNS spoofing, VLAN hopping, zero-day.

<strong>Vulnerabilities</strong> (the catalog of weak spots): CVE, CVSS, CWE, CPE, KEV, EPSS, SBOM, SAST/DAST/SCA.

<strong>Crypto</strong>: AES, RSA, ECC, DH/ECDH, SHA, HMAC, MAC, AEAD, GCM, KDF, PKI, CA, CSR, CRL, OCSP, TLS, HSTS, HSM, KMS, PQC.

<strong>Frameworks</strong>: NIST CSF/RMF/800-53, CIS Controls, MITRE ATT&CK, OWASP Top 10, STRIDE, PASTA, Kill Chain.

<strong>AI</strong>: LLM, RAG, MCP, RLHF, ML, DL, CNN, RNN, NLP, ROC/AUC, MLOps.

<strong>Memory tricks</strong> (the cheat codes)
• OSI bottom-up: "Please Do Not Throw Sausage Pizza Away".
• DORA: Discover, Offer, Request, Acknowledge. A device asking for an address, in four awkward steps.
• PICERL: Prepare, Identify, Contain, Eradicate, Recover, Lessons learned.
• STRIDE: Spoofing, Tampering, Repudiation, Information disclosure, DoS, Elevation.
• TCP handshake: SYN, SYN-ACK, ACK. "Hi." "Hi, you there?" "Yep."
• MFA factors: know, have, are, (somewhere you are).
• Risk responses: mitigate, transfer, avoid, accept.
• Backups: 3-2-1.
• NIST CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover.
• Order of volatility (what vanishes first when the power dies): registers/cache, RAM, network state, disk, remote logs, backups.
• Controls: technical, managerial, operational, physical.
• Types: preventive, deterrent, detective, corrective, compensating, directive.`,
      memory: 'Make flashcards for any acronym that trips you three times. The brain only keeps the gossip it is forced to repeat. Recall it, do not just reread it.',
      examTip: 'On the exam, expand each acronym in your head. Plot twist: half the answers are hiding in the words themselves.',
      facts: ["CIA and AAA", "SIEM, SOAR, EDR", "PICERL", "STRIDE", "OSI mnemonic", "3-2-1 backups"]
    },
    {
      id: 'ref-exam-checklist', title: 'Cheat Sheet: Study Plan and Exam-Day Checklist', tags: ['ref'],
      chain: ["Pick the exam", "Study in blocks", "Practice questions", "Hands-on labs", "Exam-day tactics"],
      blurb: 'Okay, so here is a simple plan for Network+ (N10-009) and Security+ (SY0-701), plus the tactics that save points. Always confirm current exam details on the official CompTIA site, because exams change.',
      detail: `Okay, so you want the cert. Here is the plan, the stats, and the exam-day tea.

<strong>Network+ N10-009 domains</strong> (approximate weights): Networking Concepts 23%, Network Implementation 20%, Network Operations 19%, Network Security 14%, Network Troubleshooting 24%. Plot twist: troubleshooting is the biggest slice, so practice fixing things, not just memorizing.

<strong>Security+ SY0-701 domains</strong>: General Security Concepts 12%, Threats, Vulnerabilities and Mitigations 22%, Security Architecture 18%, Security Operations 28%, Security Program Management and Oversight 20%. Operations is the heavyweight here.

<strong>Format (check CompTIA for current)</strong>: up to about 90 questions in 90 minutes: multiple choice plus performance-based questions (PBQs, mini hands-on simulations). Network+ passing score 720 (100 to 900 scale), Security+ 750.

<strong>8-week plan (example, 8 to 10 hours/week)</strong>
• Weeks 1-2: foundations and networking concepts (this course: Foundations, Network+).
• Weeks 3-5: Security+ domains in order, with notes and flashcards.
• Week 6: weak areas and hands-on labs (Packet Tracer, Wireshark, a SIEM demo, TryHackMe paths).
• Week 7: full practice exams under timed conditions, review every wrong answer. Yes, every one. The wrong answers are where the juicy lessons hide.
• Week 8: light review, acronyms, ports, subnetting drills, rest. Do not cram all night. Sleep is a study tool.

<strong>Study methods that work</strong>
• <strong>Active recall</strong>: use the Today quiz and mark concepts only when you can explain them in your own words. If you cannot retell the gossip, you do not know it yet.
• <strong>Spaced repetition</strong>: revisit after 1 day, 1 week, 1 month.
• <strong>Teach it</strong>: explain a concept like gossip to a friend.
• <strong>Hands-on</strong>: build a small lab, capture packets, set up firewall rules, read logs. Only in your own lab or a legal practice platform, never on systems you do not own or have permission to test.
• <strong>Practice exams</strong> from reputable sources. Aim for consistent 85%+ before booking.
• Do not rely on "brain dumps". They are unethical, against exam rules, and also often wrong.

<strong>Exam-day tactics</strong>
• Read the whole question and every option. Watch for FIRST, BEST, MOST, LEAST, NOT. Those little words are the trap doors.
• Eliminate obviously wrong answers, then choose between the remaining ones.
• Think like a security manager, not a hacker: the "best" answer is often the most comprehensive, policy-aligned, least-privilege, or cheapest effective one.
• <strong>Flag and skip</strong> hard questions, return later.
• PBQs are at the start: skip them, do them after the multiple choice if time is short.
• Keep an eye on time: about 1 minute per question.
• Write down port numbers, subnet tables and mnemonics on the provided whiteboard when the test starts. Dump your brain before it panics.
• Stay calm. If stuck, return to the principle: confidentiality, integrity, availability, least privilege, defense in depth.

<strong>After passing</strong>: add it to your profile, keep learning (CySA+, PenTest+, cloud certs, CISSP later), build projects, and keep your certification current (continuing education).

<strong>Remember the bigger picture</strong>: the goal is not a badge, it is the ability to protect systems and people. Keep building labs and writing up what you learn.

<strong>Suite tip</strong>: use the Connections graph to see how topics link (networking to attacks to defenses to crypto), and track your progress in the pill at the top.`,
      memory: 'Learn, lab, quiz, repeat. And on exam day: slow down on the first read, because the answer is often hiding in one tiny word like NOT.',
      examTip: 'Skip PBQs at first. Bank the easy multiple-choice points, then spend the leftover time on the simulations with a clear head. Sneaky, but legal.',
      facts: ["Network+ N10-009: 5 domains", "Security+ SY0-701: 5 domains", "About 90 questions in 90 minutes", "Skip PBQs first", "Aim for 85%+ on practice exams", "Verify current details with CompTIA"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);

