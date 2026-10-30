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

  return M
})()
