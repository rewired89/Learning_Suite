/* WHITE HAT: ethical hacking, terminal and Python missions for CyberGuide. Gossip voice, no em dashes, authorized lab only. */
const CYBER_MISSIONS = (() => {
  const M = []
  const CY = '#00e5ff', MG = '#ff2d78', GR = '#2ee6a6', AM = '#ffb454'
  const L = out => out.trim().split('\n').map(s => s.trimEnd())
  const got = out => 'Your output was:\n' + (out.trim() ? out.trim() : '(nothing, did you forget print?)')

  /* ============ 1. SHELL ============ */
  const FS1 = () => ({ home: { rookie: { 'notes.txt': 'Welcome to the lab, rookie.\nEvery hacker lives in the terminal.\nLook inside the projects folder.\n', projects: { 'todo.txt': '1. learn the terminal\n2. learn Python\n3. learn to hack the right way (WITH permission)\n' }, '.secret_tip': 'Hidden files start with a dot. Admins hide config files this way.\nHidden is not the same as safe.\n' } } })
  M.push({
    id: 'shell', title: 'Meet the terminal', goal: 'Move around a computer using only text commands.', teaches: 'Terminal, pwd, ls, cd, cat, hidden files',
    job: 'Order up: use a real-feeling Linux terminal (a safe simulation) to look around, open a folder, read a file, and find a hidden one.',
    intro: 'Okay so hackers do not click icons, they type commands. A terminal is a window where you type a command and the computer answers in text. This one is a safe pretend computer, so you cannot break anything.',
    concepts: ['command-line-essentials', 'os-basics', 'ethics-law'],
    steps: [
      { id: 'pwd', text: 'Ask where you are: type pwd', how: 'Click the terminal, type  pwd  and press Enter. It means "print working directory".' },
      { id: 'ls', text: 'List what is here: type ls', how: 'Type  ls  and press Enter. Folders end with a slash.' },
      { id: 'cd', text: 'Walk into the projects folder: cd projects', how: 'Type  cd projects  (cd means "change directory").' },
      { id: 'cat', text: 'Read the file inside: cat todo.txt', how: 'Type  cat todo.txt  to print the file on screen.' },
      { id: 'hidden', text: 'Go back (cd ..) and show hidden files: ls -a', how: 'Type  cd ..  to step back out, then  ls -a  (-a means "all").' },
      { id: 'secret', text: 'Read the hidden file: cat .secret_tip', how: 'Type  cat .secret_tip  (the dot is part of the name).' },
    ],
    tea: [
      { title: 'The terminal is just a conversation', text: 'You type a command, the computer runs it and prints the answer. The thing taking your commands is called the shell. Why do hackers love it? It is fast, it can be automated with scripts, and servers in the real world often have no mouse at all.' },
      { title: 'Where am I and what is here', text: 'pwd tells you your location (a path like /home/rookie). ls lists what is in the folder. cd walks into a folder, and cd .. walks back out. cat prints a file. Those five commands are 80 percent of daily terminal life.' },
      { title: 'Hidden files', text: 'A file whose name starts with a dot is hidden from a normal ls. You found .secret_tip with ls -a. Configuration files, saved passwords and history live in hidden files, which is exactly why attackers look there first, and why defenders must protect them.' },
      { title: 'Why this matters later', text: 'Every later mission is built on these commands: reading logs, running scans, checking what is on a server. You are now officially terminal literate.' },
    ],
    learned: ['pwd, ls, cd and cat are the core commands.', 'cd .. goes up one folder.', 'ls -a reveals hidden files that start with a dot.'],
    hints: ['Type commands in the black box and press Enter.', 'Type help to see every command.', 'Hidden files need ls -a in the right folder.'],
    build(ctx) {
      const { h } = ctx
      const t = CodeLab.terminal({ fs: FS1(), welcome: 'Safe practice terminal. Type help if you get lost.', onCommand: (line, out, isErr, st) => {
        if (isErr) return
        if (line === 'pwd') ctx.mark('pwd'); if (/^ls(\s|$)/.test(line)) ctx.mark('ls'); if (/^cd\s+projects\/?$/.test(line) && st.cwd.endsWith('/projects')) ctx.mark('cd')
        if (/^cat\s+(\S*\/)?todo\.txt$/.test(line)) ctx.mark('cat'); if (/^ls\s+(-\w*a\w*)/.test(line) && st.cwd === '/home/rookie') ctx.mark('hidden'); if (/^cat\s+(\S*\/)?\.secret_tip$/.test(line)) ctx.mark('secret')
      } })
      ctx.el.append(h('div', { class: 'gk-lab' }, t.el)); t.focus(); ctx.result('idle', 'A fresh terminal', 'Start with pwd.')
    }
  })

  /* ============ 2. LOGS ============ */
  const logLines = (() => { const a = []; const T = n => `Jan 07 03:${String(10 + n).padStart(2, '0')}:${String((n * 7) % 60).padStart(2, '0')}`
    const ev = [['OK', 'alice', '192.0.2.10'], ['FAILED', 'root', '203.0.113.9'], ['FAILED', 'root', '203.0.113.9'], ['FAILED', 'admin', '203.0.113.9'], ['FAILED', 'alice', '192.0.2.10'], ['OK', 'alice', '192.0.2.10'], ['FAILED', 'root', '203.0.113.9'], ['FAILED', 'admin', '203.0.113.9'], ['FAILED', 'root', '203.0.113.9'], ['FAILED', 'test', '198.51.100.4'], ['FAILED', 'root', '203.0.113.9'], ['FAILED', 'root', '203.0.113.9'], ['FAILED', 'test', '198.51.100.4'], ['FAILED', 'root', '203.0.113.9'], ['OK', 'bob', '192.0.2.33']]
    ev.forEach(([s, u, ip], i) => a.push(`${T(i)} sshd: ${s === 'OK' ? 'Accepted' : 'FAILED'} password for ${u} from ${ip}`)); return a.join('\n') + '\n' })()
  M.push({
    id: 'logs', title: 'Read the logs', goal: 'Use grep and pipes to spot an attacker in a log file.', teaches: 'Logs, grep, pipes, wc, spotting brute force',
    job: 'Order up: a server wrote down every login attempt. Dig through the log with grep and find who is hammering the front door.',
    intro: 'Servers keep a diary of everything that happens, called logs. When something suspicious happens, defenders read the logs. The trick is that logs can have thousands of lines, so we use grep to filter them.',
    concepts: ['monitoring-siem', 'incident-response', 'command-line-essentials'],
    steps: [
      { id: 'cd', text: 'Walk into the logs folder', how: 'Type  cd logs  and press Enter.' },
      { id: 'cat', text: 'Read the whole log: cat auth.log', how: 'Type  cat auth.log . It is a list of login attempts.' },
      { id: 'grep', text: 'Show only the failures: grep FAILED auth.log', how: 'Type  grep FAILED auth.log  (grep prints only the lines that contain the word).' },
      { id: 'count', text: 'Count them: grep -c FAILED auth.log', how: 'Type  grep -c FAILED auth.log  or  grep FAILED auth.log | wc -l . The | sends one command output into the next.' },
      { id: 'quiz', text: 'Answer: who is attacking?', how: 'Look at which IP address shows up again and again.' },
    ],
    tea: [
      { title: 'Logs are the black box recorder', text: 'Every login attempt, every error, every file access can be written to a log. The auth log you read lists the time, the service (sshd is the remote login service), whether it worked and which user and IP address tried. After an incident, logs are how you reconstruct what happened.' },
      { title: 'grep is a metal detector', text: 'grep FAILED auth.log printed only the lines with FAILED. The -c flag counted them instead of showing them. The pipe | feeds the output of one command into another, so  grep FAILED auth.log | wc -l  means "filter the failures, then count the lines". Tiny commands chained together are the Unix superpower.' },
      { title: 'Spotting a brute force', text: 'Look at the IP 203.0.113.9: lots of FAILED attempts in under 4 minutes, trying root and admin, the usual lazy guesses. That pattern is a brute-force attack: guessing passwords really fast. A normal user mistypes once and then succeeds, like alice did.' },
      { title: 'What defenders do about it', text: 'Block the IP, lock accounts after a few failures, require multi-factor authentication, and never allow direct root login. Next time, you will write a Python script that does this detection for you. (Those IPs are from a range reserved for documentation, nobody real owns them.)' },
    ],
    learned: ['Logs record what happened on a system.', 'grep filters lines, wc -l counts them, and | chains commands.', 'Many failed logins from one IP in a short time looks like brute force.'],
    hints: ['cd logs first.', 'grep FAILED auth.log shows only failures.', 'The attacker tries again and again from the same address.'],
    build(ctx) {
      const { h } = ctx
      const fs = FS1(); fs.home.rookie.logs = { 'auth.log': logLines }
      const t = CodeLab.terminal({ fs, welcome: 'Log room. Try: cd logs', onCommand: (line, out, isErr, st) => {
        if (isErr) return
        if (/^cd\s+logs\/?$/.test(line)) ctx.mark('cd'); if (/^cat\s+(\S*\/)?auth\.log$/.test(line)) ctx.mark('cat'); if (/^grep\s+(-\w+\s+)*"?FAILED"?\s+(\S*\/)?auth\.log$/.test(line)) ctx.mark('grep')
        if (/FAILED/.test(line) && (/grep\s+-c/.test(line) || /wc\s+-l/.test(line)) && /^\d+$/.test(out.trim())) { ctx.mark('count'); ctx.result('success', `${out.trim()} failed logins`, 'That is a lot of failures in a few minutes. Who is behind them?') }
      } })
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, t.el), quizBox); t.focus()
      ctx.quiz(quizBox, [{ q: 'Which IP address looks like the attacker?', correct: 1, options: [
        { text: '192.0.2.10 (alice)', why: 'Alice mistyped once, then logged in successfully. Normal human behavior.' },
        { text: '203.0.113.9', why: 'Yes. Many failures in minutes, trying root and admin. Classic brute force.' },
        { text: '198.51.100.4', why: 'Two failed tries on the test account is a bit odd, but nowhere near as aggressive.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Count the FAILED lines for each IP address.') })
      ctx.result('idle', 'Log room', 'Type cd logs, then cat auth.log.')
    }
  })

  /* ============ Python missions ============ */
  const pyMission = (cfg) => M.push(Object.assign({}, cfg, { build(ctx) {
    const { h } = ctx
    const ed = CodeLab.editor({ tasks: cfg.tasks, prelude: cfg.prelude, onPass: t => { ctx.mark(t.id); ctx.result('success', 'Task complete', t.win || 'Your output matches. Nice.'); if (ed.done.size === cfg.tasks.length) ctx.cheer() }, onFail: (t, why) => ctx.mistake('code-' + t.id, 'Not yet, but you are close. Read the expected output and compare line by line.') })
    ctx.el.append(h('div', { class: 'gk-lab' }, ed.el)); ctx.result('idle', 'Python lab', 'Pick a task tab, write code, press Run.')
  } }))

  pyMission({
    id: 'py1', title: 'Say hello in Python', goal: 'print, variables, f-strings and math.', teaches: 'Python basics: print, variables, strings, f-strings, arithmetic',
    job: 'Order up: write your first three Python programs. Python is the hacker\'s favorite language because it reads almost like English.',
    intro: 'Python is a programming language: you write instructions, the computer follows them. A program is just a list of instructions. Press Run (or Ctrl+Enter) and the output appears below.',
    concepts: ['command-line-essentials', 'os-basics', 'labs-learning-path'],
    steps: [{ id: 't1', text: 'Task 1: print the exact text Hello, hacker!', how: 'Type print("Hello, hacker!") with that exact text inside the quotes.' }, { id: 't2', text: 'Task 2: a variable and an f-string', how: 'Put text in name, then print(f"Hi, {name}!").' }, { id: 't3', text: 'Task 3: do math in code', how: 'Multiply 60 * 60 * 24 and print the result.' }],
    tea: [
      { title: 'print shows things', text: 'print("Hello, hacker!") tells Python to show some text on the screen. Text in quotes is called a string. Quotes can be single or double, but they must match and close. The parentheses hold what you are printing.' },
      { title: 'Variables are labeled boxes', text: 'name = "Ada" puts the text Ada into a box labeled name. Later you can use the box by its label. An f-string, written like f"Hi, {name}!", pastes the contents of a variable into the middle of some text. The f in front is not optional, it is what makes the curly braces work.' },
      { title: 'Python is a calculator', text: '60 * 60 * 24 is the seconds in a day: 86,400. Python uses + - * / for math, ** for power (2 ** 10 is 1024), // for whole-number division and % for the remainder. Remember order of operations from the math game, Python follows it too.' },
      { title: 'Why hackers use Python', text: 'It is quick to write, and there is a library for almost everything: scanning, parsing logs, talking to websites, handling encryption. Most security tools you will ever meet are written in Python, and the rest of this game uses it.' },
    ],
    learned: ['print() shows text, and text lives in quotes.', 'A variable is a label for a value, and f-strings insert it into text.', 'Python does math with + - * / and ** for powers.'],
    hints: ['print("Hello, hacker!")', 'name = "Ada" then print(f"Hi, {name}!")', 'print(60 * 60 * 24)'],
    tasks: [
      { id: 't1', title: 'Print', desc: 'Make Python print exactly:  Hello, hacker!', starter: '# Write your code here\n', expect: 'Hello, hacker!', hint: 'print("Hello, hacker!")  Do not forget the quotes and the parentheses.', check: (out) => (out.trim() === 'Hello, hacker!' ? true : got(out)) },
      { id: 't2', title: 'Variables', desc: 'Store a name in a variable called name, then print a greeting with an f-string, for example: Hi, Ada!', starter: 'name = ""\n# now print a greeting using f"Hi, {name}!"\n', expect: 'Hi, Ada!', hint: 'name = "Ada"   then   print(f"Hi, {name}!")', check: (out, code) => (!/name\s*=\s*["'][^"']+["']/.test(code) ? 'Put some text in the variable first, like name = "Ada" (not empty).' : !/f["']/.test(code) ? 'Use an f-string: put an f right before the opening quote.' : /^Hi, .+!$/m.test(out.trim()) ? true : got(out)) },
      { id: 't3', title: 'Math', desc: 'Print the number of seconds in a day by multiplying 60 * 60 * 24 in your code.', starter: '# seconds in a day\n', expect: '86400', hint: 'print(60 * 60 * 24)', check: (out, code) => (out.trim() === '86400' ? (/\*/.test(code) ? true : 'Right number, but make Python do the multiplication with *.') : got(out)) },
    ],
  })

  pyMission({
    id: 'py2', title: 'Loops and decisions', goal: 'for, while and if: make code repeat and choose.', teaches: 'for loops, range, while loops, if/else, len, indentation',
    job: 'Order up: three programs that repeat and decide. You will check passwords, which is exactly what real security scripts do.',
    intro: 'A loop repeats instructions, and an if statement chooses between paths. Both rely on indentation: lines inside a loop or if must be pushed in by 4 spaces. Python uses spaces as punctuation.',
    concepts: ['passwords-mfa', 'command-line-essentials', 'security-controls'],
    steps: [{ id: 't1', text: 'Task 1: count 1 to 5 with a for loop', how: 'for i in range(1, 6): then print(i) indented.' }, { id: 't2', text: 'Task 2: label each password weak or ok', how: 'Use len(pw) < 8 inside a loop with if/else.' }, { id: 't3', text: 'Task 3: a while countdown', how: 'Start n = 3, loop while n > 0, and lower n each time.' }],
    tea: [
      { title: 'for loops walk through things', text: 'for i in range(1, 6): means "run the indented lines for i = 1, then 2, up to 5". range(1, 6) stops BEFORE 6, which trips everybody up once. A for loop can also walk through a list, taking each item in turn.' },
      { title: 'if decides', text: 'if len(pw) < 8: runs the next lines only when that is True, and else: runs when it is not. len() counts characters. The comparison symbols are ==, !=, <, >, <= and >=. A single = stores a value, a double == asks "are they equal?".' },
      { title: 'while repeats until', text: 'A while loop keeps going as long as its condition stays True. You must change something inside the loop (like n = n - 1) or it never stops, which is called an infinite loop. This lab will stop it for you after a while.' },
      { title: 'Security link', text: 'Checking length is the simplest password rule. Real security scripts loop over thousands of accounts, logs or files and apply rules like this to each. Short passwords are weak because there are fewer possible combinations to guess.' },
    ],
    learned: ['for loops repeat over a range or a list.', 'if/else chooses a path, and = is not the same as ==.', 'while loops repeat until their condition is False, so change something inside them.'],
    hints: ['range(1, 6) gives 1 to 5.', 'if len(pw) < 8: print(pw + ": weak")', 'n = n - 1 inside the loop.'],
    tasks: [
      { id: 't1', title: 'Count', desc: 'Use a for loop to print the numbers 1 to 5, one per line.', starter: 'for i in range(1, 6):\n    pass\n', expect: '1\n2\n3\n4\n5', hint: 'Replace pass with print(i), keeping the 4 spaces in front.', check: (out, code) => (!/for\s/.test(code) ? 'Use a for loop.' : L(out).join('|') === '1|2|3|4|5' ? true : got(out)) },
      { id: 't2', title: 'Verdicts', desc: 'For each password print  <password>: weak  if it has fewer than 8 characters, otherwise  <password>: ok', starter: 'passwords = ["123456", "correcthorse", "qwerty", "Tr0ub4dor&3"]\nfor pw in passwords:\n    pass\n', expect: '123456: weak\ncorrecthorse: ok\nqwerty: weak\nTr0ub4dor&3: ok', hint: 'if len(pw) < 8:   print(pw + ": weak")   else:   print(pw + ": ok")  (indent each level by 4 spaces)', check: (out) => (L(out).join('|') === '123456: weak|correcthorse: ok|qwerty: weak|Tr0ub4dor&3: ok' ? true : got(out)) },
      { id: 't3', title: 'Countdown', desc: 'Use a while loop to print 3, 2, 1 on separate lines and then Liftoff!', starter: 'n = 3\n# while n > 0 ...\n', expect: '3\n2\n1\nLiftoff!', hint: 'while n > 0:  then print(n) and n = n - 1 inside, then print("Liftoff!") with no indent after the loop.', check: (out, code) => (!/while\s/.test(code) ? 'Use a while loop.' : L(out).join('|') === '3|2|1|Liftoff!' ? true : got(out)) },
    ],
  })

  pyMission({
    id: 'py3', title: 'Functions, lists and dicts', goal: 'Package code in functions and store data in lists and dictionaries.', teaches: 'def, return, lists, dictionaries, items()',
    job: 'Order up: three programs about ports and services. Real scanners are built from exactly these pieces.',
    intro: 'A function is a named recipe you can reuse. A list is an ordered collection, and a dictionary (dict) is a lookup table of key and value pairs. Together they cover most beginner scripts.',
    concepts: ['tcp-udp-ports', 'network-services', 'labs-learning-path'],
    steps: [{ id: 't1', text: 'Task 1: write a function', how: 'def shout(word): return word.upper() + "!"' }, { id: 't2', text: 'Task 2: filter a list', how: 'Loop over ports and print only those below 1024.' }, { id: 't3', text: 'Task 3: loop over a dict', how: 'for port, name in services.items(): print the f-string.' }],
    tea: [
      { title: 'Functions are recipes', text: 'def shout(word): defines a recipe called shout that takes an input (the parameter word) and gives back a result with return. Calling shout("hello") runs the recipe. Functions stop you from copying the same code ten times, and they let you test one piece at a time.' },
      { title: 'Lists hold many things', text: 'ports = [22, 80, 443] is a list. Positions start at 0, so ports[0] is 22 and ports[-1] is the last one. You can loop over a list, add to it with .append(), and ask for its length with len(). Ports below 1024 are called well-known ports, reserved for standard services.' },
      { title: 'Dicts are lookup tables', text: 'services = {22: "ssh", 80: "http"} maps a key to a value. services[22] gives "ssh". .items() lets you loop over both at once. Port numbers are like apartment numbers on a server: 22 is the remote login door, 80 is the web door, 443 is the secure web door.' },
      { title: 'Why this matters', text: 'A port scanner is basically: for port in ports: try to connect and record what answers. A log analyzer is: for line in lines: count things in a dict. You will build the second one in a couple of missions.' },
    ],
    learned: ['def creates a function and return hands back a result.', 'Lists are ordered and start at position 0.', 'Dicts map keys to values, and .items() loops over both.'],
    hints: ['Indent the function body by 4 spaces.', 'if port < 1024: print(port)', 'print(f"{port} is {name}")'],
    tasks: [
      { id: 't1', title: 'Function', desc: 'Write a function shout(word) that returns the word in capital letters followed by an exclamation mark. Then print(shout("hello")).', starter: '# define shout here\n\nprint(shout("hello"))\n', expect: 'HELLO!', hint: 'def shout(word):\n    return word.upper() + "!"', check: (out, code) => (!/def\s+shout/.test(code) ? 'Define the function with def shout(word):' : out.trim() === 'HELLO!' ? true : got(out)) },
      { id: 't2', title: 'List', desc: 'From the list of ports, print only the well-known ports (below 1024), one per line.', starter: 'ports = [22, 80, 443, 3306, 8080]\nfor port in ports:\n    pass\n', expect: '22\n80\n443', hint: 'if port < 1024:  then print(port) indented under it.', check: (out, code) => (!/if\s/.test(code) ? 'You need an if inside the loop.' : L(out).join('|') === '22|80|443' ? true : got(out)) },
      { id: 't3', title: 'Dict', desc: 'Loop over the services dictionary and print lines like:  22 is ssh', starter: 'services = {22: "ssh", 80: "http", 443: "https"}\n# loop over services.items()\n', expect: '22 is ssh\n80 is http\n443 is https', hint: 'for port, name in services.items():\n    print(f"{port} is {name}")', check: (out) => (L(out).join('|') === '22 is ssh|80 is http|443 is https' ? true : got(out)) },
    ],
  })

  /* ============ 6. SCOPE ============ */
  const SC = { read: false }
  M.push({
    id: 'scope', title: 'Rule one: get permission', goal: 'Authorization, scope and your first port scan, the legal way.', teaches: 'Rules of engagement, scope, ping, nmap port scanning, open ports',
    job: 'Order up: you have been hired to test the ACME Lab network. First read the rules, then check the machines you are allowed to touch.',
    intro: 'This is the line between a hacker and a criminal: permission. A white hat only tests systems they are authorized to test, inside a written scope. Today you will see why, using a simulated lab network.',
    concepts: ['ethics-law', 'pentest-overview', 'recon-osint', 'scanning-enumeration'],
    steps: [
      { id: 'scope', text: 'Read the rules: cat engagement/scope.txt', how: 'Type  cd engagement  then  cat scope.txt . (Or cat engagement/scope.txt.)' },
      { id: 'ping', text: 'Check a host is alive: ping 10.0.0.5', how: 'Type  ping 10.0.0.5 . ping asks "are you there?".' },
      { id: 'scan', text: 'Scan an authorized host: nmap 10.0.0.5', how: 'Type  nmap 10.0.0.5  to list its open ports. Only after reading the scope!' },
      { id: 'oops', text: 'Break it: try to scan 10.0.0.99 (read the scope first to see why not)', how: 'Type  nmap 10.0.0.99  and see what the lab does.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about permission.' },
    ],
    tea: [
      { title: 'Permission is the whole game', text: 'Scanning or testing a system you do not own or have written permission for is illegal in most countries, even if you "meant no harm". Laws like the Computer Fraud and Abuse Act (US) and the Computer Misuse Act (UK) apply. A white hat hacker is simply a hacker with a signed contract. The document that says what you may test is called the scope or rules of engagement.' },
      { title: 'What a port scan tells you', text: 'A computer has 65,535 numbered doors called ports. nmap knocks on them and tells you which are open and what service answered. On 10.0.0.5 you saw ssh on 22 (remote login), http on 80 (a web server). A web server with an old SSH version, or a database port (3306) open to everyone, is a finding a pentester writes up, so the owner can fix it.' },
      { title: 'Why the lab blocked 10.0.0.99', text: 'The scope listed exactly two hosts. The boss\'s laptop was not on the list, so the lab refused. Real networks will not stop you. The only thing stopping you is the contract and your ethics, which is why professionals re-check the scope before every single scan.' },
      { title: 'The professional habits', text: 'Get written authorization. Stay inside the scope. Do no harm, so no denial of service. Handle any data you see responsibly. Report findings clearly so they can be fixed. These habits are what separate a career from a criminal record. Your CyberGuide course covers pentesting methodology and the law in detail.' },
    ],
    learned: ['Always get written permission and read the scope first.', 'A port scan lists open ports and the services behind them.', 'Out-of-scope targets are off limits, no matter how tempting.'],
    hints: ['cd engagement, then cat scope.txt.', 'ping and nmap both take an IP address.', 'The scope lists exactly which IPs are allowed.'],
    build(ctx) {
      const { h } = ctx
      SC.read = false
      const SCOPE = 'RULES OF ENGAGEMENT (read before you touch anything)\nClient: ACME Lab (a fake company for training)\nAuthorized by: Dr. Vale, signed 2025-01-01\n\nIN SCOPE:     10.0.0.5  (web server)\n              10.0.0.6  (database server)\nOUT OF SCOPE: everything else, including 10.0.0.99 (the boss\'s laptop)\n\nRULES: no denial of service, no data theft.\nIf you find real personal data, stop and report it.\n'
      const fs = FS1(); fs.home.rookie.engagement = { 'scope.txt': SCOPE, 'README.txt': 'Your job: find which services are exposed on the in-scope hosts.\nTools: ping, nmap\n' }
      const HOSTS = { '10.0.0.5': { ports: [['22/tcp', 'open', 'ssh', 'OpenSSH 6.6 (OLD version)'], ['80/tcp', 'open', 'http', 'Apache 2.2 (OLD version)']] }, '10.0.0.6': { ports: [['22/tcp', 'open', 'ssh', 'OpenSSH 8.9'], ['3306/tcp', 'open', 'mysql', 'MySQL 5.7 (exposed to the network!)']] } }
      const t = CodeLab.terminal({ fs, welcome: 'ACME Lab testing terminal. Commands: ls, cd, cat, ping <ip>, nmap <ip>', cmds: {
        ping: a => { const ip = a[0]; if (!ip) return { err: 'usage: ping <ip>' }; if (HOSTS[ip]) return `PING ${ip}: 64 bytes, time=0.4 ms\n--- ${ip} is alive ---`; if (ip === '10.0.0.99') return `PING ${ip}: 64 bytes, time=0.6 ms\n--- ${ip} is alive ---\n(Alive does not mean allowed. Check your scope.)`; return { err: `ping: ${ip}: Request timed out` } },
        nmap: a => { const ip = a[0]; if (!ip) return { err: 'usage: nmap <ip>' }
          if (!SC.read) { ctx.mistake('noscope', 'STOP! You have not read scope.txt yet. Rule one of ethical hacking: read the rules before you scan anything.', 'sass'); return { err: 'LAB LOCK: read engagement/scope.txt before scanning anything.' } }
          if (!HOSTS[ip]) { ctx.mark('oops'); ctx.mistake('outscope', `That target is OUT OF SCOPE. The contract only covers 10.0.0.5 and 10.0.0.6. In real life this would be unauthorized access, which is illegal.`, 'sass'); return { err: `LAB BLOCKED: ${ip} is OUT OF SCOPE. Scanning it would be unauthorized.` } }
          ctx.mark('scan'); return `Starting scan of ${ip} (authorized)\nPORT      STATE  SERVICE  VERSION\n` + HOSTS[ip].ports.map(p => p[0].padEnd(9) + ' ' + p[1].padEnd(6) + ' ' + p[2].padEnd(8) + ' ' + p[3]).join('\n') + '\n\nFindings to report: old software versions and exposed services can be exploited by real attackers.' } },
      onCommand: (line, out, isErr) => {
        if (!isErr && /^cat\s+(\S*\/)?scope\.txt$/.test(line)) { SC.read = true; ctx.mark('scope') }; if (!isErr && /^ping\s+10\.0\.0\.[56]$/.test(line)) ctx.mark('ping') } })
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, t.el), quizBox); t.focus()
      ctx.quiz(quizBox, [{ q: 'A friend\'s website looks weak and you "just want to check" its security. What should you do?', correct: 2, options: [
        { text: 'Scan it quickly, you mean no harm', why: 'Intent does not make it legal. Scanning without permission can still be a crime.' },
        { text: 'Scan it but do not exploit anything', why: 'Even scanning can be unauthorized access. Permission has to come first.' },
        { text: 'Ask for written permission first, and stay inside the agreed scope', why: 'Yes. That is the white hat rule: written authorization, defined scope.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think: what separates you from a criminal?') })
      ctx.result('idle', 'ACME Lab', 'First step: cd engagement, then cat scope.txt.')
    }
  })

  /* ============ 7. BRUTE FORCE ============ */
  const toyHash = s => { let h = 7; for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) % 1000003; return h }
  pyMission({
    id: 'brute', title: 'Why weak passwords fall', goal: 'Hashes, wordlists and brute force, then the defenses.', teaches: 'Hashing, dictionary attack, password strength math, lockout',
    job: 'Order up: you have a stolen password HASH from a practice account. Write Python to find the original password from a wordlist, then work out the defenses.',
    intro: 'Good systems never store passwords, they store a hash: a scrambled fingerprint that cannot be reversed. But attackers can still guess passwords, hash each guess, and compare. That is why weak passwords fall in seconds. (Practice account in a toy lab only.)',
    concepts: ['hashing', 'password-hashing-kdf', 'passwords-mfa', 'auth-attacks-defense'],
    prelude: `def toy_hash(text):\n    h = 7\n    for ch in text:\n        h = (h * 31 + ord(ch)) % 1000003\n    return h\ntarget = ${toyHash('dragon')}\nwordlist = ["123456", "password", "qwerty", "letmein", "sunshine", "monkey", "dragon", "admin", "welcome", "football"]`,
    steps: [{ id: 't1', text: 'Task 1: crack the hash with the wordlist', how: 'Loop over wordlist, compare toy_hash(word) with target.' }, { id: 't2', text: 'Task 2: count the combinations', how: 'Use ** to compute 26 ** 4 and 26 ** 8.' }, { id: 't3', text: 'Task 3: add a lockout defense', how: 'Count attempts and stop after 3 with break.' }],
    tea: [
      { title: 'A hash is a fingerprint', text: 'toy_hash("dragon") always gives the same number, and a different word gives a different number. Real hashes (like SHA-256 or bcrypt) work the same way but are far stronger. Websites store the hash, so a stolen database does not directly show the passwords. But you just proved the catch: if the password is a common word, you can hash guesses until one matches.' },
      { title: 'Wordlists beat human habits', text: 'Attackers do not try every combination first, they try the most common passwords: 123456, password, qwerty, dragon. People are predictable, so a short wordlist cracks a shocking number of accounts. Defense: long, unique passwords (a password manager) and slow hashing algorithms made for passwords like bcrypt or Argon2.' },
      { title: 'Length is power', text: '26 ** 4 is about 457 thousand combinations of 4 lowercase letters. 26 ** 8 is about 209 billion. Every extra character multiplies the work by 26 (or more with capitals, digits and symbols). That is why length beats cleverness.' },
      { title: 'Lockout and friends', text: 'Your loop stopped after 3 tries: an account lockout. Real defenses also include rate limiting, multi-factor authentication and alerts for repeated failures (the thing you will script soon). Break + guard = the attacker loses.' },
    ],
    learned: ['Passwords are stored as hashes, but weak ones can be guessed from a wordlist.', 'Each extra character multiplies the guessing work.', 'Lockouts, rate limits and MFA stop brute force.'],
    hints: ['if toy_hash(word) == target: print(word)', 'print(26 ** 4) and print(26 ** 8)', 'if attempts == 3: print("locked out") then break'],
    tasks: [
      { id: 't1', title: 'Crack', desc: 'The variables wordlist, target and the function toy_hash are ready. Loop over wordlist and print the word whose toy_hash equals target.', starter: 'for word in wordlist:\n    pass\n', expect: 'the matching word', hint: 'for word in wordlist:\n    if toy_hash(word) == target:\n        print(word)', check: (out) => (out.trim() === 'dragon' ? true : got(out)), win: 'Cracked: the password was "dragon". A short wordlist was enough.' },
      { id: 't2', title: 'Combos', desc: 'Print the number of possible 4-letter lowercase passwords (26 to the power 4) and then the number of 8-letter ones.', starter: '# use ** for power\n', expect: '456976\n208827064576', hint: 'print(26 ** 4)\nprint(26 ** 8)', check: (out) => (L(out).join('|') === '456976|208827064576' ? true : got(out)) },
      { id: 't3', title: 'Lockout', desc: 'Write the attacker loop with a lockout: print "tried <word>" for each guess, and after the 3rd attempt print "locked out" and stop the loop.', starter: 'attempts = 0\nfor word in wordlist:\n    attempts += 1\n    print("tried", word)\n    # after 3 attempts: print "locked out" and break\n', expect: 'tried 123456\ntried password\ntried qwerty\nlocked out', hint: 'if attempts == 3:\n    print("locked out")\n    break', check: (out, code) => (!/break/.test(code) ? 'Use break to stop the loop.' : L(out).join('|') === 'tried 123456|tried password|tried qwerty|locked out' ? true : got(out)) },
    ],
  })

  /* ============ 8. SQL INJECTION ============ */
  const SQ = { fixed: false, normal: false }
  M.push({
    id: 'sqli', title: 'Fool the login (safely)', goal: 'SQL injection, why it works and how parameterized queries stop it.', teaches: 'SQL injection, string concatenation, parameterized queries, input as data',
    job: 'Order up: a pretend website login is built the WRONG way. Break it in this simulation, then fix it. Never try this on a real site without permission.',
    intro: 'Many websites check logins with a database question written in SQL. If a programmer glues your typed text straight into that question, you can change the question itself. That bug is called SQL injection, and it is still one of the most common web flaws.',
    concepts: ['owasp-top10', 'injection-defense', 'secure-sdlc-devsecops'],
    steps: [
      { id: 'normal', text: 'Log in normally: user admin, password hunter2', how: 'Type admin and hunter2 then press Log in. This is the real login.' },
      { id: 'inject', text: 'Bypass the login: user admin, password  \' OR \'1\'=\'1', how: 'Put admin as user and  \' OR \'1\'=\'1  (starts with a single quote) as the password. Watch the query change.' },
      { id: 'fix', text: 'Turn on parameterized queries and try the same attack again', how: 'Press "Use parameterized query (the fix)", then attack again.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the fix.' },
    ],
    tea: [
      { title: 'The query is just text', text: 'The server built:  SELECT * FROM users WHERE name=\'admin\' AND pass=\'...\'  by pasting your text between the quotes. When you typed  \' OR \'1\'=\'1  the quote closed the password early and added OR \'1\'=\'1, which is always true. The database asked a different question than the programmer intended, and said yes.' },
      { title: 'Data became code', text: 'That is the core of injection (it is number 3 on the OWASP Top 10 list of web risks): input crossing the line and being treated as code. The same idea applies to the operating system, to LDAP and to HTML (XSS). Anywhere you mix commands and data in one string, there is a risk.' },
      { title: 'The fix: parameterized queries', text: 'With a parameterized (prepared) query, the question is sent first with placeholders, and your text is sent separately as pure data. Now  \' OR \'1\'=\'1  is just a weird password that does not match, so it fails. Always use parameters, plus input validation, least-privilege database accounts and a web application firewall as extra layers.' },
      { title: 'Practice legally', text: 'You can try this for real on intentionally vulnerable apps made for learning, like OWASP Juice Shop or DVWA, which you run on your own machine. Never test a live site you do not own. See the Offensive Security section of the course for the full defender-focused picture.' },
    ],
    learned: ['SQL injection happens when user input is glued into a query.', 'Parameterized queries keep input as data, not code.', 'Practice only on your own lab apps.'],
    hints: ['The attack text starts with a single quote.', 'Watch the query preview as you type.', 'After turning on the fix, the same input just fails.'],
    build(ctx) {
      const { h } = ctx
      SQ.fixed = false
      const u = h('input', { 'data-testid': 'sq-user', placeholder: 'username', value: 'admin' }), p = h('input', { 'data-testid': 'sq-pass', placeholder: 'password' }), qv = h('pre', { class: 'gk-ed-out', 'data-testid': 'sq-query' }), res = h('div', { class: 'gk-ed-msg', 'data-testid': 'sq-res' })
      const q = () => (SQ.fixed ? `SELECT * FROM users WHERE name = ? AND pass = ?\n-- data sent separately:  ["${u.value}", "${p.value}"]` : `SELECT * FROM users WHERE name='${u.value}' AND pass='${p.value}'`)
      const upd = () => { qv.textContent = q() }; u.addEventListener('input', upd); p.addEventListener('input', upd)
      const login = h('button', { class: 'gk-btn', 'data-testid': 'sq-login', onclick: () => {
        const un = u.value, pw = p.value, tricky = /'\s*or\s*'?\d'?\s*=\s*'?\d|--|;/i.test(un + pw)
        if (un === 'admin' && pw === 'hunter2') { res.className = 'gk-ed-msg good'; res.textContent = 'Logged in as admin. (Normal login, correct password.)'; ctx.mark('normal'); return }
        if (!SQ.fixed && /'/.test(un + pw)) {
          if (tricky) { res.className = 'gk-ed-msg bad'; res.textContent = 'LOGGED IN AS ADMIN WITHOUT THE PASSWORD! The injected OR \'1\'=\'1 made the whole condition true. This is the vulnerability.'; ctx.mark('inject'); ctx.say('Whoa: the query itself got rewritten by your input. That is why gluing strings is dangerous.', 'sass'); return }
          res.className = 'gk-ed-msg bad'; res.textContent = 'SQL syntax error near your input. A stray quote broke the query: that proves the input is being treated as code.'; return
        }
        res.className = 'gk-ed-msg bad'; res.textContent = SQ.fixed && /'/.test(un + pw) ? 'Login failed. With the fix, your quotes are just harmless data. The attack does not work.' : 'Login failed: wrong username or password.'
        if (SQ.fixed && /'/.test(un + pw)) ctx.mark('fix')
      } }, 'Log in')
      const fx = h('button', { class: 'gk-btn ghost', 'data-testid': 'sq-fix', onclick: () => { SQ.fixed = !SQ.fixed; fx.textContent = SQ.fixed ? 'Parameterized query: ON (secure)' : 'Use parameterized query (the fix)'; upd() } }, 'Use parameterized query (the fix)')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-form' }, u, p, h('div', { class: 'gk-row' }, login, fx)), h('div', { class: 'gk-tag' }, 'The query the server builds (simulation)'), qv, res), quizBox)
      ctx.quiz(quizBox, [{ q: 'What is the best fix for SQL injection?', correct: 0, options: [
        { text: 'Use parameterized queries so input is sent as data, not code', why: 'Yes. The database never mixes your text into the command.' },
        { text: 'Remove all single quotes from the input', why: 'Filtering is fragile and breaks real names like O\'Brien. Parameters are the real fix.' },
        { text: 'Hide the login page', why: 'Hiding is not security. Attackers find pages easily.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which option keeps data away from the command?') })
      upd(); ctx.result('idle', 'A vulnerable login', 'Start with a normal login: admin and hunter2.')
    }
  })

  /* ============ 9. DETECT (blue team) ============ */
  const LOGDATA = (() => { const ev = []; const add = (s, u, ip, n) => { for (let i = 0; i < n; i++) ev.push([s, u, ip]) }
    ev.push(['OK', 'alice', '192.0.2.10']); add('FAILED', 'root', '203.0.113.9', 3); add('FAILED', 'admin', '192.0.2.77', 2); ev.push(['OK', 'bob', '192.0.2.33']); add('FAILED', 'root', '203.0.113.9', 3); add('FAILED', 'test', '198.51.100.4', 2); add('FAILED', 'admin', '192.0.2.77', 4); add('FAILED', 'root', '203.0.113.9', 2); ev.push(['OK', 'alice', '192.0.2.10'])
    return ev.map(([s, u, ip]) => `${s} ${u} from ${ip}`) })()
  const FAILCOUNT = {}; LOGDATA.forEach(l => { if (l.startsWith('FAILED')) { const ip = l.split(' ').pop(); FAILCOUNT[ip] = (FAILCOUNT[ip] || 0) + 1 } })
  const TOTALFAIL = Object.values(FAILCOUNT).reduce((a, b) => a + b, 0)
  pyMission({
    id: 'detect', title: 'Catch the attacker', goal: 'Blue team: write a Python script that finds brute-force attackers in a log.', teaches: 'Log parsing, split, dictionaries as counters, thresholds, defensive automation',
    job: 'Order up: a log list called log is ready. Write Python to count failed logins, count them per IP address, and print a BLOCK list.',
    intro: 'Defenders (the blue team) do not read logs by eye, they script it. Today you will write the kind of tool that powers real intrusion detection. The variable log is a list of text lines, ready to use.',
    concepts: ['monitoring-siem', 'incident-response', 'security-controls', 'defense-in-depth'],
    prelude: 'log = ' + JSON.stringify(LOGDATA),
    steps: [{ id: 't1', text: 'Task 1: count the failed logins', how: 'Loop over log and add 1 when the line starts with FAILED.' }, { id: 't2', text: 'Task 2: count failures per IP', how: 'Use a dict: counts[ip] = counts.get(ip, 0) + 1' }, { id: 't3', text: 'Task 3: print a BLOCK list', how: 'For IPs with more than 5 failures print BLOCK <ip>.' }],
    tea: [
      { title: 'Scripts beat eyeballs', text: 'A server can write millions of log lines a day. A ten-line script finds the pattern in a blink. This is what a SIEM (security information and event management) tool does at scale: collect logs, parse them, count, alert.' },
      { title: 'The dictionary as a counter', text: 'counts.get(ip, 0) + 1 reads "the current count for this IP, or 0 if we have never seen it, plus one". Doing that for every FAILED line gives you a tally per IP. This tally trick is one of the most useful patterns in all of Python.' },
      { title: 'Thresholds', text: 'A single failure is normal. More than 5 from one IP is suspicious. Choosing the threshold is a design decision: too low and you block real users who forgot their password, too high and attackers slip through. Real systems also look at time windows, like 5 failures in 1 minute.' },
      { title: 'What happens next', text: 'The BLOCK list would feed a firewall rule or a fail2ban-style tool that bans the IP for a while. Detection, response, repeat. You just built the detection half of that loop. (All IPs here are from ranges reserved for documentation.)' },
    ],
    learned: ['Scripts can analyze logs much faster than people.', 'A dictionary with .get(key, 0) + 1 is a counter.', 'A threshold turns counts into a decision.'],
    hints: ['if line.startswith("FAILED"): failed += 1', 'ip = line.split()[-1] gets the last word of the line.', 'if counts[ip] > 5: print("BLOCK", ip)'],
    tasks: [
      { id: 't1', title: 'Count', desc: 'Print how many lines in log start with FAILED.', starter: 'failed = 0\nfor line in log:\n    pass\nprint(failed)\n', expect: String(TOTALFAIL), hint: 'Inside the loop: if line.startswith("FAILED"):  then failed += 1 (indent twice).', check: (out) => (out.trim() === String(TOTALFAIL) ? true : got(out)) },
      { id: 't2', title: 'Per IP', desc: 'Count failed logins per IP address and print one line per IP like:  203.0.113.9 8', starter: 'counts = {}\nfor line in log:\n    if line.startswith("FAILED"):\n        ip = line.split()[-1]\n        # add 1 to counts[ip]\nfor ip in counts:\n    print(ip, counts[ip])\n', expect: Object.entries(FAILCOUNT).map(([k, v]) => k + ' ' + v).join('\n'), hint: 'counts[ip] = counts.get(ip, 0) + 1', check: (out) => { const exp = Object.entries(FAILCOUNT).map(([k, v]) => k + ' ' + v).sort().join('|'); return L(out).slice().sort().join('|') === exp ? true : got(out) } },
      { id: 't3', title: 'Block list', desc: 'Print BLOCK <ip> for every IP with MORE than 5 failed logins.', starter: 'counts = {}\nfor line in log:\n    if line.startswith("FAILED"):\n        ip = line.split()[-1]\n        counts[ip] = counts.get(ip, 0) + 1\n# print BLOCK <ip> when the count is more than 5\n', expect: Object.entries(FAILCOUNT).filter(([k, v]) => v > 5).map(([k]) => 'BLOCK ' + k).join('\n'), hint: 'for ip in counts:\n    if counts[ip] > 5:\n        print("BLOCK", ip)', check: (out) => { const exp = Object.entries(FAILCOUNT).filter(([k, v]) => v > 5).map(([k]) => 'BLOCK ' + k).sort().join('|'); return L(out).slice().sort().join('|') === exp ? true : got(out) } },
    ],
  })

  /* ============ 10. CTF ============ */
  const caesar = (s, k) => s.replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + k + 26) % 26 + 65))
  const FLAG = 'FLAG{WHITE_HATS_ASK_FIRST}', CIPHER = caesar(FLAG, 7)
  M.push({
    id: 'ctf', title: 'Capture the flag', goal: 'Put it all together: terminal clues, a Python decoder and a flag.', teaches: 'CTF workflow, reading clues, decoding a Caesar cipher with Python, submitting a flag',
    job: 'Order up: the final challenge. Use the terminal to read the clues, write Python to decode the secret, then submit the flag. This is how capture-the-flag (CTF) contests work.',
    intro: 'A CTF is a hacking sport: puzzles hide a secret string called a flag, and you earn points for finding it. They are legal and everybody involved agreed to it. Time to use everything you learned.',
    concepts: ['classical-cryptanalysis', 'ethics-law', 'labs-learning-path', 'crypto-mistakes-applied'],
    prelude: `ciphertext = "${CIPHER}"`,
    steps: [
      { id: 'readme', text: 'Read the rules: cat readme.txt', how: 'In the terminal: cd ctf, then cat readme.txt.' },
      { id: 'clue', text: 'Read the clue: cat clue.txt', how: 'Type cat clue.txt and look for the shift number.' },
      { id: 'cipher', text: 'Look at the secret: cat cipher.txt', how: 'Type cat cipher.txt. It looks like gibberish.' },
      { id: 'decode', text: 'Decode it in Python (the editor below)', how: 'Use the code starter: move each letter back by the shift, wrapping around the alphabet.' },
      { id: 'submit', text: 'Submit the flag: submit FLAG{...}', how: 'Type submit followed by the decoded flag in the terminal.' },
    ],
    tea: [
      { title: 'How a CTF works', text: 'Organizers hide a flag in a puzzle: a crypto cipher, a web bug, a hidden file. You solve it and submit the flag to prove it. CTFs are the best way to practice because the targets are built to be attacked, with permission. Great beginner platforms: picoCTF, TryHackMe and OverTheWire.' },
      { title: 'Caesar cipher, again', text: 'You met this in the math game: each letter is shifted by a key. To decode, shift back. In Python: chr((ord(ch) - 65 - shift) % 26 + 65). ord() turns a letter into its number (A is 65), the % 26 wraps around the alphabet, and chr() turns the number back into a letter. Non-letters like { } and _ were left alone.' },
      { title: 'The workflow is the skill', text: 'Read the rules, gather clues, understand the problem, write a small tool, test it, submit. Most real security work is exactly this loop: not magic keyboard typing, but careful reading and small scripts.' },
      { title: 'Where to go from here', text: 'Keep going with the CyberGuide course: networking, Security+, pentest methodology, cryptography. Practice only on your own labs and CTF platforms. The flag said it best: white hats ask first.' },
    ],
    learned: ['CTFs are legal hacking games with hidden flags.', 'ord() and chr() let Python shift letters.', 'The workflow is read, gather clues, build a tool, submit.'],
    hints: ['cd ctf first, then cat each file.', 'The shift is the number of letters in ETHICAL.', 'result += chr((ord(ch) - 65 - shift) % 26 + 65)'],
    build(ctx) {
      const { h } = ctx
      const fs = FS1(); fs.home.rookie.ctf = { 'readme.txt': 'CAPTURE THE FLAG (authorized practice challenge)\nGoal: find the flag. It looks like FLAG{...}\nRules: only touch files in this folder. Have fun.\n', 'clue.txt': 'The secret in cipher.txt was scrambled with a Caesar shift.\nThe shift is the number of letters in the word ETHICAL.\nUse Python to undo it.\n', 'cipher.txt': CIPHER + '\n' }
      const t = CodeLab.terminal({ fs, welcome: 'CTF terminal. Start with: cd ctf', cmds: { submit: a => { if (a[0] === FLAG) { ctx.mark('submit'); return 'CORRECT! Flag captured: ' + FLAG + '\nYou are officially a white hat.' } return { err: 'Not the flag. Decode cipher.txt with the right shift.' } } }, onCommand: (line, out, isErr) => {
        if (isErr) return; if (/^cat\s+(\S*\/)?readme\.txt$/.test(line)) ctx.mark('readme'); if (/^cat\s+(\S*\/)?clue\.txt$/.test(line)) ctx.mark('clue'); if (/^cat\s+(\S*\/)?cipher\.txt$/.test(line)) ctx.mark('cipher') } })
      const ed = CodeLab.editor({ prelude: `ciphertext = "${CIPHER}"`, onPass: () => { ctx.mark('decode'); ctx.result('success', 'Decoded!', 'Now go back to the terminal and submit the flag.') }, onFail: () => ctx.mistake('code-decode', 'The output is not the flag yet. Check the shift number and the wrap-around math.'), tasks: [
        { id: 'decode', title: 'Decoder', desc: 'The variable ciphertext holds the secret (same text as cipher.txt). Move every capital letter back by the shift (7) and print the decoded text.', starter: 'shift = 7\nresult = ""\nfor ch in ciphertext:\n    if ch.isalpha():\n        pass  # move the letter back by shift places\n    else:\n        result += ch\nprint(result)\n', expect: 'FLAG{...}', hint: 'result += chr((ord(ch) - 65 - shift) % 26 + 65)', check: (out) => (out.trim() === FLAG ? true : got(out)), win: 'You decoded the flag. Copy it into the terminal with submit.' }] })
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag' }, 'Terminal'), t.el, h('div', { class: 'gk-tag', style: 'margin-top:12px' }, 'Python decoder'), ed.el)); t.focus(); ctx.result('idle', 'The final challenge', 'Start in the terminal: cd ctf')
    }
  })

  /* ============ PART 2 ============ */
  /* P1. PERMISSIONS */
  M.push({
    id: 'perms', title: 'Who may touch this file?', goal: 'Linux permissions, chmod and why open files are a problem.', teaches: 'ls -l, rwx, chmod numeric and symbolic, least privilege',
    job: 'Order up: audit a small Linux folder. Read the permission strings, lock down a secrets file that everybody can read and write, and make a script runnable.',
    intro: 'Linux security starts with one question: who owns this file and who may touch it? Every file has an owner, a group and permissions for three crowds: the owner, the group and everybody else. Each crowd gets read (r), write (w) and execute (x).',
    concepts: ['linux-permissions-users', 'least-privilege-zero-trust', 'command-line-essentials', 'privilege-escalation-defense'],
    steps: [
      { id: 'ls', text: 'Read the permissions: ls -l', how: 'Type  ls -l  inside the lab folder. Each line starts with something like -rw-r--r--' },
      { id: 'secret', text: 'Lock down secrets.txt so others cannot read or write it', how: 'Type  chmod 600 secrets.txt  (6 = read and write for the owner, 0 = nothing for group, 0 = nothing for others).' },
      { id: 'exec', text: 'Make deploy.sh runnable by the owner', how: 'Type  chmod +x deploy.sh  or  chmod 750 deploy.sh . Then check with ls -l.' },
      { id: 'quiz', text: 'Answer: what does 750 mean?', how: 'Think r=4, w=2, x=1 and add them up for each crowd.' },
    ],
    tea: [
      { title: 'Reading the string', text: '-rw-r--r-- is: a file (-), then owner rw-, group r--, others r--. Three crowds, three letters each. A dash means that right is missing. A leading d means directory. Once you read these fluently, every Linux machine becomes an open book.' },
      { title: 'Numbers are just addition', text: 'r is 4, w is 2, x is 1. So rw- is 4 + 2 = 6, r-x is 4 + 1 = 5, rwx is 7, and --- is 0. That is why chmod 600 means owner read and write, nobody else anything. And 750 is rwx for the owner, r-x for the group and nothing for others.' },
      { title: 'Why secrets.txt was dangerous', text: 'It was readable and writable by everyone. Any user, or any program running as any user, could steal the content or change it. Private keys, password files and config with credentials should be 600 or stricter. SSH even refuses to use a private key that is too open.' },
      { title: 'Least privilege in miniature', text: 'Give each file the minimum rights it needs: read-only for things people must read, execute only on programs, nothing for strangers. Misconfigured permissions are one of the most common ways a small foothold turns into root. You will hunt them in the privilege escalation card.' },
    ],
    learned: ['A permission string has three crowds: owner, group, others.', 'r=4, w=2, x=1, so 750 means rwx for owner, r-x for group, nothing for others.', 'Secrets should be 600 or stricter.'],
    hints: ['Use cd lab first.', 'chmod 600 secrets.txt', 'chmod +x deploy.sh'],
    build(ctx) {
      const { h } = ctx
      const P = { 'notes.txt': 'rw-r--r--', 'secrets.txt': 'rw-rw-rw-', 'deploy.sh': 'rw-r--r--', 'readme.md': 'rw-r--r--' }
      const files = { 'notes.txt': 'Weekly lab notes.\n', 'secrets.txt': 'db_password=CorrectHorseBatteryStaple\napi_key=FAKE-1234-NOT-REAL\n', 'deploy.sh': '#!/bin/bash\necho deploying the lab app\n', 'readme.md': 'Audit these files. Who may touch what?\n' }
      const fs = FS1(); fs.home.rookie.lab = { ...files }
      const sym = m => { let n = 0; for (const c of m) n = n * 2 + (c === '-' ? 0 : 1); return n }
      const num = mode => [0, 3, 6].map(i => sym(mode.slice(i, i + 3))).join('')
      const fromNum = d => d.split('').map(x => ((+x & 4) ? 'r' : '-') + ((+x & 2) ? 'w' : '-') + ((+x & 1) ? 'x' : '-')).join('')
      const t = CodeLab.terminal({ fs, welcome: 'Permission audit. Try: cd lab then ls -l', cmds: {
        ls: (a, c) => { const flags = a.filter(x => x.startsWith('-')).join(''); const inLab = c.cwd.endsWith('/lab'); const names = inLab ? Object.keys(files).sort() : null
          if (!inLab) { const dir = c.cwd === '/home/rookie' ? ['lab/', 'notes.txt', 'projects/'] : ['(empty)']; return dir.join('  ') }
          if (flags.includes('l')) return names.map(n => `-${P[n]} 1 rookie rookie ${String(files[n].length).padStart(4)} ${n}`).join('\n'); return names.join('  ') },
        chmod: a => { if (a.length < 2) return { err: 'usage: chmod MODE FILE   (example: chmod 600 secrets.txt)' }; const [mode, f] = a; if (!(f in P)) return { err: `chmod: cannot access '${f}': No such file or directory (are you inside the lab folder?)` }
          let cur = P[f]; if (/^[0-7]{3}$/.test(mode)) cur = fromNum(mode)
          else { const m = /^([ugoa]*)([+-])([rwx]+)$/.exec(mode); if (!m) return { err: `chmod: invalid mode: '${mode}'` }; const who = m[1] || 'a', arr = cur.split(''); const idx = { u: [0], g: [3], o: [6], a: [0, 3, 6] }; const bit = { r: 0, w: 1, x: 2 }; for (const w of who.split('')) for (const base of idx[w]) for (const r of m[3]) arr[base + bit[r]] = m[2] === '+' ? r : '-'; cur = arr.join('') }
          P[f] = cur; if (f === 'secrets.txt' && cur.slice(6) === '---' && cur.slice(3, 6) !== 'rwx') ctx.mark('secret'); if (f === 'deploy.sh' && cur[2] === 'x') ctx.mark('exec'); return '' } },
        onCommand: (line, out, isErr) => { if (!isErr && /^ls\s+-\w*l/.test(line) && out.includes('secrets.txt')) ctx.mark('ls') } })
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, t.el), quizBox); t.focus()
      ctx.quiz(quizBox, [{ q: 'chmod 750 gives which permissions?', correct: 1, options: [
        { text: 'rwx for everyone', why: 'That would be 777, which is almost always a bad idea.' },
        { text: 'rwx for the owner, r-x for the group, nothing for others', why: 'Yes. 7 = 4+2+1, 5 = 4+1, 0 = nothing.' },
        { text: 'rw for the owner, nothing else', why: 'That is 600. Add the numbers per crowd: 7, 5, 0.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Add r=4, w=2, x=1 for each of the three crowds.') })
      ctx.result('idle', 'A lab folder with sloppy permissions', 'Start with cd lab, then ls -l.')
    }
  })

  /* P2. URL JOURNEY */
  M.push({
    id: 'url', title: 'What happens when you type a URL', goal: 'The whole trip: DNS, TCP, TLS, HTTP, page.', teaches: 'DNS, TCP handshake, TLS, HTTP request and response, rendering',
    job: 'Order up: put the seven steps of loading a website in the right order, then say where two classic attacks hit.',
    intro: 'This is the favorite interview question in security, because the answer touches almost everything. You type https://example.com into your browser and press Enter. Something like seven things happen before you see a page. Click the steps in the right order.',
    concepts: ['url-journey', 'dns-dhcp', 'tcp-udp-ports', 'tls-https', 'http-deep-dive'],
    steps: [{ id: 'order', text: 'Click all seven steps in the right order', how: 'Start with what the browser already knows. Each wrong click explains what has to come first.' }, { id: 'quiz', text: 'Answer the two attack questions', how: 'Match each attack to the step where it happens.' }],
    tea: [
      { title: 'Name, number, connect, encrypt, ask, answer, draw', text: 'First the browser checks its caches (and whether HSTS forces HTTPS). Then DNS turns example.com into an IP address. Then TCP opens a reliable connection with its three-way handshake (SYN, SYN-ACK, ACK). Then TLS checks the certificate and sets up encryption keys. Only then does the browser send the HTTP request, the server answers, and the browser draws the page, loading more files as it goes.' },
      { title: 'Why the order matters', text: 'You cannot connect before you have an address, you cannot encrypt before you have a connection, and you cannot send a private request before the tunnel exists. If you remember it as layers stacking up, the order is obvious.' },
      { title: 'Every step is a target', text: 'DNS can be spoofed (fake answers). The local network can be fooled with ARP spoofing. TCP can be flooded. TLS can face fake or expired certificates and downgrade tricks. HTTP carries injection, broken access control and cookie theft. Defenders place one control per step: DNSSEC, segmentation, SYN cookies, HSTS and good certificates, validation and secure cookies.' },
      { title: 'A great milestone', text: 'If you can narrate this trip in two minutes and name one thing that can go wrong at each step, you understand how the internet works well enough to start finding its weak spots. Next, watch the real thing in a Wireshark capture.' },
    ],
    learned: ['The order is DNS, TCP, TLS, HTTP request, response, render.', 'Each step is both a dependency and an attack surface.', 'You can explain the trip end to end.'],
    hints: ['You need an IP address before you can connect.', 'The tunnel (TLS) is built before the request is sent.', 'Rendering is last.'],
    build(ctx) {
      const { h } = ctx
      const STEPS = [['cache', 'Browser checks its caches and HSTS list', 'First the browser asks itself: do I already know this site? Do I have to use HTTPS?'], ['dns', 'DNS lookup: the name becomes an IP address', 'Computers connect to numbers, not names. DNS is the phone book.'], ['tcp', 'TCP handshake: SYN, SYN-ACK, ACK', 'A reliable connection to the server IP on port 443 gets opened.'], ['tls', 'TLS handshake: check the certificate and agree on keys', 'The browser verifies who the server is and builds the encrypted tunnel.'], ['req', 'HTTP request: GET /login with headers and cookies', 'Now, inside the tunnel, the browser finally asks for the page.'], ['resp', 'Server runs the app and answers with a status and a page', 'A 200 OK with HTML, or a redirect or an error.'], ['render', 'Browser renders the page and loads images, CSS and scripts', 'More requests follow for every extra file. Then you see the page.']]
      const shuffled = [4, 1, 6, 3, 0, 5, 2].map(i => STEPS[i]); let next = 0; const done = new Set()
      const box = h('div', { class: 'gk-row', style: 'flex-direction:column;align-items:stretch;gap:8px' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ucount' })
      const draw = () => { tag.textContent = `Placed ${next} of 7`; box.replaceChildren(...shuffled.map(([id, text, why]) => h('button', { class: 'gk-btn ' + (done.has(id) ? '' : 'ghost'), style: 'text-align:left;justify-content:flex-start;' + (done.has(id) ? 'opacity:.7' : ''), 'data-testid': 'step-' + id, onclick: () => {
        if (done.has(id)) return
        if (STEPS[next][0] === id) { done.add(id); next++; ctx.result('success', `Step ${next}: ${text}`, why); if (next === 7) ctx.mark('order'); draw() }
        else { const need = STEPS[next][1]; ctx.mistake('url-' + id, `Not yet. Before that, the next thing that has to happen is: ${need}.`, 'help') } } }, (done.has(id) ? `${STEPS.findIndex(s => s[0] === id) + 1}. ` : '') + text))) }
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, tag, box), quizBox)
      ctx.quiz(quizBox, [
        { q: 'A fake answer from a poisoned DNS server hits which step?', correct: 0, options: [{ text: 'The DNS lookup', why: 'Yes. If DNS lies, you connect to the attacker IP while believing it is the real site.' }, { text: 'The TCP handshake', why: 'DNS happens before TCP. The lie is in the address you get.' }, { text: 'Rendering', why: 'Rendering only happens after everything else.' }] },
        { q: 'A fake or expired certificate hits which step?', correct: 1, options: [{ text: 'The HTTP request', why: 'By then the tunnel already exists. The certificate check happens earlier.' }, { text: 'The TLS handshake', why: 'Yes. The browser validates the certificate chain and server name there, and warns you if they are wrong.' }, { text: 'The DNS lookup', why: 'DNS gives an address. Certificates are checked in the TLS step.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about which step each attack interferes with.') })
      draw(); ctx.result('idle', 'Seven steps, shuffled', 'Click the first thing that happens.')
    }
  })

  /* P3. NETCAT */
  const NC = { read: false }
  M.push({
    id: 'nc', title: 'Knock and listen: banner grabbing', goal: 'Netcat basics: connect to a port and read what the service says.', teaches: 'Netcat, banner grabbing, service versions, outdated software',
    job: 'Order up: in the authorized ACME Lab, use netcat (nc) to connect to services and read their banners. Find the outdated one.',
    intro: 'Netcat is the Swiss army knife of networking: it connects to a host and port and lets you read and write raw text. Many services greet you with a banner that announces their name and version. That one line often tells you exactly how outdated a server is. Scope first, as always.',
    concepts: ['scanning-enumeration', 'ethics-law', 'vuln-assessment-methodology', 'tcp-udp-ports'],
    steps: [
      { id: 'scope', text: 'Read the rules first: cat engagement/scope.txt', how: 'Type  cd engagement  then  cat scope.txt .' },
      { id: 'ssh', text: 'Grab the SSH banner: nc 10.0.0.5 22', how: 'Type  nc 10.0.0.5 22  and read the first line. It names the software and version.' },
      { id: 'web', text: 'Ask the web server who it is', how: 'Type  echo "HEAD / HTTP/1.0" | nc 10.0.0.5 80  (the web server only talks after you speak).' },
      { id: 'quiz', text: 'Answer: which finding do you report first?', how: 'Compare the versions you found with what is current.' },
    ],
    tea: [
      { title: 'A banner is a free name tag', text: 'When you connect to SSH on port 22 the server says something like SSH-2.0-OpenSSH_6.6.1. That is its name and version, handed to anyone who knocks. Same with mail servers, FTP and databases. It is the cheapest reconnaissance there is, one connection and no exploit.' },
      { title: 'Version equals homework', text: 'OpenSSH 6.6.1 is from 2014 and Apache 2.2.8 has been end of life for years. Old versions have public vulnerabilities with public exploits. A pentester records the versions, looks them up in CVE databases, and writes the finding. A defender removes or hides the banner details, but more importantly, patches.' },
      { title: 'Why web servers wait', text: 'HTTP is a conversation where the client speaks first, so nc showed nothing until you sent HEAD / HTTP/1.0. The headers that came back included Server: Apache/2.2.8. This is how many scanners fingerprint services. Tip: hiding the version (server tokens off) is minor hardening, not a fix.' },
      { title: 'What else nc does (carefully)', text: 'Netcat can also listen on a port (nc -l), transfer files, test whether a firewall rule works and debug services. Attackers use the same features to make reverse shells, which is why defenders watch for unexpected netcat processes and odd outbound connections. In your own lab, it is the best tool for understanding raw connections.' },
    ],
    learned: ['Netcat connects to a host and port and shows raw text.', 'Service banners reveal names and versions.', 'Old versions are the first thing to report.'],
    hints: ['cd engagement, then cat scope.txt.', 'The web server needs you to send a request first.', 'End-of-life software is the biggest worry.'],
    build(ctx) {
      const { h } = ctx
      NC.read = false
      const SCOPE = 'RULES OF ENGAGEMENT\nIN SCOPE: 10.0.0.5 (web server), 10.0.0.6 (database server)\nOUT OF SCOPE: everything else, including 10.0.0.99\nRules: banner grabbing and scanning only. No exploitation, no denial of service.\n'
      const fs = FS1(); fs.home.rookie.engagement = { 'scope.txt': SCOPE }
      const BAN = { '10.0.0.5:22': 'SSH-2.0-OpenSSH_6.6.1p1 Ubuntu-2ubuntu2', '10.0.0.6:22': 'SSH-2.0-OpenSSH_8.9p1 Ubuntu-3', '10.0.0.6:3306': '5.7.30-MySQL Community Server' }
      const t = CodeLab.terminal({ fs, welcome: 'ACME Lab. Commands: ls, cd, cat, echo, nc <ip> <port>', cmds: {
        nc: (a, c) => { const [ip, port] = a.filter(x => !x.startsWith('-')); if (!ip || !port) return { err: 'usage: nc <ip> <port>' }
          if (!NC.read) { ctx.mistake('noscope', 'STOP! You have not read scope.txt yet. Read the rules before you connect to anything.', 'sass'); return { err: 'LAB LOCK: read engagement/scope.txt first.' } }
          if (!/^10\.0\.0\.[56]$/.test(ip)) { ctx.mistake('outscope', 'That host is OUT OF SCOPE. Even a quick banner grab on it would be unauthorized.', 'sass'); return { err: `LAB BLOCKED: ${ip} is out of scope.` } }
          const key = ip + ':' + port
          if (BAN[key]) { if (key === '10.0.0.5:22') ctx.mark('ssh'); return BAN[key] }
          if (key === '10.0.0.5:80') { if (/HEAD|GET/i.test(c.stdin)) { ctx.mark('web'); return 'HTTP/1.1 200 OK\nDate: Tue, 07 Jan 2025 03:15:00 GMT\nServer: Apache/2.2.8 (Ubuntu)\nContent-Type: text/html' } return '(connected, but the web server is waiting for you to speak first)\nTry:  echo "HEAD / HTTP/1.0" | nc 10.0.0.5 80' }
          return { err: `nc: connect to ${ip} port ${port} (tcp) failed: Connection refused` } } },
        onCommand: (line, out, isErr) => { if (!isErr && /^cat\s+(\S*\/)?scope\.txt$/.test(line)) { NC.read = true; ctx.mark('scope') } } })
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, t.el), quizBox); t.focus()
      ctx.quiz(quizBox, [{ q: 'You found OpenSSH 6.6.1 and Apache 2.2.8 (both very old) and MySQL answering on 3306. What is the most useful thing to do with the banners?', correct: 2, options: [
        { text: 'Try to break in using the old versions', why: 'Out of scope for this job: the rules said banner grabbing only. Exploitation needs its own permission.' },
        { text: 'Ignore them, banners are not real data', why: 'Banners are real, and the cheapest evidence of outdated software.' },
        { text: 'Look up each version for known vulnerabilities and report them with a recommendation to patch', why: 'Yes. Record the evidence, check CVEs, and recommend updates. That is the professional deliverable.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'What does the scope allow, and what does the client need?') })
      ctx.result('idle', 'ACME Lab', 'First step: cd engagement, then cat scope.txt.')
    }
  })

  /* P4. IDOR */
  const ID = { fixed: false }
  M.push({
    id: 'idor', title: 'Someone else\'s order', goal: 'IDOR and BOLA: the missing "is this yours?" check.', teaches: 'IDOR, BOLA, authentication vs authorization, server-side ownership checks',
    job: 'Order up: a pretend shop API. You are logged in as alice (user 101). See what happens when you ask for an order that is not yours, then fix the server.',
    intro: 'The number one bug in the real world is boringly simple: the app asks which order you want and never asks whether it is YOUR order. Change a number in the URL and you are reading a stranger invoice. No clever hacking needed. Practice only on a simulation like this one.',
    concepts: ['idor-bola-access-control', 'owasp-top10', 'apis-sessions-tokens', 'auth-attacks-defense'],
    steps: [
      { id: 'mine', text: 'Request your own order: ID 101', how: 'Type 101 in the box and press Send request. This is normal use.' },
      { id: 'other', text: 'Request an order that is not yours: ID 102', how: 'Change the ID to 102 and send. Look at whose data comes back.' },
      { id: 'fix', text: 'Turn on the server-side ownership check and try 102 again', how: 'Press the fix button, then send 102 again.' },
      { id: 'quiz', text: 'Answer the question', how: 'Think: is a random ID a fix?' },
    ],
    tea: [
      { title: 'Authenticated is not authorized', text: 'The shop knew you were alice (authentication). But for order 102 it never checked that alice may see it (authorization). It just fetched whatever order matched the number. That missing check is called IDOR (insecure direct object reference), or BOLA (broken object level authorization) in APIs, and it sits under Broken Access Control, number one on the OWASP Top 10.' },
      { title: 'Why it is so common', text: 'Developers test the happy path: alice looks at alice stuff. Nobody tests alice asking for bob. And the UI never shows the link to 102, so it feels safe. Hiding a button is not security: anyone can edit the request. Real attacks just try 100, 101, 102, 103, and scoop up thousands of records.' },
      { title: 'The fix is one line on the server', text: 'With the fix on, the server checks the owner of the order against the logged-in user on EVERY request and answers 403 Forbidden for the rest. Better still, look up orders by the session ("my orders") so the client never supplies the owner. Random, unguessable IDs help as defense in depth but are not the fix.' },
      { title: 'How testers check (authorized only)', text: 'Make two test accounts, copy a request from account A, replay it with account B session, and see whether B can read or change A data. Proxy tools like Burp or ZAP make this easy. It is on the web testing checklist of every professional.' },
    ],
    learned: ['Authentication says who you are, authorization says what you may touch.', 'IDOR means changing an ID reveals someone else data.', 'The fix is a server-side ownership check on every request.'],
    hints: ['Orders 101, 102 and 103 exist.', 'The vulnerable server only checks that you are logged in.', 'The fix compares the order owner with the logged-in user.'],
    build(ctx) {
      const { h } = ctx
      ID.fixed = false
      const DB = { 101: { owner: 'alice', item: 'Mechanical keyboard', total: 49 }, 102: { owner: 'bob', item: 'Laptop 15 inch', total: 1200, ship: '12 Elm St, Springfield' }, 103: { owner: 'carol', item: 'Headphones', total: 89 } }
      const inp = h('input', { 'data-testid': 'idor-id', value: '101', style: 'width:120px' }), req = h('pre', { class: 'gk-ed-out', 'data-testid': 'idor-req' }), resp = h('pre', { class: 'gk-ed-out', 'data-testid': 'idor-resp' }), who = h('div', { class: 'gk-tag hot' }, 'Logged in as: alice (user 101)  |  server: ' + 'VULNERABLE')
      const draw = () => { req.textContent = `GET /api/orders/${inp.value}\nCookie: session=alice-session-token` }; inp.addEventListener('input', draw)
      const send = h('button', { class: 'gk-btn', 'data-testid': 'idor-send', onclick: () => {
        const id = +inp.value, o = DB[id]; let status, body
        if (!o) { status = 404; body = '{ "error": "order not found" }' }
        else if (ID.fixed && o.owner !== 'alice') { status = 403; body = '{ "error": "forbidden: this order is not yours" }'; if (id === 102) ctx.mark('fix') }
        else { status = 200; body = JSON.stringify({ id, ...o }, null, 2); if (o.owner === 'alice') ctx.mark('mine'); else { ctx.mark('other'); ctx.mistake('idor', `The server handed alice the order of ${o.owner}, including personal data. That is the IDOR bug.`, 'sass') } }
        resp.textContent = `HTTP ${status}\n${body}`; ctx.result(status === 200 && o.owner !== 'alice' ? 'fault' : status === 403 ? 'success' : 'idle', status === 200 && o.owner !== 'alice' ? 'Someone else data leaked' : `HTTP ${status}`, status === 403 ? 'With the ownership check, alice can only read her own orders.' : status === 200 && o.owner === 'alice' ? 'Your own order, normal behavior.' : '')
      } }, 'Send request')
      const fx = h('button', { class: 'gk-btn ghost', 'data-testid': 'idor-fix', onclick: () => { ID.fixed = !ID.fixed; fx.textContent = ID.fixed ? 'Ownership check: ON (secure)' : 'Turn on the server-side ownership check'; who.textContent = 'Logged in as: alice (user 101)  |  server: ' + (ID.fixed ? 'FIXED' : 'VULNERABLE') } }, 'Turn on the server-side ownership check')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, who, h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag' }, 'Order ID'), inp, send, fx), h('div', { class: 'gk-tag' }, 'Request'), req, h('div', { class: 'gk-tag' }, 'Response'), resp), quizBox)
      ctx.quiz(quizBox, [{ q: 'The developer switches from order IDs 101, 102 to long random IDs. Is the bug fixed?', correct: 1, options: [
        { text: 'Yes, nobody can guess them now', why: 'IDs leak in emails, logs and shared links. Guessing is harder, but the missing check is still there.' },
        { text: 'No, the server still needs to check ownership on every request', why: 'Yes. Random IDs are defense in depth. The ownership check is the actual fix.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'What does the server fail to check?') })
      draw(); ctx.result('idle', 'A pretend shop API', 'Send your own order (101) first.')
    }
  })

  /* P5. TRIAGE */
  M.push({
    id: 'triage', title: 'The scanner says CRITICAL', goal: 'Validate scanner findings, spot false positives and prioritize with context.', teaches: 'False positives, validation, context, CVSS limits, prioritization',
    job: 'Order up: six findings from a vulnerability scanner. For each one decide: real and fix now, real and schedule it, or false positive.',
    intro: 'Running a scanner is not a vulnerability assessment, it is pressing a button. The real job is deciding what is true and what matters. A scanner will happily scream CRITICAL about something harmless, and stay silent about something that sinks you. Read the evidence and the context, then decide.',
    concepts: ['vuln-assessment-methodology', 'vulnerabilities-patching', 'reporting-remediation', 'pentest-reporting-practice'],
    steps: [{ id: 'fp', text: 'Find the false positive', how: 'Compare the finding with the evidence line. Does the version really match?' }, { id: 'urgent', text: 'Mark the two findings that need fixing NOW', how: 'Think: internet-facing, sensitive data, easy to abuse.' }, { id: 'rest', text: 'Schedule the other three real findings', how: 'Real but low impact or limited exposure: fix on a normal schedule.' }],
    tea: [
      { title: 'Scanners guess, humans verify', text: 'The Heartbleed finding said critical, but the evidence showed OpenSSL 1.0.2k, which is not an affected version. The scanner matched on a banner and was wrong. A false positive reported to a client wastes their time and burns your credibility. A false negative (a real bug the scanner missed) is even worse. That is why every finding gets validated by hand.' },
      { title: 'Context beats the score', text: 'CVSS gives a base severity, but real risk depends on your situation. A database port open to the internet with customer data behind it is an emergency, even if the score says high. An old SMBv1 server on an isolated lab VLAN scheduled for retirement is real but not urgent. Ask: is it exposed? What data is behind it? Does a public exploit exist? Is there a compensating control?' },
      { title: 'The order you report', text: 'Fix now: the exposed database and the open backup directory (which leaked a database dump). Schedule: missing frame header on an internal test box, TLS 1.0 for a legacy partner (with a plan), and SMBv1 on the isolated old server. Reports should say WHY something is ranked, so the client can trust the order.' },
      { title: 'Then retest', text: 'After fixes, rescan and confirm. Many fixed bugs are not really fixed. Treat scan results as sensitive data too, they are a map of the weak spots. See the vulnerability assessment card for the full method.' },
    ],
    learned: ['Scanners produce false positives, so validate findings.', 'Risk depends on exposure, data and exploitability, not just the score.', 'Report the order and the reasoning, then retest.'],
    hints: ['Check the evidence version against the vulnerable versions.', 'Internet exposure plus sensitive data means now.', 'Isolated or low-impact means schedule.'],
    build(ctx) {
      const { h } = ctx
      const F = [
        { id: 'f1', t: 'OpenSSL Heartbleed on 10.0.0.5:443', sev: 'CRITICAL', ev: 'Evidence: banner shows OpenSSL 1.0.2k (Heartbleed only affects 1.0.1 to 1.0.1f).', ans: 'fp', why: 'The version is not affected, so this is a false positive. Verify, then dismiss it with a note.' },
        { id: 'f2', t: 'MySQL 3306 reachable from the internet', sev: 'HIGH', ev: 'Evidence: port open from an outside scan. Host holds the customer database.', ans: 'now', why: 'Exposed database with real data behind it: fix now by closing the port to the internet.' },
        { id: 'f3', t: 'Directory listing enabled on /backup/', sev: 'MEDIUM', ev: 'Evidence: listing shows db_dump_2024.sql, downloadable by anyone.', ans: 'now', why: 'The scanner said medium, but the exposed file is a full database dump. Context makes it urgent: remove the file and the listing.' },
        { id: 'f4', t: 'Missing X-Frame-Options header', sev: 'LOW', ev: 'Evidence: header absent. Host is an internal test server, no sensitive data.', ans: 'sched', why: 'Real but low risk here. Add the header during normal maintenance.' },
        { id: 'f5', t: 'SMBv1 enabled', sev: 'HIGH', ev: 'Evidence: old file server on an isolated lab VLAN, no route to production, retirement planned next month.', ans: 'sched', why: 'Real, but isolation and a retirement date lower the urgency. Schedule it and keep it isolated until then.' },
        { id: 'f6', t: 'TLS 1.0 still accepted', sev: 'MEDIUM', ev: 'Evidence: a legacy partner device needs it. No other client does.', ans: 'sched', why: 'Real. Plan to retire it with the partner, and restrict who can reach that endpoint meanwhile.' },
      ]
      const state = {}; const OPT = { now: 'Real, fix now', sched: 'Real, schedule it', fp: 'False positive' }
      const box = h('div'); const upd = () => { if (state.f1) ctx.mark('fp'); if (state.f2 && state.f3) ctx.mark('urgent'); if (state.f4 && state.f5 && state.f6) ctx.mark('rest') }
      F.forEach(f => { const out = h('div', { class: 'gk-ed-msg' }), btns = Object.keys(OPT).map(k => h('button', { class: 'gk-btn ghost', 'data-testid': `${f.id}-${k}`, onclick: () => { if (k === f.ans) { state[f.id] = true; out.className = 'gk-ed-msg good'; out.textContent = '✓ ' + f.why; upd() } else { out.className = 'gk-ed-msg bad'; out.textContent = 'Not that one. Read the evidence line again and think about exposure, data and exploitability.'; ctx.mistake('tri-' + f.id, undefined, 'help') } } }, OPT[k]))
        box.append(h('div', { class: 'gk-lab', style: 'margin-bottom:10px' }, h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag hot' }, 'Scanner: ' + f.sev), h('strong', {}, f.t)), h('p', { style: 'color:var(--text-muted);margin:6px 0' }, f.ev), h('div', { class: 'gk-row' }, ...btns), out)) })
      ctx.el.append(box); ctx.result('idle', 'Six findings', 'Decide each one, and explain it to yourself.')
    }
  })

  /* P6. IDS RULES */
  const PKTS = [['p1', 22, 'SSH-2.0-OpenSSH_8.9', false], ['p2', 80, 'GET /index.html HTTP/1.1', false], ['p3', 80, "GET /index.php?id=1' OR '1'='1 HTTP/1.1", true], ['p4', 80, 'GET /download?file=../../etc/passwd HTTP/1.1', true], ['p5', 443, 'GET /shop HTTP/1.1', false], ['p6', 80, 'POST /login user=admin&pass=x HTTP/1.1', false], ['p7', 80, 'GET /search?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E HTTP/1.1', true], ['p8', 80, 'GET /images/logo.png HTTP/1.1', false], ['p9', 80, 'GET /about HTTP/1.1', false]]
  M.push({
    id: 'ids', title: 'Write a detection rule', goal: 'Suricata-style signatures: catch the bad packets, spare the good ones.', teaches: 'IDS rules, signatures, false positives, tuning, encoded payloads',
    job: 'Order up: nine packets crossed the wire, three of them are attacks (SQL injection, path traversal, XSS). Write simple IDS rules that alert on the bad ones and leave the benign ones alone.',
    intro: 'An intrusion detection system (IDS) like Suricata or Snort watches network traffic and shouts when a packet matches a rule. A rule says: for this protocol and port, if the payload contains this pattern, raise an alert. Too broad and you drown in false alarms, too narrow and attacks slip through.',
    concepts: ['zeek-suricata-detection', 'monitoring-siem', 'injection-defense', 'xss-csrf-defense'],
    steps: [{ id: 'one', text: 'Write a rule that catches the SQL injection packet with zero false alarms', how: "Add a rule with content  OR '1'='1  then press Run rules." }, { id: 'all', text: 'Catch all three attacks and nothing else', how: 'Add two more rules: one for ../ (traversal) and one for script (XSS).' }, { id: 'noisy', text: 'Break it: write a rule so broad that it alerts on most traffic', how: 'Try the content  GET  and see how many false alarms you get.' }],
    tea: [
      { title: 'A rule is protocol, port, pattern', text: 'A Suricata rule looks like: alert http any any -> $HOME_NET 80 (msg:"SQLi attempt"; content:"OR \'1\'=\'1"; nocase; sid:1000001;). Our builder is the same idea in a friendly form: pick a port, type the content to look for, and the engine checks every packet. Signature detection is fast and precise for known patterns.' },
      { title: 'Precision vs coverage', text: 'The rule for OR \'1\'=\'1 caught the SQL injection and left everything else alone. That is a good rule. A rule on the word GET alerted on almost every web request: a false-positive storm. Analysts stop reading alerts when most are noise, so tuning (making rules narrow and meaningful) is the real work of detection engineering.' },
      { title: 'Encoding evasion', text: 'The XSS packet used %3Cscript%3E, the URL-encoded form of <script>. A rule looking for the literal < would have missed it. Attackers encode, split and obfuscate to dodge naive signatures, so real systems normalize and decode traffic first and use several detection styles (signatures, behavior logs like Zeek, anomaly detection).' },
      { title: 'Where this fits', text: 'Sensors sit on a mirror port or tap, alerts go to a SIEM, analysts triage them, and the best of what they learn becomes new rules. Remember that IDS only sees what it can read: encrypted traffic hides the payload, so endpoints and logs matter too. See the Zeek and Suricata card for the full picture.' },
    ],
    learned: ['IDS rules match a protocol, port and pattern.', 'Broad rules cause false positives, narrow rules can miss variants.', 'Attackers encode payloads to evade naive signatures.'],
    hints: ['Content is matched case-insensitively.', 'The XSS packet contains the word script in encoded form.', 'Use port 80 to limit rules to web traffic.'],
    build(ctx) {
      const { h } = ctx
      const rules = []; const portSel = h('select', { 'data-testid': 'ids-port', style: 'padding:8px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px' }, ...['any', '80', '443', '22', '21'].map(p => h('option', { value: p }, 'port ' + p))), cont = h('input', { 'data-testid': 'ids-content', placeholder: "content to match, e.g. OR '1'='1", style: 'flex:1;min-width:200px' })
      const list = h('div'), table = h('div', { 'data-testid': 'ids-table' })
      const drawRules = () => list.replaceChildren(...rules.map((r, i) => h('div', { class: 'gk-tag' }, `alert tcp any any -> any ${r.port} (msg:"rule ${i + 1}"; content:"${r.content}"; nocase; sid:${1000001 + i};)`)))
      const add = h('button', { class: 'gk-btn ghost', 'data-testid': 'ids-add', onclick: () => { const c = cont.value.trim(); if (!c) { ctx.result('idle', 'Type some content first', 'A rule needs something to look for.'); return } rules.push({ port: portSel.value, content: c }); cont.value = ''; drawRules() } }, 'Add rule')
      const run = h('button', { class: 'gk-btn', 'data-testid': 'ids-run', onclick: () => {
        const hits = {}; for (const [id, port, pay] of PKTS) hits[id] = rules.some(r => (r.port === 'any' || +r.port === port) && pay.toLowerCase().includes(r.content.toLowerCase()))
        table.replaceChildren(...PKTS.map(([id, port, pay, bad]) => h('div', { class: 'gk-ed-msg ' + (hits[id] ? (bad ? 'good' : 'bad') : (bad ? 'bad' : '')), style: 'display:block;margin:3px 0;font-family:var(--mono);font-size:12px' }, `${hits[id] ? 'ALERT ' : 'ok    '} port ${String(port).padEnd(3)} ${pay}  ${bad ? '[attack]' : ''}${hits[id] && !bad ? '  FALSE POSITIVE' : ''}${!hits[id] && bad ? '  MISSED!' : ''}`)))
        const alerts = PKTS.filter(p => hits[p[0]]), fp = alerts.filter(p => !p[3]).length, caught = alerts.filter(p => p[3]).length
        if (fp >= 4) { ctx.mark('noisy'); ctx.mistake('noisyrule', 'That rule fires on harmless traffic like crazy. Nobody would read those alerts.', 'sass') }
        if (hits.p3 && fp === 0) ctx.mark('one'); if (caught === 3 && fp === 0) { ctx.mark('all'); ctx.cheer('Three attacks caught, zero false alarms. Detection engineers dream of this.') }
        ctx.result(fp === 0 && caught === 3 ? 'success' : fp ? 'fault' : 'idle', `${caught} of 3 attacks caught, ${fp} false alarm${fp === 1 ? '' : 's'}`, fp === 0 && caught === 3 ? 'Perfect detection: every attack caught and no false alarms.' : 'Aim for all attacks caught and no false alarms.') } }, 'Run rules on the traffic')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, portSel, cont, add), list, h('div', { class: 'gk-row' }, run, h('button', { class: 'gk-link', onclick: () => { rules.length = 0; drawRules(); table.replaceChildren() } }, 'Clear rules')), table)); ctx.result('idle', 'Nine packets, no rules yet', 'Add a rule, then run it.')
    }
  })

  return M
})()
