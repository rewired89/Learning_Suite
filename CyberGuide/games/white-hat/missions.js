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

  /* ============ PART 3 ============ */
  const SCOPE2 = 'RULES OF ENGAGEMENT (ACME Lab, a training company)\nIN SCOPE:     10.0.0.5 and 10.0.0.6 and the domain acme-lab.example\nOUT OF SCOPE: everything else, including 10.0.0.99\nRULES: prove a weakness exists with the smallest possible test.\n       No data theft, no damage, no denial of service.\n'
  const labFs = () => { const fs = FS1(); fs.home.rookie.engagement = { 'scope.txt': SCOPE2 }; return fs }
  const guardFn = (ctx, st) => ip => { if (!st.read) { ctx.mistake('noscope', 'STOP! You have not read scope.txt yet. Rule one: read the rules before you touch anything.', 'sass'); return 'LAB LOCK: read engagement/scope.txt first.' } if (!/^10\.0\.0\.[56]$/.test(ip)) { ctx.mistake('outscope', 'That target is OUT OF SCOPE. In real life this would be unauthorized access.', 'sass'); return `LAB BLOCKED: ${ip} is out of scope.` } return null }
  const scopeHook = (ctx, st) => (line, isErr) => { if (!isErr && /^cat\s+(\S*\/)?scope\.txt$/.test(line)) { st.read = true; ctx.mark('scope') } }

  /* R1. PCAP */
  const PK = [
    [1, '10.0.0.12', '10.0.0.1', 'DNS', 'Standard query A www.acme-lab.example', 'Normal lookup of the company website.'],
    [2, '10.0.0.1', '10.0.0.12', 'DNS', 'Response A www.acme-lab.example 10.0.0.5', 'The answer: the web server IP.'],
    [3, '10.0.0.12', '10.0.0.5', 'TCP', '51522 > 80 [SYN]', 'Start of a TCP handshake to the web server.'],
    [4, '10.0.0.5', '10.0.0.12', 'TCP', '80 > 51522 [SYN, ACK]', 'Server answers: handshake step 2.'],
    [5, '10.0.0.12', '10.0.0.5', 'HTTP', 'GET /index.html HTTP/1.1', 'Normal page request, sent in cleartext.'],
    [6, '10.0.0.12', '10.0.0.5', 'HTTP', 'POST /login HTTP/1.1   user=alice&pass=Spring2025!', 'DANGER: a login sent over plain HTTP. Username AND password readable by anyone on the path.'],
    [7, '10.0.0.12', '198.51.100.20', 'TLS', 'Client Hello (SNI: mail.example)', 'Encrypted HTTPS: you can see who it talks to, not the content.'],
    [8, '10.0.0.12', '10.0.0.1', 'DNS', 'Standard query TXT aGVsbG8gd29ybGQ.x7f3kq9d2.t.bad-domain.example', 'Weird: a long random-looking name in a TXT query. This is the signature of data being smuggled out through DNS (DNS tunneling).'],
    [9, '10.0.0.12', '10.0.0.1', 'DNS', 'Standard query TXT c2VjcmV0LWRhdGEtMDAx.m9p2zq7r1.t.bad-domain.example', 'Another long random name to the same domain: beaconing or exfiltration over DNS.'],
    [10, '203.0.113.9', '10.0.0.5', 'TCP', '44001 > 21 [SYN]', 'Someone knocks on port 21 (FTP).'],
    [11, '203.0.113.9', '10.0.0.5', 'TCP', '44002 > 22 [SYN]', 'Same source, port 22 next.'],
    [12, '203.0.113.9', '10.0.0.5', 'TCP', '44003 > 23 [SYN]', 'Port 23 next.'],
    [13, '203.0.113.9', '10.0.0.5', 'TCP', '44004 > 25 [SYN]', 'Port 25 next.'],
    [14, '203.0.113.9', '10.0.0.5', 'TCP', '44005 > 80 [SYN]', 'Port 80 next. One source sweeping many ports with SYN and no follow-up is a port scan.']
  ]
  const pkFilter = f => { f = f.trim().toLowerCase(); if (!f) return () => true; let m
    if (['dns', 'http', 'tls', 'tcp'].includes(f)) return p => p[3].toLowerCase() === f
    if ((m = /^ip\.addr\s*==\s*([\d.]+)$/.exec(f))) return p => p[1] === m[1] || p[2] === m[1]
    if ((m = /^ip\.src\s*==\s*([\d.]+)$/.exec(f))) return p => p[1] === m[1]
    if ((m = /^ip\.dst\s*==\s*([\d.]+)$/.exec(f))) return p => p[2] === m[1]
    if ((m = /^tcp\.port\s*==\s*(\d+)$/.exec(f))) return p => p[3] === 'TCP' && new RegExp('(^|\\D)' + m[1] + '(\\D|$)').test(p[4].split(' ').slice(0, 3).join(' ')) || (p[3] === 'HTTP' && m[1] === '80')
    return null }
  M.push({
    id: 'pcap', title: 'Read the capture', goal: 'Wireshark-style packet analysis: filters, cleartext passwords, DNS tunneling and scans.', teaches: 'Packet capture, display filters, spotting cleartext, DNS tunneling, port scans',
    job: 'Order up: a captured slice of network traffic (a safe simulation of Wireshark). Use display filters to find three things hiding in it.',
    intro: 'A packet capture is the security camera footage of a network. Wireshark replays it frame by frame. The trick is not reading 10,000 packets, it is using filters to pull out the ones that matter. Type a filter like dns or http or ip.src == 1.2.3.4 and press Apply.',
    concepts: ['packet-capture-wireshark', 'dns-dhcp', 'tcp-udp-ports', 'zeek-suricata-detection'],
    steps: [
      { id: 'dns', text: 'Filter dns and click the suspicious DNS query', how: 'Type  dns  and press Apply. Look for a long, random-looking name sent over and over.' },
      { id: 'post', text: 'Filter http and click the packet that leaks a password', how: 'Type  http . Which request carries a username and password in plain text?' },
      { id: 'scan', text: 'Filter ip.src == 203.0.113.9 and see what that address is doing', how: 'Type exactly  ip.src == 203.0.113.9  and read the ports it touches.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the leaked password.' },
    ],
    tea: [
      { title: 'Filters are the whole skill', text: 'A capture has thousands of packets. Display filters (dns, http, ip.addr == x, tcp.port == 80) cut the haystack down to the needles. Real Wireshark has hundreds of filter fields, but you can do a lot with these few. The same idea powers log search in a SIEM.' },
      { title: 'Cleartext is an open book', text: 'The POST /login over HTTP carried user=alice&pass=Spring2025! for anyone on the path to read. That is the whole argument for HTTPS: the TLS packet you saw (packet 7) shows only who is talking, not what. Use HTTPS, never reuse passwords, and add MFA, because a leaked password is only half the story when a second factor is needed.' },
      { title: 'DNS tunneling smells weird', text: 'Normal DNS queries are short human names. A long random-looking name under a strange domain, repeated, is a classic sign of data being smuggled out inside DNS (a technique used by tools like dnscat2), because DNS is usually allowed through firewalls. Defenders watch for query length, entropy, TXT record volume and rare domains.' },
      { title: 'One source, many ports, no follow-up', text: '203.0.113.9 sent SYN packets to ports 21, 22, 23, 25 and 80 in order and never completed a handshake. That is a port scan: someone mapping which doors exist. Zeek and Suricata flag it by counting distinct destination ports per source. (All these addresses come from ranges reserved for documentation.)' },
    ],
    learned: ['Display filters pull the important packets out of a huge capture.', 'HTTP sends passwords in the clear, HTTPS hides them.', 'Long random DNS names signal tunneling, and one source sweeping ports signals a scan.'],
    hints: ['Try dns, then http, then the ip.src filter.', 'Click a row to read what it means.', 'The scanner source is 203.0.113.9.'],
    build(ctx) {
      const { h } = ctx
      const filt = h('input', { 'data-testid': 'pk-filter', placeholder: 'display filter, e.g. dns', style: 'flex:1;min-width:200px' }), tbl = h('div', { 'data-testid': 'pk-table', style: 'max-height:260px;overflow:auto;font:12px var(--mono)' }), detail = h('div', { class: 'gk-ed-msg', 'data-testid': 'pk-detail' })
      let cur = PK
      const draw = () => tbl.replaceChildren(...cur.map(p => h('div', { 'data-testid': 'pk-' + p[0], style: 'display:grid;grid-template-columns:34px 110px 110px 48px 1fr;gap:8px;padding:4px 6px;border-bottom:1px solid var(--border);cursor:pointer', onclick: () => {
        detail.className = 'gk-ed-msg ' + ([6, 8, 9].includes(p[0]) ? 'bad' : 'good'); detail.textContent = `Packet ${p[0]}: ${p[5]}`
        if (p[0] === 8 || p[0] === 9) ctx.mark('dns'); if (p[0] === 6) ctx.mark('post') } }, h('span', {}, p[0]), h('span', {}, p[1]), h('span', {}, p[2]), h('span', {}, p[3]), h('span', {}, p[4]))))
      const apply = h('button', { class: 'gk-btn', 'data-testid': 'pk-apply', onclick: () => { const f = pkFilter(filt.value); if (!f) { ctx.result('fault', 'Invalid filter', 'Try: dns, http, tls, tcp, ip.addr == 10.0.0.5, ip.src == 203.0.113.9 or tcp.port == 80'); return } cur = PK.filter(f); draw(); ctx.result('idle', `${cur.length} of ${PK.length} packets shown`, 'Click a row to read it.'); if (/^ip\.src\s*==\s*203\.0\.113\.9$/i.test(filt.value.trim())) ctx.mark('scan') } }, 'Apply')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, filt, apply, h('button', { class: 'gk-link', onclick: () => { filt.value = ''; cur = PK; draw() } }, 'Clear')), tbl, detail), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'What would have protected the password in packet 6?', correct: 1, options: [{ text: 'A longer filter', why: 'Filters only change what YOU see, not what is on the wire.' }, { text: 'Sending the login over HTTPS (TLS), plus MFA', why: 'Yes. TLS encrypts the content, and MFA makes a leaked password not enough.' }, { text: 'Using port 8080', why: 'A different port is still cleartext. Encryption is the fix.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think encryption in transit.') })
      ctx.result('idle', '14 packets captured', 'Type a filter and press Apply.')
    }
  })

  /* R2. OSINT */
  M.push({
    id: 'osint', title: 'Recon without touching', goal: 'OSINT: whois, DNS, subdomains and what public data reveals (Recon-ng and Maltego ideas).', teaches: 'Passive recon, whois, DNS records, subdomain discovery, forgotten assets',
    job: 'Order up: build a map of the fictional company acme-lab.example using only public information. Find its forgotten asset.',
    intro: 'Before testing anything, professionals read what the world already publishes: domain registration, DNS records, certificate logs, staff pages. This is called OSINT (open source intelligence), and passive recon never sends a packet to the target. Tools like Recon-ng and Maltego just automate and graph it. The domain acme-lab.example is fictional.',
    concepts: ['recon-osint', 'scanning-enumeration', 'ethics-law', 'web-recon-tools'],
    steps: [
      { id: 'scope', text: 'Read the rules: cat engagement/scope.txt', how: 'Type  cd engagement  then  cat scope.txt .' },
      { id: 'whois', text: 'Look up the registration: whois acme-lab.example', how: 'Type  whois acme-lab.example .' },
      { id: 'subs', text: 'List the subdomains: subs acme-lab.example', how: 'Type  subs acme-lab.example  (a stand-in for certificate-log and search-engine lookups).' },
      { id: 'quiz', text: 'Answer: which asset is the riskiest?', how: 'Look for the forgotten one, with an old certificate and no one watching it.' },
    ],
    tea: [
      { title: 'Passive means silent', text: 'whois, public DNS, certificate transparency logs, search engines and the company website cost the target nothing and trigger no alarms. You never touched their servers. That is why OSINT comes first: it is legal (public data), quiet and often surprisingly rich. Even so, you only do it as part of an authorized engagement, and you never collect private data about staff.' },
      { title: 'What the map showed', text: 'acme-lab.example has the expected assets: www, mail, vpn and a customer portal. And one extra: dev.acme-lab.example at 10.0.0.77, a test server whose certificate dates from 2019. Nobody patches or monitors forgotten assets, so attackers love them. For defenders the lesson is attack surface management: know and retire everything you own.' },
      { title: 'Recon-ng and Maltego', text: 'Recon-ng is a command line framework with modules that query public sources (whois, DNS, search engines, breach data) and store results in a database. Maltego draws the relationships as a graph: domains to IPs to people to emails. The skill is not the tool, it is asking good questions and verifying the answers. Always validate: public data is often stale or wrong.' },
      { title: 'Defending against OSINT', text: 'You cannot hide public facts, but you can reduce them: privacy-protect registrations, retire old subdomains, keep staff details and internal tech off public pages, train people about oversharing on social media, and watch what your own domain exposes. Do your own OSINT on yourself first.' },
    ],
    learned: ['OSINT is passive recon from public sources.', 'Forgotten assets like old dev servers are the riskiest.', 'Defenders should run OSINT on themselves and retire what they do not use.'],
    hints: ['cd engagement, cat scope.txt first.', 'subs lists the hostnames.', 'The riskiest one is old and unmonitored.'],
    build(ctx) {
      const { h, ns } = ctx
      const st = { read: false }, fs = labFs(), hook = scopeHook(ctx, st); const found = new Set(['acme-lab.example'])
      const svg = ns('svg', { viewBox: '0 0 460 160', class: 'gk-svg', style: 'max-height:200px' })
      const SUBS = [['www', '10.0.0.5', ''], ['mail', '10.0.0.8', ''], ['vpn', '10.0.0.9', ''], ['portal', '10.0.0.6', ''], ['dev', '10.0.0.77', 'forgotten test server, certificate from 2019']]
      const graph = () => { svg.replaceChildren(); const cx = 230, cy = 80; svg.append(ns('circle', { cx, cy, r: 22, fill: '#06323a', stroke: '#00e5ff', 'stroke-width': 2 }), (() => { const t = ns('text', { x: cx, y: cy + 3, 'text-anchor': 'middle', 'font-size': 8, fill: '#fff' }); t.textContent = 'acme-lab'; return t })())
        if (found.has('subs')) SUBS.forEach(([n, ip, note], i) => { const a = (i / SUBS.length) * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(a) * 150, y = cy + Math.sin(a) * 58, danger = n === 'dev'; svg.append(ns('line', { x1: cx, y1: cy, x2: x, y2: y, stroke: danger ? '#ff2d78' : '#2a5a66' }), ns('circle', { cx: x, cy: y, r: 16, fill: '#0a1118', stroke: danger ? '#ff2d78' : '#00e5ff' }), (() => { const t = ns('text', { x, y: y + 3, 'text-anchor': 'middle', 'font-size': 8, fill: '#fff' }); t.textContent = n; return t })()) }) }
      const t = CodeLab.terminal({ fs, welcome: 'Passive recon desk. Commands: ls, cd, cat, whois, subs, emails', cmds: {
        whois: a => { if (!st.read) { ctx.mistake('noscope', 'Read scope.txt first, even for passive recon.', 'sass'); return { err: 'LAB LOCK: read engagement/scope.txt first.' } } if (a[0] !== 'acme-lab.example') return { err: 'No match. Only acme-lab.example is in this lab.' }; ctx.mark('whois'); found.add('whois'); graph(); return 'Domain: acme-lab.example\nRegistrant: ACME Lab (training company)   Email: redacted for privacy\nCreated: 2015-03-02   Name servers: ns1.acme-lab.example\nNote: registration details are public, but privacy protection hides personal contact info.' },
        subs: a => { if (!st.read) { ctx.mistake('noscope', 'Read scope.txt first.', 'sass'); return { err: 'LAB LOCK: read engagement/scope.txt first.' } } if (a[0] !== 'acme-lab.example') return { err: 'Only acme-lab.example is available in this lab.' }; ctx.mark('subs'); found.add('subs'); graph(); return 'Subdomains found (from public certificate logs and search engines):\n' + SUBS.map(([n, ip, note]) => `  ${n}.acme-lab.example  ${ip}  ${note}`).join('\n') },
        emails: a => { if (!st.read) return { err: 'LAB LOCK: read engagement/scope.txt first.' }; return 'Public email format seen on the company site: first.last@acme-lab.example\nExamples: m.vale@acme-lab.example\nNote: knowing the format helps phishing simulations and it helps defenders train staff.' } },
        onCommand: (line, out, isErr) => hook(line, isErr) })
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, svg, t.el), quizBox); t.focus(); graph()
      ctx.quiz(quizBox, [{ q: 'Which discovered asset deserves the most attention first?', correct: 3, options: [{ text: 'www', why: 'The public website is expected, monitored and patched regularly.' }, { text: 'mail', why: 'Important, but expected and managed.' }, { text: 'vpn', why: 'Critical, but known and maintained.' }, { text: 'dev, the forgotten test server with a 2019 certificate', why: 'Yes. Forgotten assets are unpatched and unwatched, which makes them the favorite way in. Report it and retire it.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which asset has nobody looking after it?') })
      ctx.result('idle', 'Passive recon desk', 'Read the scope first.')
    }
  })

  /* R3. JOHN */
  M.push({
    id: 'john', title: 'Crack the weak ones', goal: 'John the Ripper style cracking: wordlists beat weak passwords, slow hashes and length beat wordlists.', teaches: 'Offline password cracking, wordlists, weak vs strong passwords, defenses',
    job: 'Order up: a stolen hash file from your own practice lab and a wordlist. Run a John-style crack, see who falls, and work out why the others survived.',
    intro: 'John the Ripper takes a file of password hashes and a list of guesses, hashes each guess and compares. No lockouts, no logs, unlimited tries, because it is all offline. This is a simulation on a toy hash in your own lab, the point is to feel why weak passwords lose.',
    concepts: ['password-cracking-tools', 'hashing', 'password-hashing-kdf', 'passwords-mfa'],
    steps: [
      { id: 'crack', text: 'Run John with the wordlist', how: 'Type  cd lab  then  john --wordlist=wordlist.txt hashes.txt .' },
      { id: 'show', text: 'Show the cracked passwords: john --show hashes.txt', how: 'Type  john --show hashes.txt  after the crack finishes.' },
      { id: 'quiz', text: 'Answer the question', how: 'Why did two accounts survive?' },
    ],
    tea: [
      { title: 'How the crack worked', text: 'John took every word in wordlist.txt, hashed it with the same function, and compared with each stored hash. When they matched, it knew the password. It never "reverses" a hash, it just guesses very fast. Real hashes with GPUs reach billions of guesses a second for fast algorithms like MD5.' },
      { title: 'Who fell and why', text: 'Alice (sunshine), bob (dragon) and dave (letmein) were all common words, so the wordlist found them instantly. Carol (Tr0ub4dor&3) and erin (a long random string) survived: they are not in any normal wordlist. Length and unpredictability beat wordlists, and clever substitutions like 0 for o do not help much because crackers apply those rules automatically.' },
      { title: 'The defender side', text: 'Store passwords with a slow, salted algorithm (Argon2, bcrypt, scrypt) so each guess is expensive. Block common passwords at sign-up (check against breach lists), encourage long passphrases and a password manager, and turn on MFA so a cracked password alone is not enough. Detect theft: if the hash file leaks, force a reset.' },
      { title: 'Rules of the road', text: 'Cracking is legitimate on hashes from your own lab, a CTF, or a signed password-audit scope where the organization wants to know how many weak passwords it has. It is a crime against stolen data or someone else systems. Hashcat is the GPU-powered sibling tool you will meet next.' },
    ],
    learned: ['Offline cracking guesses and hashes, it never reverses.', 'Common words fall instantly, length and randomness survive.', 'Slow salted hashes, MFA and breach checks are the defenses.'],
    hints: ['Use the exact command with --wordlist=wordlist.txt.', 'Then john --show hashes.txt.', 'The survivors are not in the wordlist.'],
    build(ctx) {
      const { h } = ctx
      const th = s => { let v = 7; for (const ch of s) v = (v * 31 + ch.charCodeAt(0)) % 1000003; return v }
      const USERS = [['alice', 'sunshine'], ['bob', 'dragon'], ['carol', 'Tr0ub4dor&3'], ['dave', 'letmein'], ['erin', 'p9#Kd!2qLm7$vX']]
      const WL = ['password', '123456', 'qwerty', 'sunshine', 'dragon', 'letmein', 'welcome', 'monkey', 'football', 'iloveyou', 'admin', 'princess']
      const fs = FS1(); fs.home.rookie.lab = { 'hashes.txt': USERS.map(([u, p]) => `${u}:toy$${th(p)}`).join('\n') + '\n', 'wordlist.txt': WL.join('\n') + '\n' }
      let cracked = null
      const t = CodeLab.terminal({ fs, welcome: 'Your own practice lab. Try: cd lab, then john --wordlist=wordlist.txt hashes.txt', cmds: {
        john: (a, c) => { if (!c.cwd.endsWith('/lab')) return { err: 'john: no such file here. Try cd lab first.' }
          if (a.includes('--show')) { if (!cracked) return 'No passwords cracked yet. Run john with a wordlist first.'; ctx.mark('show'); return cracked.map(([u, p]) => `${u}:${p}`).join('\n') + `\n\n${cracked.length} password hashes cracked, ${USERS.length - cracked.length} left` }
          const w = a.find(x => x.startsWith('--wordlist=')); if (!w) return { err: 'usage: john --wordlist=wordlist.txt hashes.txt   (or john --show hashes.txt)' }; if (w.split('=')[1] !== 'wordlist.txt') return { err: 'wordlist not found: ' + w.split('=')[1] }
          cracked = USERS.filter(([u, p]) => WL.some(x => th(x) === th(p))).map(([u, p]) => [u, p]); ctx.mark('crack')
          return 'Loaded 5 password hashes (toy$ format)\nGuessing with wordlist.txt (12 words)...\n' + cracked.map(([u, p]) => `${p}   (${u})`).join('\n') + `\nSession completed. ${cracked.length} of 5 passwords cracked.` } } })
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, t.el), quizBox); t.focus()
      ctx.quiz(quizBox, [{ q: 'Carol and erin survived the crack. Which is the best explanation?', correct: 1, options: [{ text: 'John is not very good', why: 'John is excellent. The wordlist simply did not contain those passwords.' }, { text: 'Their passwords were not in the wordlist, so guessing from it could not find them', why: 'Yes. Length and unpredictability beat wordlists. A bigger wordlist or brute force could still find Carol, so slow hashes and MFA matter.' }, { text: 'Their hashes were encrypted twice', why: 'The format was the same for everyone. The difference was the password itself.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Check what the wordlist contained.') })
      ctx.result('idle', 'A stolen hash file (your own lab)', 'cd lab, then run john.')
    }
  })

  /* R4. XSS */
  const XS = { enc: false, httponly: false }
  M.push({
    id: 'xss', title: 'The guestbook that runs scripts', goal: 'Cross-site scripting: how untrusted text becomes code, and the fixes.', teaches: 'Stored XSS, output encoding, HttpOnly cookies, CSP idea',
    job: 'Order up: a pretend guestbook that shows every visitor comment. See what happens when a comment contains script, then turn on the defenses.',
    intro: 'Cross-site scripting (XSS) happens when a website puts untrusted text into a page without making it safe, so the browser treats the text as code. Everything here is a simulation: the page never really runs your input, it just tells you what a vulnerable site WOULD do.',
    concepts: ['xss-csrf-defense', 'browser-devtools-javascript', 'http-deep-dive', 'owasp-top10'],
    steps: [
      { id: 'normal', text: 'Post a normal comment: Hello!', how: 'Type Hello! and press Post comment.' },
      { id: 'xss', text: 'Post a comment containing <script>alert(1)</script>', how: 'Paste exactly that and post it. Read what the simulator says would happen.' },
      { id: 'encode', text: 'Turn on output encoding and post the script again', how: 'Press the output encoding button, then post the same text again.' },
      { id: 'cookie', text: 'Turn on HttpOnly cookies and post the script again with encoding OFF', how: 'Turn encoding off, turn HttpOnly on, post the script and see what the script can reach.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the best primary fix.' },
    ],
    tea: [
      { title: 'Why the page ran your text', text: 'The vulnerable guestbook pasted your comment straight into the HTML. When the text contained a script tag, the browser could not tell "data" from "code", so it would run it for every visitor who loads the page. That is stored XSS: the payload is saved on the server and hits everyone. (Reflected XSS bounces off a link, DOM XSS happens in the page JavaScript.)' },
      { title: 'What an attacker does with it', text: 'Instead of alert(1), a real attacker script could read document.cookie and send your session cookie away, change the page to phish you, or act as you. Which is why XSS is high impact even though the bug is "just text".' },
      { title: 'Fix number one: output encoding', text: 'Encode special characters when putting untrusted data in a page: < becomes &lt; and so on, so the browser shows the characters instead of running them. Modern frameworks do this by default, and the bugs usually appear where someone bypasses it (innerHTML, raw templates). Context matters: HTML, attributes, JavaScript and URLs each need the right encoding.' },
      { title: 'Defense in depth', text: 'HttpOnly cookies cannot be read by JavaScript, so a script cannot steal the session this way (but it can still act as the user). A Content Security Policy (CSP) limits where scripts may come from. Validate input, sanitize if you must allow HTML, and test with tools like Burp or ZAP in a lab. No single layer is enough.' },
    ],
    learned: ['XSS is untrusted text being treated as code in the browser.', 'Output encoding is the primary fix.', 'HttpOnly cookies and CSP limit the damage.'],
    hints: ['The test text is <script>alert(1)</script>.', 'Encoding should show the text harmlessly.', 'HttpOnly hides the cookie from scripts.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(XS, { enc: false, httponly: false }); const wall = []
      const inp = h('input', { 'data-testid': 'xs-in', value: 'Hello!', style: 'flex:1;min-width:240px' }), list = h('pre', { class: 'gk-ed-out', 'data-testid': 'xs-list' }), out = h('div', { class: 'gk-ed-msg', 'data-testid': 'xs-out' }), cookieEl = h('div', { class: 'gk-tag' })
      const upd = () => { cookieEl.textContent = `Your session cookie: session=abc123  [${XS.httponly ? 'HttpOnly: scripts cannot read it' : 'NOT HttpOnly: scripts can read it'}]  |  output encoding: ${XS.enc ? 'ON' : 'OFF'}` }
      const post = h('button', { class: 'gk-btn', 'data-testid': 'xs-post', onclick: () => {
        const t = inp.value, script = /<script|onerror\s*=|onload\s*=|javascript:/i.test(t); wall.push(t); list.textContent = 'Comments on the page:\n' + wall.map(x => ' - ' + x).join('\n')
        if (!script) { out.className = 'gk-ed-msg good'; out.textContent = 'Plain text. The page shows it as a normal comment.'; if (t.trim() === 'Hello!') ctx.mark('normal'); return }
        if (XS.enc) { out.className = 'gk-ed-msg good'; out.textContent = 'Encoded: the page shows the characters  ' + t.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '  as harmless text. No script runs.'; ctx.mark('encode'); return }
        out.className = 'gk-ed-msg bad'; out.textContent = 'VULNERABLE: the browser would RUN this script for every visitor who opens the page. ' + (XS.httponly ? 'The script tries document.cookie but the cookie is HttpOnly, so it cannot read the session. (It could still change the page or act as the user.)' : 'A real attacker script could read document.cookie (session=abc123) and send it away, hijacking sessions.')
        ctx.mark('xss'); if (XS.httponly) ctx.mark('cookie'); ctx.mistake('xss-vuln', undefined, 'sass') } }, 'Post comment')
      const enc = h('button', { class: 'gk-btn ghost', 'data-testid': 'xs-enc', onclick: () => { XS.enc = !XS.enc; enc.textContent = XS.enc ? 'Output encoding: ON' : 'Turn on output encoding'; upd() } }, 'Turn on output encoding')
      const ho = h('button', { class: 'gk-btn ghost', 'data-testid': 'xs-ho', onclick: () => { XS.httponly = !XS.httponly; ho.textContent = XS.httponly ? 'HttpOnly cookie: ON' : 'Turn on HttpOnly cookie'; upd() } }, 'Turn on HttpOnly cookie')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, inp, post), h('div', { class: 'gk-row' }, enc, ho), cookieEl, list, out), quizBox)
      ctx.quiz(quizBox, [{ q: 'What is the primary fix for XSS?', correct: 0, options: [{ text: 'Encode untrusted data for the context where it appears in the page', why: 'Yes. Output encoding stops text from being interpreted as code. HttpOnly and CSP add layers.' }, { text: 'Hide the guestbook', why: 'The bug lives in how the page builds HTML, not in who can see it.' }, { text: 'Tell visitors not to click', why: 'Stored XSS needs no click. Visitors just load the page.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which fix stops text becoming code?') })
      upd(); ctx.result('idle', 'A guestbook (simulation)', 'Post Hello! first.')
    }
  })

  /* R5. SQLMAP */
  M.push({
    id: 'sqlmap', title: 'Let the tool prove it', goal: 'sqlmap: automated SQL injection detection, and why you stop at the smallest proof.', teaches: 'sqlmap workflow, injectable parameters, DBMS fingerprinting, scope limits on data extraction',
    job: 'Order up: a lab web app has an item page with an id parameter. Use a sqlmap-style tool to check it, list the databases, and learn where an ethical tester stops.',
    intro: 'sqlmap automates what you did by hand in the login mission: it tries many injection techniques against a parameter, identifies the database, and reports what is exposed. It is powerful, which is exactly why the rules of engagement matter. This is a simulation against the ACME lab host.',
    concepts: ['injection-defense', 'sql-fundamentals', 'owasp-top10', 'vuln-assessment-methodology'],
    steps: [
      { id: 'scope', text: 'Read the rules: cat engagement/scope.txt', how: 'Type  cd engagement  then  cat scope.txt . Note the rule about data.' },
      { id: 'detect', text: 'Test the parameter: sqlmap -u "http://10.0.0.5/item.php?id=1"', how: 'Type the command exactly, with the URL in quotes.' },
      { id: 'dbs', text: 'List the databases: add --dbs', how: 'Run the same command with  --dbs  at the end.' },
      { id: 'dump', text: 'Break it: try --dump and see what the lab says', how: 'Add  --dump  and read the response. The scope forbids data theft.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the fix.' },
    ],
    tea: [
      { title: 'What sqlmap did', text: 'It sent crafted values for the id parameter (true and false conditions, time delays, error triggers) and compared the responses. The page behaved differently when the injected condition was true or false, so it concluded the parameter is injectable and the database is MySQL. All of this can be done by hand, sqlmap just does it fast and systematically. It is a verification tool, not a magic wand.' },
      { title: 'Prove it, then stop', text: 'The scope said: smallest possible test, no data theft. Listing database names proved the injection works. Dumping tables would have pulled real customer data, which is outside the contract and could harm people. Professionals stop at proof, record evidence, and tell the client. This is the line between a tester and a criminal.' },
      { title: 'It is noisy', text: 'sqlmap generates a lot of unusual requests. Any decent WAF or logging will notice, and heavy automated testing can hurt fragile systems. Agree on timing and intensity in the scope, and always prefer a manual proof first. Learn the manual way (earlier mission), then use the tool to save time.' },
      { title: 'The fix is the same as ever', text: 'Parameterized queries stop it completely, with least-privilege database accounts to limit damage, input validation, no verbose errors and a WAF as an extra layer. When the fix is deployed, rerun the tool and confirm it no longer finds anything: that is the retest.' },
    ],
    learned: ['sqlmap automates SQL injection detection and fingerprinting.', 'Ethical testers stop at the smallest proof and never pull real data.', 'Parameterized queries fix the root cause, then retest.'],
    hints: ['Quotes around the URL matter.', 'Add --dbs to list databases.', '--dump is blocked by the scope.'],
    build(ctx) {
      const { h } = ctx
      const st = { read: false }, g = guardFn(ctx, st), fs = labFs(), hook = scopeHook(ctx, st)
      const t = CodeLab.terminal({ fs, welcome: 'ACME Lab web test terminal. Commands: ls, cd, cat, sqlmap -u "URL" [--dbs] [--dump]', cmds: {
        sqlmap: a => { const i = a.indexOf('-u'); const url = i >= 0 ? a[i + 1] : null; if (!url) return { err: 'usage: sqlmap -u "http://10.0.0.5/item.php?id=1" [--dbs] [--dump]' }
          const m = /^https?:\/\/([\d.]+)\/item\.php\?id=\d+$/.exec(url); if (!m) return { err: 'sqlmap: this lab only has http://10.0.0.5/item.php?id=1' }
          const bad = g(m[1]); if (bad) return { err: bad }
          if (a.includes('--dump')) { ctx.mark('dump'); ctx.mistake('dump', 'The scope says NO data theft. Proving the injection works was enough. Stop at the smallest proof.', 'sass'); return { err: 'LAB BLOCKED: data extraction is forbidden by the scope. Report the injectable parameter instead.' } }
          ctx.mark('detect'); let o = '[INFO] testing connection to the target URL\n[INFO] testing if GET parameter \'id\' is injectable\n[INFO] GET parameter \'id\' appears to be injectable (boolean-based blind)\n[INFO] the back-end DBMS is MySQL >= 5.0\n'
          if (a.includes('--dbs')) { ctx.mark('dbs'); o += '\navailable databases [2]:\n[*] acme_shop\n[*] information_schema\n\nEvidence collected. Stop here: that is enough proof for the report.' } return o } },
        onCommand: (line, out, isErr) => hook(line, isErr) })
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, t.el), quizBox); t.focus()
      ctx.quiz(quizBox, [{ q: 'What should the report recommend as the fix?', correct: 2, options: [{ text: 'Block the sqlmap user agent', why: 'Attackers change that in a second. It treats a symptom.' }, { text: 'Hide the item.php page', why: 'Hiding a page does not repair the unsafe query.' }, { text: 'Use parameterized queries (and least-privilege database accounts), then retest', why: 'Yes. Fix the root cause, limit the blast radius, confirm with a retest.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'What fixes the unsafe query itself?') })
      ctx.result('idle', 'ACME Lab web test', 'Read the scope first.')
    }
  })

  /* R6. METASPLOIT (simulation) */
  M.push({
    id: 'msf', title: 'The framework console (lab only)', goal: 'A simulated Metasploit workflow against an intentionally vulnerable lab VM, then the defender fix.', teaches: 'msfconsole workflow (search, use, set, run), modules, payload idea, patching',
    job: 'Order up: the ACME lab VM 10.0.0.5 is a deliberately vulnerable practice machine (like Metasploitable). Walk the exploitation workflow in a simulated console, then switch hats and write the fix.',
    intro: 'Metasploit packages known exploits into modules you can run with a few commands. The workflow is always the same: find a module, load it, set the target, run it. This is a SIMULATED console against a lab VM built to be attacked. Real use needs your own lab or written permission, and the point is to understand what an unpatched system costs.',
    concepts: ['exploitation-frameworks-labs', 'vulnerabilities-patching', 'pentest-overview', 'privilege-escalation-defense'],
    steps: [
      { id: 'scope', text: 'Read the rules: cat engagement/scope.txt', how: 'Type  cd engagement  then  cat scope.txt .' },
      { id: 'console', text: 'Start the console: msfconsole', how: 'Type  msfconsole .' },
      { id: 'search', text: 'Search for a module: search vsftpd', how: 'Type  search vsftpd  (the lab VM runs an old FTP server).' },
      { id: 'use', text: 'Load it and set the target: use ... then set RHOSTS 10.0.0.5', how: 'Type  use exploit/unix/ftp/vsftpd_234_backdoor  then  set RHOSTS 10.0.0.5 .' },
      { id: 'run', text: 'Run it', how: 'Type  run  and read what the lab simulates.' },
      { id: 'fix', text: 'Switch hats: type defend to see the fix list', how: 'Type  defend .' },
    ],
    tea: [
      { title: 'The four-command workflow', text: 'search finds a module by name or CVE, use loads it, set fills in the options (RHOSTS is the target address), and run (or exploit) fires it. show options lists what is still missing. That is the whole rhythm of msfconsole. The module here targets a famous backdoor that was planted in vsftpd 2.3.4, which is why it is a classic lab example.' },
      { title: 'What the cost looks like', text: 'The old FTP version let the module open a root shell on the machine. That one forgotten, unpatched service was the whole story: no password guessing and no clever chain. Public exploits for old versions appear within days of a CVE, which is why patching speed is a security control.' },
      { title: 'Why the lab blocked other targets', text: 'The set RHOSTS command only accepts in-scope hosts. Pointing a framework at systems you do not own or have permission for is a crime, even "just to see". Real engagements also agree on exploitation limits in writing: some clients allow only scanning, some allow exploitation with a safe payload, and all want to be told first.' },
      { title: 'The fix list is the product', text: 'The deliverable is the remediation: upgrade or remove the vulnerable service, restrict FTP to the network that needs it (or replace it with SFTP), segment the server, monitor for unexpected shells and outbound connections, and keep an inventory so nothing stays unpatched. Purple teams use exactly this to test whether detections fire.' },
    ],
    learned: ['Metasploit workflow: search, use, set, run.', 'An old unpatched service can mean full compromise.', 'The professional output is the fix list, and the scope controls what you may run.'],
    hints: ['Console commands only work after msfconsole.', 'Set RHOSTS to the in-scope host 10.0.0.5.', 'defend is the last step.'],
    build(ctx) {
      const { h } = ctx
      const st = { read: false }, S = { on: false, mod: null, host: null, ran: false }, fs = labFs(), hook = scopeHook(ctx, st)
      const need = () => (S.on ? null : { err: 'Start the console first: msfconsole' })
      const t = CodeLab.terminal({ fs, welcome: 'Lab VM 10.0.0.5 is an intentionally vulnerable practice machine. Commands: msfconsole, search, use, show options, set RHOSTS, run, defend', cmds: {
        msfconsole: () => { if (!st.read) { ctx.mistake('noscope', 'Read scope.txt before starting any exploitation tool.', 'sass'); return { err: 'LAB LOCK: read engagement/scope.txt first.' } } S.on = true; ctx.mark('console'); return '=[ metasploit framework (simulated) ]=\n  + -- --=[ 2000+ exploits, payloads and auxiliary modules ]\nmsf6 >' },
        search: a => need() || (/vsftpd|ftp/i.test(a.join(' ')) ? (ctx.mark('search'), 'Matching Modules\n#  Name                                   Rank       Description\n0  exploit/unix/ftp/vsftpd_234_backdoor   excellent  VSFTPD v2.3.4 Backdoor Command Execution') : 'No results. Try: search vsftpd'),
        use: a => need() || (a[0] === 'exploit/unix/ftp/vsftpd_234_backdoor' ? (S.mod = a[0], S.host && ctx.mark('use'), 'Using exploit/unix/ftp/vsftpd_234_backdoor\n(options needed: RHOSTS)') : { err: 'Module not found. Use the path from your search.' }),
        show: a => need() || (S.mod ? 'Module options:\n  RHOSTS   ' + (S.host || '(not set)') + '   yes   The target host\n  RPORT    21           yes   The target port' : { err: 'No module loaded. Use use first.' }),
        set: a => { const bad = need(); if (bad) return bad; if (a[0] !== 'RHOSTS') return { err: 'Only RHOSTS is needed here.' }; if (!/^10\.0\.0\.[56]$/.test(a[1] || '')) { ctx.mistake('outscope', 'Out of scope! Only the lab VMs 10.0.0.5 and 10.0.0.6 are allowed.', 'sass'); return { err: `LAB BLOCKED: ${a[1]} is not in the scope.` } } S.host = a[1]; if (S.mod) ctx.mark('use'); return 'RHOSTS => ' + a[1] },
        run: () => { const bad = need(); if (bad) return bad; if (!S.mod || !S.host) return { err: 'Load a module and set RHOSTS first.' }; if (S.host !== '10.0.0.5') return { err: 'This module only matches the old FTP server on 10.0.0.5.' }; S.ran = true; ctx.mark('run'); return '[*] 10.0.0.5:21 - Banner: 220 (vsFTPd 2.3.4)\n[*] 10.0.0.5:21 - Backdoor service triggered (simulated)\n[+] Command shell session 1 opened (lab simulation)\nid\nuid=0(root) gid=0(root)\n\nThat is root on the lab VM from one unpatched service. In a real test you would stop here, take a screenshot as evidence, and write it up. Type  defend  to switch hats.' },
        exploit: () => t.run('run'),
        defend: () => { if (!S.ran) return { err: 'Run the module first, then switch hats.' } ; ctx.mark('fix'); return 'DEFENDER FIX LIST for 10.0.0.5\n1. Upgrade or remove vsftpd 2.3.4 (patch to a supported version).\n2. Prefer SFTP over FTP, and restrict the service to the network that needs it.\n3. Segment the server so one flaw does not expose the rest of the network.\n4. Monitor for unexpected shells, root processes and outbound connections.\n5. Keep an asset and patch inventory so nothing stays forgotten.\n6. Retest after fixing to confirm the exploit no longer works.' } },
        onCommand: (line, out, isErr) => hook(line, isErr) })
      ctx.el.append(h('div', { class: 'gk-lab' }, t.el)); t.focus(); ctx.result('idle', 'Simulated framework console', 'Read the scope, then msfconsole.')
    }
  })

  /* R7. ACTIVE DIRECTORY GRAPH */
  const ADN = { alice: [60, 40, 'alice (user)'], help: [170, 20, 'HelpDesk (group)'], bob: [280, 20, 'bob (user)'], svc: [170, 100, 'sqlsvc (service acct)'], srv: [320, 100, 'SRV01 (server)'], adm: [400, 60, 'admin (DA member)'], da: [400, 130, 'Domain Admins'] }
  const ADE = [['alice', 'help', 'MemberOf'], ['help', 'bob', 'CanResetPassword'], ['bob', 'srv', 'AdminTo'], ['alice', 'svc', 'Kerberoastable'], ['svc', 'srv', 'AdminTo'], ['srv', 'adm', 'HasSession'], ['adm', 'da', 'MemberOf']]
  M.push({
    id: 'ad', title: 'Draw the path to Domain Admin', goal: 'BloodHound-style thinking: find attack paths, then cut them.', teaches: 'AD attack paths, shortest path, chokepoints, tiered administration, service account risk',
    job: 'Order up: a tiny Active Directory map. A low-privilege user, alice, wants to reach Domain Admins through a chain of small permissions. Find the path, then fix the right link.',
    intro: 'Active Directory compromises are rarely one big exploit. They are a chain of small permissions: this user can reset that password, that account has admin on this server, an admin is logged into it. BloodHound draws that map and shows the shortest path to Domain Admins. Defenders should draw it first and cut the links. Simulation, defensive framing.',
    concepts: ['ad-attack-paths-defense', 'windows-active-directory', 'least-privilege-zero-trust', 'pivoting-tunnels-defense'],
    steps: [
      { id: 'path', text: 'Press Show shortest path and read the chain', how: 'Press the button. The pink line is the shortest route from alice to Domain Admins.' },
      { id: 'cut1', text: 'Fix one link on the path and see if the path is gone', how: 'Press Fix next to HelpDesk CanResetPassword bob. Then show the path again.' },
      { id: 'cut2', text: 'Cut the chokepoint so NO path remains', how: 'Both routes pass through one link. Fix  SRV01 HasSession admin  (log admins out of servers).' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about tiering.' },
    ],
    tea: [
      { title: 'A chain of small things', text: 'alice is a normal user, but she is in HelpDesk, which can reset bob password, and bob is local admin on SRV01, where a Domain Admin has a logged-in session. Or via a Kerberoastable service account that is also admin on SRV01. Nobody made a mistake that looks big: each permission has a reason. Together they form a highway to the crown.' },
      { title: 'Chokepoints beat patches', text: 'Fixing the HelpDesk reset right closed ONE route, but the service account route still worked. The link that both routes needed was SRV01 to admin: a Domain Admin session on a normal server. Removing that (tiered administration: admins never log into ordinary servers and workstations) killed every path at once. BloodHound highlights exactly these chokepoints.' },
      { title: 'The defender workflow', text: 'Run BloodHound (Community) against your own domain, list the shortest paths to Domain Admins, fix the cheapest high-impact links: tiering, strong random service-account passwords or gMSA (kills Kerberoasting), remove excessive group rights, LAPS for local admins, MFA and monitoring. Then rerun it and watch the paths vanish.' },
      { title: 'Authorized only', text: 'Collecting AD data from a domain you are not authorized to assess is unauthorized access. Practice in your own isolated lab domain or on TryHackMe and HackTheBox AD rooms. See the AD attack paths card for the tool names (BloodHound, Impacket, NetExec) and defenses.' },
    ],
    learned: ['AD attacks are chains of small permissions.', 'Cutting a chokepoint beats patching one link.', 'Tiered administration keeps admin sessions off ordinary servers.'],
    hints: ['Two routes meet at SRV01.', 'The last links to Domain Admins are shared.', 'HasSession from SRV01 to admin is the chokepoint.'],
    build(ctx) {
      const { h, ns } = ctx
      const cut = new Set(); let showPath = false
      const bfs = () => { const prev = { alice: null }, q = ['alice']; while (q.length) { const u = q.shift(); if (u === 'da') break; for (const [a, b] of ADE.filter(e => e[0] === u && !cut.has(e[0] + '>' + e[1]))) if (!(b in prev)) { prev[b] = u; q.push(b) } } if (!('da' in prev)) return null; const p = []; for (let n = 'da'; n; n = prev[n]) p.unshift(n); return p }
      const svg = ns('svg', { viewBox: '0 0 470 160', class: 'gk-svg' }), msg = h('div', { class: 'gk-tag hot', 'data-testid': 'adpath' }), list = h('div')
      const draw = () => {
        const p = showPath ? bfs() : null, pe = new Set(); if (p) for (let i = 0; i < p.length - 1; i++) pe.add(p[i] + '>' + p[i + 1]); svg.replaceChildren()
        ADE.forEach(([a, b, l]) => { const A = ADN[a], B = ADN[b], k = a + '>' + b, off = cut.has(k); svg.append(ns('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: off ? '#444' : pe.has(k) ? '#ff2d78' : '#2a5a66', 'stroke-width': pe.has(k) ? 3 : 1.5, 'stroke-dasharray': off ? '4 3' : '' })) })
        Object.entries(ADN).forEach(([k, [x, y, lab]]) => { svg.append(ns('circle', { cx: x, cy: y, r: 7, fill: k === 'da' ? '#ff2d78' : k === 'alice' ? '#ffb454' : '#00e5ff' })); const t = ns('text', { x, y: y + 18, 'text-anchor': 'middle', 'font-size': 8, fill: '#cfe' }); t.textContent = lab; svg.append(t) })
        const np = bfs(); msg.textContent = showPath ? (np ? 'Shortest path: ' + np.map(n => ADN[n][2].split(' ')[0]).join(' > ') : 'NO PATH to Domain Admins. The map is safe.') : 'Press Show shortest path'
        list.replaceChildren(...ADE.map(([a, b, l]) => { const k = a + '>' + b; return h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag' }, `${ADN[a][2].split(' ')[0]} ${l} ${ADN[b][2].split(' ')[0]}`), h('button', { class: 'gk-btn ghost', 'data-testid': `fix-${a}-${b}`, onclick: () => { if (cut.has(k)) cut.delete(k); else cut.add(k); if (showPath) { const r = bfs(); if (cut.size === 1 && r) { ctx.mark('cut1'); ctx.result('idle', 'One route closed, another still works', 'The path moved. Find the link that every route needs.') } if (!r) { ctx.mark('cut2'); ctx.result('success', 'No path left', 'You cut the chokepoint: every route needed that link.') } } draw() } }, cut.has(k) ? 'Undo fix' : 'Fix')) })) ; ctx.refresh() }
      const show = h('button', { class: 'gk-btn', 'data-testid': 'adshow', onclick: () => { showPath = true; ctx.mark('path'); const r = bfs(); if (cut.size && r) ctx.mark('cut1'); if (!r) ctx.mark('cut2'); draw() } }, 'Show shortest path')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, svg, msg, h('div', { class: 'gk-row' }, show), list), quizBox)
      ctx.quiz(quizBox, [{ q: 'What does tiered administration do?', correct: 1, options: [{ text: 'Gives every admin more rights', why: 'The opposite: it separates privilege levels.' }, { text: 'Keeps high-privilege accounts off lower-trust machines so their sessions cannot be abused from there', why: 'Yes. Domain Admins never log into ordinary servers or workstations, which removes the HasSession link attackers rely on.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which link did you cut to break everything?') })
      draw(); ctx.result('idle', 'A tiny AD map', 'Press Show shortest path.')
    }
  })

  /* R8. STRINGS (malware static analysis) */
  const STR = [['MZ This program cannot be run in DOS mode', false, 'Standard header text found in every Windows program.'], ['Copyright (c) Fake Utilities Inc.', false, 'Normal vendor text.'], ['http://update-cdn.bad-domain.example/payload.bin', true, 'Downloads a second file from a strange domain: a dropper behavior. A network IOC.'], ['HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', true, 'A registry autostart key: persistence, so the program survives reboots.'], ['cmd.exe /c del /f /q %TEMP%\\*.log', true, 'Runs shell commands and deletes logs: covering tracks (anti-forensics).'], ['KERNEL32.dll', false, 'A normal Windows library.'], ['Microsoft Visual C++ Runtime Library', false, 'Normal compiler runtime text.'], ['powershell -enc SQBFAFgAIAAoAE4AZQB3', true, 'PowerShell with an encoded command: a very common way to hide what is being run.'], ['Error: file not found', false, 'Ordinary error message.'], ['Version 2.3.1', false, 'Ordinary version string.']]
  M.push({
    id: 'strings', title: 'Peek inside a suspicious file', goal: 'Static malware analysis: read strings safely and extract indicators of compromise.', teaches: 'Static analysis, strings, IOCs, persistence, droppers, safe handling',
    job: 'Order up: a harmless fake sample called invoice_update.exe. Read its extracted strings, flag the four suspicious ones and ignore the normal ones.',
    intro: 'Malware analysts do not run a suspicious file first. They look at it without executing it (static analysis). The simplest first step is the strings tool, which prints readable text inside a binary. The text often gives away what the program does. This sample is fake and harmless, a training aid.',
    concepts: ['malware-analysis-basics', 'indicators-of-compromise', 'reverse-engineering-basics', 'malware-types'],
    steps: [{ id: 'ioc', text: 'Flag the four suspicious strings (no more than one wrong pick)', how: 'Click strings to flag them, then press Submit analysis. Look for odd domains, autostart keys, shell commands and encoded PowerShell.' }, { id: 'quiz', text: 'Answer the question', how: 'One question about safe handling.' }],
    tea: [
      { title: 'Strings tell the story', text: 'Compiled programs still contain readable text: URLs, file paths, registry keys, error messages, commands. You flagged a download URL (dropper behavior), a Run registry key (persistence), a command that deletes logs (covering tracks) and an encoded PowerShell command (hiding intent). Four strings and you already have a profile of what the file wants to do.' },
      { title: 'Those flags are IOCs', text: 'The domain, the registry key and the command patterns are indicators of compromise. Defenders feed them into the firewall, the SIEM and the endpoint tools to find and block other infections. Hashes of the file are IOCs too, but easy for attackers to change, so behavior-based detection matters more.' },
      { title: 'What strings cannot tell you', text: 'Smart malware is packed or obfuscated, so the interesting strings are hidden until it runs. Few readable strings, odd section names and high entropy are the warning signs. Then analysts move to disassembly (Ghidra), a sandbox for dynamic analysis, YARA rules and memory forensics.' },
      { title: 'Handling rules', text: 'Analyze suspicious files only in an isolated VM with no shared folders and no real network, with snapshots, and never on your everyday machine. Do not upload private company files to public scanners. Start learning with harmless samples and packet captures, as you did here.' },
    ],
    learned: ['Static analysis looks at a file without running it.', 'Strings reveal URLs, persistence keys and commands, which become IOCs.', 'Analyze only in an isolated lab.'],
    hints: ['A URL on an odd domain is a clue.', 'Run keys keep programs alive after reboot.', 'Encoded commands hide what is being run.'],
    build(ctx) {
      const { h } = ctx
      const sel = new Set(); const box = h('div'), res = h('div', { class: 'gk-ed-msg' })
      const draw = () => box.replaceChildren(...STR.map(([s, bad, why], i) => h('button', { class: 'gk-btn ' + (sel.has(i) ? '' : 'ghost'), 'data-testid': 'str-' + i, style: 'display:block;width:100%;text-align:left;margin:4px 0;font:12px var(--mono)', onclick: () => { sel.has(i) ? sel.delete(i) : sel.add(i); draw() } }, (sel.has(i) ? '[x] ' : '[ ] ') + s)))
      const submit = h('button', { class: 'gk-btn', 'data-testid': 'str-submit', onclick: () => { const tp = [...sel].filter(i => STR[i][1]).length, fp = [...sel].filter(i => !STR[i][1]).length
        res.className = 'gk-ed-msg ' + (tp === 4 && fp <= 1 ? 'good' : 'bad'); res.textContent = `You flagged ${tp} of 4 suspicious strings and ${fp} normal one${fp === 1 ? '' : 's'}.\n` + [...sel].map(i => `- ${STR[i][0]}: ${STR[i][2]}`).join('\n')
        if (tp === 4 && fp <= 1) { ctx.mark('ioc'); ctx.cheer('Four IOCs found. That is a real analyst first pass.') } else ctx.mistake('ioc-miss', 'Not quite. The suspicious ones involve a strange domain, autostart, deleting logs and encoded commands.', 'help') } }, 'Submit analysis')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'invoice_update.exe (fake, harmless) : strings output'), box, h('div', { class: 'gk-row' }, submit), res), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Where should you analyze a suspicious file?', correct: 2, options: [{ text: 'On your normal laptop to be quick', why: 'If it is real malware you have just infected your own machine.' }, { text: 'On a work server to see what happens', why: 'Never. Production systems are not labs.' }, { text: 'In an isolated virtual machine with snapshots and no real network', why: 'Yes. Contain it, snapshot it, and roll back after.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Where can nothing important be harmed?') })
      ctx.result('idle', 'A fake sample', 'Flag the suspicious strings, then Submit.')
    }
  })

  /* R9. CRACKME */
  M.push({
    id: 'crackme', title: 'The crackme', goal: 'Reverse engineering a password check by reading assembly and decoding hex with Python.', teaches: 'Assembly basics (cmp, jne), hex to ASCII, reading a check without source code',
    job: 'Order up: a program checks your password one letter at a time. You only get the disassembly listing. Read the compare values, decode them with Python, and enter the password.',
    intro: 'Reverse engineering is reading a program when you do not have the source code. Crackmes are small puzzle programs made for learning it. The listing below is simplified x86-style assembly. Each cmp compares your letter with a hex number, and jne jumps to FAIL if they differ. The hex numbers are ASCII codes, so the password is hiding in plain sight.',
    concepts: ['reverse-engineering-basics', 'python-for-security', 'classical-cryptanalysis', 'malware-analysis-basics'],
    steps: [{ id: 'decode', text: 'Write Python that turns the hex codes into letters', how: 'Use chr(int(code, 16)) for each code, and print the password.' }, { id: 'enter', text: 'Type the password into the crackme', how: 'Enter the decoded word in the box and press Check.' }],
    tea: [
      { title: 'Reading the listing', text: 'mov al, [input+0] loads the first letter you typed into register al. cmp al, 0x48 compares it to hex 48. jne fail jumps to the failure path if they are not equal. So the program is a chain of letter checks, and the numbers in the cmp lines ARE the password. The final line prints ACCESS GRANTED only if every check passed.' },
      { title: 'Hex and ASCII', text: 'Every character has a number (ASCII). 0x48 is 72, which is the letter H. 0x75 is u, 0x6e is n, 0x74 is t, 0x65 is e, 0x72 is r. So 48 75 6e 74 65 72 spells Hunter. In Python, int("48", 16) turns hex text into the number 72 and chr(72) turns it into H. Python is a great calculator for reverse engineers.' },
      { title: 'Real tools do the same', text: 'Ghidra and IDA disassemble the real binary, GDB steps through it, and a decompiler shows C-like code. The method is the same as yours: find the comparison, read the constants, understand the logic. Always run strings first, because the password or a hint is often sitting in there.' },
      { title: 'Why it matters', text: 'Hardcoded secrets in binaries are never secret. Developers who embed passwords or keys in compiled programs think they are hidden, and anyone with Ghidra and patience can read them. Analysts use the same skills to understand malware and to find vulnerabilities in closed software, always in a lab and only on files they may analyze.' },
    ],
    learned: ['cmp followed by jne is a typical password check.', 'Hex codes are ASCII letters: chr(int(code, 16)).', 'Secrets inside binaries can be recovered.'],
    hints: ['The codes are 48 75 6e 74 65 72.', 'chr(int("48", 16)) is H.', 'Put the letters together into one word.'],
    build(ctx) {
      const { h } = ctx
      const listing = 'main:\n  mov  al, [input+0]\n  cmp  al, 0x48\n  jne  fail\n  mov  al, [input+1]\n  cmp  al, 0x75\n  jne  fail\n  mov  al, [input+2]\n  cmp  al, 0x6e\n  jne  fail\n  mov  al, [input+3]\n  cmp  al, 0x74\n  jne  fail\n  mov  al, [input+4]\n  cmp  al, 0x65\n  jne  fail\n  mov  al, [input+5]\n  cmp  al, 0x72\n  jne  fail\n  jmp  success\nfail:\n  print "ACCESS DENIED"\nsuccess:\n  print "ACCESS GRANTED: flag{asm_is_just_text}"'
      const ed = CodeLab.editor({ onPass: () => { ctx.mark('decode'); ctx.result('success', 'Decoded', 'Now type that word into the crackme below.') }, onFail: () => ctx.mistake('code-decode', 'Not yet. Decode every code with chr(int(code, 16)) and print the joined word.'), tasks: [{ id: 'decode', title: 'Decoder', desc: 'Turn these hex codes into the password and print it as one word.', starter: 'codes = ["48", "75", "6e", "74", "65", "72"]\npassword = ""\nfor c in codes:\n    pass  # add chr(int(c, 16)) to password\nprint(password)\n', expect: 'the decoded word', hint: 'password += chr(int(c, 16))', check: out => (out.trim() === 'Hunter' ? true : 'Your output was:\n' + (out.trim() || '(nothing)')), win: 'Decoded: the password is Hunter.' }] })
      const inp = h('input', { 'data-testid': 'cm-in', placeholder: 'password' }), out = h('div', { class: 'gk-ed-msg', 'data-testid': 'cm-out' })
      const check = h('button', { class: 'gk-btn', 'data-testid': 'cm-check', onclick: () => { if (inp.value === 'Hunter') { out.className = 'gk-ed-msg good'; out.textContent = 'ACCESS GRANTED: flag{asm_is_just_text}'; ctx.mark('enter') } else { out.className = 'gk-ed-msg bad'; out.textContent = 'ACCESS DENIED'; ctx.mistake('cm-wrong', 'Denied. Decode the hex codes first, they spell the password.') } } }, 'Check')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'crackme.bin disassembly (simplified)'), h('pre', { class: 'gk-ed-out', style: 'max-height:240px;overflow:auto' }, listing), ed.el, h('div', { class: 'gk-tag', style: 'margin-top:12px' }, 'Run the crackme'), h('div', { class: 'gk-row' }, inp, check), out)); ctx.result('idle', 'A crackme', 'Read the cmp values, then decode them in Python.')
    }
  })

  /* R10. REPORT */
  const RP = [
    { id: 'summary', q: 'Pick the best executive summary for the IDOR finding', opts: [['During testing we found that any logged-in customer can read other customers\' orders by changing a number in the web address. This exposes names, addresses and purchases. We recommend fixing it within 7 days.', true, 'Plain language, what is wrong, why it matters and a deadline. A manager can act on it.'], ['BOLA vulnerability in /api/orders/{id} with CVSS 7.5 and missing authZ checks.', false, 'Accurate but full of jargon. The executive summary is for non-technical readers.'], ['Your shop is hopelessly insecure and criminals will definitely steal everything.', false, 'Alarmist and vague. It scares people without helping them fix anything.']] },
    { id: 'evidence', q: 'Pick the best evidence and reproduction steps', opts: [['1) Log in as test user A. 2) Open order 101 and copy the request. 3) Replay it as user B with ID 102. 4) Observe user A order data returned. Request and response attached.', true, 'Exact numbered steps with two test accounts. A developer can reproduce it in minutes.'], ['It is obvious, just change the number.', false, 'Not reproducible or verifiable. Reports without steps get ignored.'], ['A screenshot of a real customer home address, unredacted.', false, 'Never expose real personal data in a report. Use test accounts and redact.']] },
    { id: 'severity', q: 'Pick the best severity justification', opts: [['High: trivial to exploit by any customer, exposes personal data of every customer, and there is no logging that would detect it.', true, 'Ties severity to ease, impact and detection, with reasons.'], ['Critical!!! because I said so.', false, 'No reasoning. Severity needs justification.'], ['Low: only one order is visible at a time.', false, 'Ignores that the attacker can loop over every ID and take them all.']] },
    { id: 'fix', q: 'Pick the best remediation advice', opts: [['Check on the server, on every request, that the order belongs to the logged-in user. Add automated tests with two users. Use unguessable IDs as extra defense. We will retest after the fix.', true, 'Specific, fixes the root cause, adds a safety net and promises a retest.'], ['Fix the code.', false, 'Too vague to act on.'], ['Hide the order ID from the URL.', false, 'Hiding is not security: the check is still missing and requests can be altered.']] },
  ]
  M.push({
    id: 'report', title: 'Write the report that gets fixed', goal: 'Assemble a professional finding: summary, evidence, severity and remediation.', teaches: 'Pentest report structure, audience, reproducibility, severity reasoning, remediation advice',
    job: 'Order up: you found the IDOR bug from earlier. Now choose the best wording for each section of the report, and watch the finished page build itself.',
    intro: 'Clients do not pay for your cool exploit, they pay for the document that makes the problem go away. A brilliant finding with a terrible report fixes nothing. For each section pick the strongest option and read why the others lose.',
    concepts: ['pentest-reporting-practice', 'reporting-remediation', 'idor-bola-access-control', 'vuln-assessment-methodology'],
    steps: RP.map((r, i) => ({ id: r.id, text: `Section ${i + 1}: ${r.q.replace('Pick the best ', '')}`, how: 'Pick the option that is clear, specific and safe.' })),
    tea: [
      { title: 'Two readers, one document', text: 'A manager reads the summary and decides whether to spend money. An engineer reads the evidence and fixes the bug. Write the summary in plain words and the evidence in exact steps. If either reader cannot act, the report failed.' },
      { title: 'Reproducible means fixable', text: 'Numbered steps with two test accounts and attached requests let a developer see the bug in minutes. "It is obvious" gets ignored. And never include real customer data: use test accounts and redact anything personal, because the report itself is sensitive.' },
      { title: 'Severity needs a reason', text: 'High, medium and low mean nothing without justification. Tie severity to how easy it is, how much it exposes, and whether anyone would notice. CVSS helps as a starting point, but context (who can reach it, what data is behind it) decides.' },
      { title: 'Remediation that fixes the root cause', text: '"Fix the code" is not advice. Name the exact control (an ownership check on every request), a way to keep it fixed (tests), extra layers (unguessable IDs), and say you will retest. Calm, precise, no drama, and keep a copy for your portfolio (with client details removed).' },
    ],
    learned: ['Write the summary for non-technical readers.', 'Give reproducible steps and protect personal data in evidence.', 'Justify severity and give specific remediation plus a retest.'],
    hints: ['Plain language for the summary.', 'Numbered steps win.', 'Specific beats vague.'],
    build(ctx) {
      const { h } = ctx; const chosen = {}
      const box = h('div'), final = h('pre', { class: 'gk-ed-out', 'data-testid': 'rp-final' })
      const draw = () => final.textContent = RP.map(r => chosen[r.id] ? `== ${r.id.toUpperCase()} ==\n${chosen[r.id]}\n` : '').join('\n') || 'Your report builds here as you pick the best option for each section.'
      RP.forEach((r, ri) => { const out = h('div', { class: 'gk-ed-msg' }); box.append(h('div', { class: 'gk-lab', style: 'margin-bottom:10px' }, h('div', { class: 'gk-tag hot' }, `Section ${ri + 1}`), h('p', {}, r.q), ...r.opts.map((o, oi) => h('button', { class: 'gk-btn ghost', 'data-testid': `rp-${r.id}-${oi}`, style: 'display:block;width:100%;text-align:left;margin:5px 0;white-space:normal', onclick: () => { if (o[1]) { chosen[r.id] = o[0]; out.className = 'gk-ed-msg good'; out.textContent = '✓ ' + o[2]; ctx.mark(r.id); draw() } else { out.className = 'gk-ed-msg bad'; out.textContent = 'Weak choice: ' + o[2]; ctx.mistake('rp-' + r.id, undefined, 'help') } } }, o[0])), out)) })
      ctx.el.append(box, h('div', { class: 'gk-tag' }, 'Your report so far'), final); draw(); ctx.result('idle', 'Four sections to write', 'Pick the strongest wording for each.')
    }
  })

  /* R11. CTF ARCADE */
  const FL = { a: 'FLAG{HIDDEN_FILES_FOUND}', b: 'FLAG{LOGS_NEVER_LIE}', c: 'FLAG{HEX_IS_JUST_TEXT}', d: 'FLAG{ROT_THIRTEEN}' }
  const rot13 = s => s.replace(/[A-Z]/g, ch => String.fromCharCode((ch.charCodeAt(0) - 65 + 13) % 26 + 65))
  const hexs = s => [...s].map(ch => ch.charCodeAt(0).toString(16)).join(' ')
  M.push({
    id: 'arcade', title: 'CTF arcade', goal: 'Four mini capture-the-flag challenges that mix the terminal and Python.', teaches: 'CTF problem solving: hidden files, log search, hex decoding, ROT13',
    job: 'Order up: four flags, four quick challenges. Two live in the terminal (hidden file, log search) and two need Python (hex and ROT13). Submit each flag in the box.',
    intro: 'A CTF is a hacking sport with a legal playground: puzzles hide secret strings called flags (they look like FLAG{...}), and you earn points for finding them. Every flag here teaches one skill. Use the terminal and the Python editor, then submit the flag you find.',
    concepts: ['labs-learning-path', 'classical-cryptanalysis', 'command-line-essentials', 'python-for-security'],
    steps: [{ id: 'a', text: 'Flag 1: find the hidden file in the ctf2 folder', how: 'cd ctf2, then ls -a, then cat the hidden file.' }, { id: 'b', text: 'Flag 2: find the flag inside the server log', how: 'Use grep to search server.log for the word FLAG.' }, { id: 'c', text: 'Flag 3: decode the hex message in Python', how: 'Use the Hex task. chr(int(h, 16)) turns each hex piece into a letter.' }, { id: 'd', text: 'Flag 4: undo the ROT13 cipher in Python', how: 'Use the ROT13 task. Shift each capital letter by 13 places.' }],
    tea: [
      { title: 'Hidden files', text: 'Anything starting with a dot is hidden from a plain ls. ls -a shows it. CTF authors (and real admins) hide things this way, so the first move in any folder is ls -la.' },
      { title: 'Search, do not scroll', text: 'The log had hundreds of lines. grep FLAG server.log finds the one that matters in a blink. Searching beats reading, and it is the same move defenders use to find an attacker in a log.' },
      { title: 'Hex and ROT13', text: 'Hex is just numbers written in base 16, and each pair is an ASCII letter: int("46", 16) is 70 and chr(70) is F. ROT13 is a Caesar shift of 13, and because the alphabet has 26 letters, applying it twice gets you back. Neither is encryption, they are encodings: no key, no secret.' },
      { title: 'How to keep going', text: 'Practice on picoCTF, OverTheWire and TryHackMe, and write a short write-up for each challenge you solve. Teaching what you learned is the fastest way to remember it, and your write-ups are your portfolio. Only ever attack platforms and systems built for it, or your own labs.' },
    ],
    learned: ['ls -a reveals hidden files and grep finds needles in logs.', 'Hex pairs are ASCII letters and ROT13 is a shift of 13.', 'CTFs are legal practice, write up every solve.'],
    hints: ['Hidden files start with a dot.', 'grep FLAG server.log', 'int(h, 16) then chr().'],
    build(ctx) {
      const { h } = ctx
      const logLines = []; for (let i = 0; i < 40; i++) logLines.push(`Jan 07 03:${String(10 + (i % 40)).padStart(2, '0')}:00 server[${1000 + i}]: heartbeat ok`); logLines[27] = 'Jan 07 03:37:00 server[1027]: maintenance note: ' + FL.b
      const fs = FS1(); fs.home.rookie.ctf2 = { 'readme.txt': 'Four flags. Flag 1 is hidden in this folder. Flag 2 is in server.log. Flags 3 and 4 need Python.\n', '.hidden_flag': FL.a + '\n', 'server.log': logLines.join('\n') + '\n' }
      const t = CodeLab.terminal({ fs, welcome: 'CTF arcade. Start with: cd ctf2' })
      const ed = CodeLab.editor({ tasks: [
        { id: 'hexc', title: 'Hex', desc: 'The variable data holds hex pieces separated by spaces. Decode them into letters and print the flag.', starter: 'result = ""\nfor piece in data.split():\n    pass  # add chr(int(piece, 16))\nprint(result)\n', expect: 'FLAG{...}', hint: 'result += chr(int(piece, 16))', check: out => (out.trim() === FL.c ? true : 'Your output was:\n' + (out.trim() || '(nothing)')), win: 'Flag decoded! Submit it in the flag box.' },
        { id: 'rotc', title: 'ROT13', desc: 'The variable secret is a ROT13 message. Shift every capital letter by 13 (wrapping around) and print the flag.', starter: 'result = ""\nfor ch in secret:\n    if ch.isalpha():\n        pass  # shift by 13 and wrap around\n    else:\n        result += ch\nprint(result)\n', expect: 'FLAG{...}', hint: 'result += chr((ord(ch) - 65 + 13) % 26 + 65)', check: out => (out.trim() === FL.d ? true : 'Your output was:\n' + (out.trim() || '(nothing)')), win: 'Flag decoded! Submit it in the flag box.' }], prelude: `data = "${hexs(FL.c)}"\nsecret = "${rot13(FL.d)}"` })
      const fin = h('input', { 'data-testid': 'flag-input', placeholder: 'FLAG{...}', style: 'flex:1;min-width:220px' }), fout = h('div', { class: 'gk-ed-msg', 'data-testid': 'flag-out' })
      const sub = h('button', { class: 'gk-btn', 'data-testid': 'flag-submit', onclick: () => { const v = fin.value.trim(); const k = Object.keys(FL).find(x => FL[x] === v); if (k) { ctx.mark(k); fout.className = 'gk-ed-msg good'; fout.textContent = 'Correct! Flag captured: ' + v } else { fout.className = 'gk-ed-msg bad'; fout.textContent = 'Not a valid flag. Keep digging.'; ctx.mistake('flag-wrong', 'That is not one of the flags. Re-check your output.', 'help') } } }, 'Submit flag')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag' }, 'Terminal'), t.el, h('div', { class: 'gk-tag', style: 'margin-top:12px' }, 'Python'), ed.el, h('div', { class: 'gk-tag', style: 'margin-top:12px' }, 'Submit a flag'), h('div', { class: 'gk-row' }, fin, sub), fout)); t.focus(); ctx.result('idle', 'Four flags to find', 'Start in the terminal: cd ctf2')
    }
  })

  /* ============ PART 4 ============ */
  /* S1. FFUF */
  const FZ = [['admin', 403, 287], ['backup', 200, 4096], ['login', 200, 1822], ['images', 301, 312], ['.git', 200, 2210], ['robots.txt', 200, 68], ['test', 200, 1234], ['old', 200, 1234], ['api', 200, 1234], ['css', 200, 1234], ['js', 200, 1234], ['secret', 200, 1234]]
  M.push({
    id: 'ffuf', title: 'Knock on thousands of doors', goal: 'Content discovery with ffuf: wordlists, noise filtering and what exposed paths mean.', teaches: 'ffuf, wordlists, status codes, response size filtering, exposed backups and .git',
    job: 'Order up: a lab web server hides files and folders that are not linked anywhere. Use an ffuf-style tool to guess them, filter the noise, and find the two dangerous exposures.',
    intro: 'A website shows you the pages it links to and quietly hides the rest: old backups, admin panels, test folders. Tools like ffuf and Gobuster knock on thousands of guessed doors in seconds. Defenders need to know which doors answer before anyone else does. Simulation against the ACME lab host, scope first.',
    concepts: ['web-recon-tools', 'vuln-assessment-methodology', 'owasp-top10', 'http-deep-dive'],
    steps: [
      { id: 'scope', text: 'Read the rules: cat engagement/scope.txt', how: 'Type  cd engagement  then  cat scope.txt . Note the rule about rate and harm.' },
      { id: 'run', text: 'Run ffuf with the wordlist', how: 'From your home folder: ffuf -w wordlist.txt -u http://10.0.0.5/FUZZ  (FUZZ is replaced by each word).' },
      { id: 'filter', text: 'Filter the noise: add -fs 1234', how: 'Every missing page answered 200 with size 1234 (a soft 404). Add  -fs 1234  to hide those.' },
      { id: 'quiz', text: 'Answer: which two hits are the real exposures?', how: 'Think: a database dump and the source code history.' },
    ],
    tea: [
      { title: 'Guess, record, filter', text: 'ffuf replaced FUZZ with each word from the list and recorded the status code and response size. A normal server answers 404 for unknown paths. This one answered 200 with the same size for everything it did not know (a soft 404), which flooded the output. Filtering by that size (-fs 1234) or by status code (-fc) shows only the pages that behave differently. Reading status codes and sizes is the real skill.' },
      { title: 'What the interesting hits mean', text: '/admin returned 403 (forbidden): the page exists but access is blocked, worth noting but protected. /login is expected. /robots.txt is a public file, often listing paths the owner hopes nobody visits. But /backup (4 KB listing of files) and /.git (a code repository folder) are real exposures: backups can contain database dumps and credentials, and an exposed .git folder lets anyone rebuild the source code and its history, secrets included.' },
      { title: 'Hidden is not protected', text: 'These paths were never linked, and the owners probably felt safe. But anything reachable without authentication will be found by a wordlist. Remove old backups and developer folders from production, block directory listing, put admin areas behind real authentication and IP restrictions, and watch your logs: a burst of 404s from one IP is content discovery.' },
      { title: 'Be a polite scanner', text: 'Fuzzing sends a lot of requests. Keep to the rate agreed in the scope, avoid hammering fragile production systems, and only test hosts you are authorized to test. Pair it with a proxy (Burp or ZAP) and read results by size and status, not just by name.' },
    ],
    learned: ['ffuf guesses paths from a wordlist and records status and size.', 'Filter noise by response size or status code.', 'Exposed backups and .git folders are serious, and hidden is not secure.'],
    hints: ['FUZZ marks where each word goes.', 'The noise has size 1234.', 'Backups and .git are the big ones.'],
    build(ctx) {
      const { h } = ctx
      const st = { read: false }, g = guardFn(ctx, st), fs = labFs(), hook = scopeHook(ctx, st); fs.home.rookie['wordlist.txt'] = FZ.map(f => f[0]).join('\n') + '\n'
      const t = CodeLab.terminal({ fs, welcome: 'Web recon terminal. Commands: ls, cd, cat, ffuf -w FILE -u URL [-fs SIZE] [-fc CODE]', cmds: {
        ffuf: a => { const wi = a.indexOf('-w'), ui = a.indexOf('-u'); if (wi < 0 || ui < 0) return { err: 'usage: ffuf -w wordlist.txt -u http://10.0.0.5/FUZZ [-fs 1234]' }
          if (a[wi + 1] !== 'wordlist.txt') return { err: 'wordlist not found: ' + a[wi + 1] }; const m = /^https?:\/\/([\d.]+)\/FUZZ$/.exec(a[ui + 1] || ''); if (!m) return { err: 'The URL must look like http://10.0.0.5/FUZZ' }
          const bad = g(m[1]); if (bad) return { err: bad }
          const fs1 = a.indexOf('-fs') >= 0 ? +a[a.indexOf('-fs') + 1] : null, fc = a.indexOf('-fc') >= 0 ? +a[a.indexOf('-fc') + 1] : null; ctx.mark('run')
          let rows = FZ.filter(f => (fs1 == null || f[2] !== fs1) && (fc == null || f[1] !== fc)); if (fs1 === 1234) ctx.mark('filter')
          return rows.map(f => `${f[0].padEnd(12)} [Status: ${f[1]}, Size: ${f[2]}]`).join('\n') + `\n\n${rows.length} results shown.` + (rows.length === FZ.length ? '\nTip: many results have the same size. Filter them with -fs.' : '') } },
        onCommand: (line, out, isErr) => hook(line, isErr) })
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, t.el), quizBox); t.focus()
      ctx.quiz(quizBox, [{ q: 'Which two filtered results are the serious exposures?', correct: 1, options: [{ text: '/login and /robots.txt', why: 'Both are normal. A login page is expected and robots.txt is a public file.' }, { text: '/backup and /.git', why: 'Yes. Backups can hold database dumps and credentials, and an exposed .git folder gives away the source code and its history.' }, { text: '/admin and /images', why: '/admin returned 403 (blocked) and /images is a normal redirect. Worth noting, but not the big exposures.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which paths leak data or source code?') })
      ctx.result('idle', 'Web recon terminal', 'Read the scope first.')
    }
  })

  /* S2. GRAPHQL */
  const GQ = { auth: false, limit: false, schema: false, leaked: false }
  const GQUSERS = { 1: { name: 'alice', email: 'alice@acme.example' }, 2: { name: 'bob', email: 'bob@acme.example', ssn: '***-**-1234' }, 3: { name: 'carol', email: 'carol@acme.example', role: 'admin' } }
  M.push({
    id: 'graphql', title: 'One endpoint, many questions', goal: 'GraphQL security: introspection, missing authorization and expensive queries.', teaches: 'GraphQL basics, introspection, BOLA in resolvers, query depth limits',
    job: 'Order up: a pretend shop API built on GraphQL. See what a flexible API reveals, find the broken authorization, and add the limits that protect it.',
    intro: 'GraphQL is an API style with one endpoint where the client describes exactly what data it wants. That flexibility is great for developers and a gift for sloppy security. Use the sample query buttons, or type your own. This is a simulation, practice real GraphQL only on your own lab or intentionally vulnerable apps.',
    concepts: ['smuggling-graphql-advanced-web', 'idor-bola-access-control', 'apis-sessions-tokens', 'owasp-top10'],
    steps: [
      { id: 'schema', text: 'Run the introspection query and read the schema', how: 'Press the Introspection button, then Run query.' },
      { id: 'bola', text: 'Ask for another user: user(id: 2)', how: 'Press the Other user button and Run. You are logged in as alice (user 1).' },
      { id: 'auth', text: 'Turn on per-resolver authorization and ask again', how: 'Press the authorization toggle, then run the Other user query again.' },
      { id: 'deep', text: 'Send the deeply nested query, then turn on the depth limit', how: 'Run the Deep query (it would take a long time), then turn on the depth limit and run it again.' },
    ],
    tea: [
      { title: 'Introspection is a free map', text: 'The introspection query asked the API to describe itself, and it listed every type: User, Order and an internal AuditLog the app never links to. In development that is handy. In production it hands attackers a map of everything to try. Disable introspection in production unless you really need it, and never rely on "they will not guess the field name".' },
      { title: 'BOLA again, now per field', text: 'user(id: 2) returned bob, including a masked SSN, because the resolver never checked that alice may see bob. It is the same bug as the IDOR mission, but in GraphQL every field and object can have the flaw, so authorization must live in every resolver (or a central policy layer), not just at the front door. Authentication is not authorization.' },
      { title: 'Flexible means expensive', text: 'Clients choose their own query, so a deeply nested query (friends of friends of friends...) can make the server work for a very long time, a cheap denial of service. Batching also lets attackers try many passwords or IDs in one request, dodging simple per-request rate limits. Defend with query depth and complexity limits, timeouts, cost analysis, rate limits by operation, persisted queries and no verbose errors.' },
      { title: 'Your practice path', text: 'PortSwigger Web Security Academy has free GraphQL labs. Learn the manual steps first (introspection, object authorization, batching), then use tools like Burp and InQL. Remember the rule: practice only on apps you own or that are built for it.' },
    ],
    learned: ['Introspection exposes the whole schema, so disable it in production.', 'Every resolver must check authorization.', 'Depth and complexity limits stop expensive queries.'],
    hints: ['The sample buttons fill in the queries.', 'Authorization must live in each resolver.', 'Depth limits block the deep query.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(GQ, { auth: false, limit: false })
      const Q = { me: '{ me { name email } }', schema: '{ __schema { types { name } } }', other: '{ user(id: 2) { name email ssn } }', deep: '{ user(id: 1) { friends { friends { friends { friends { friends { name } } } } } } }' }
      const ta = h('textarea', { 'data-testid': 'gq-in', rows: 3, class: 'gk-ed-code', style: 'min-height:70px' }, Q.me), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'gq-out' }), tag = h('div', { class: 'gk-tag hot' })
      const upd = () => { tag.textContent = `Logged in as alice (user 1)  |  per-resolver authorization: ${GQ.auth ? 'ON' : 'OFF'}  |  depth limit: ${GQ.limit ? 'ON' : 'OFF'}` }
      const run = h('button', { class: 'gk-btn', 'data-testid': 'gq-run', onclick: () => {
        const q = ta.value, depth = Math.max(0, ...[...q].reduce((acc, ch) => { acc.cur += ch === '{' ? 1 : ch === '}' ? -1 : 0; acc.max = Math.max(acc.max, acc.cur); return acc }, { cur: 0, max: 0 }).max ? [[...q].reduce((acc, ch) => { acc.cur += ch === '{' ? 1 : ch === '}' ? -1 : 0; acc.max = Math.max(acc.max, acc.cur); return acc }, { cur: 0, max: 0 }).max] : [0])
        let m
        if (/__schema/.test(q)) { out.textContent = '{ "data": { "__schema": { "types": [ "Query", "User", "Order", "InternalAuditLog" ] } } }\n\nIntrospection is ON: the whole schema is visible, including InternalAuditLog.'; ctx.mark('schema'); return }
        if (depth > 6) { if (GQ.limit) { out.textContent = '{ "errors": [ "query too deep: maximum depth is 5" ] }'; ctx.mark('deep'); ctx.result('success', 'Blocked', 'A depth limit stopped the expensive query before it ran.'); return } out.textContent = '(the server works on this nested query for 31 seconds...)\n\nOne cheap request just burned a lot of server time. A few of these is a denial of service.'; ctx.result('fault', 'Expensive query', 'Turn on the depth limit and try again.'); ctx.mistake('gq-deep', undefined, 'sass'); return }
        if ((m = /user\(\s*id:\s*(\d+)\s*\)/.exec(q))) { const id = +m[1], u = GQUSERS[id]; if (!u) { out.textContent = '{ "data": { "user": null } }'; return }
          if (GQ.auth && id !== 1) { out.textContent = '{ "errors": [ "not authorized to view this user" ] }'; if (id === 2) ctx.mark('auth'); return }
          out.textContent = JSON.stringify({ data: { user: u } }, null, 2); if (id !== 1) { ctx.mark('bola'); ctx.mistake('gq-bola', 'alice just read bob data, including a masked SSN. The resolver never checked who is asking.', 'sass') } return }
        if (/\bme\b/.test(q)) { out.textContent = JSON.stringify({ data: { me: GQUSERS[1] } }, null, 2); return }
        out.textContent = '{ "errors": [ "unknown query. Try the sample buttons." ] }' } }, 'Run query')
      const fill = (k, label) => h('button', { class: 'gk-btn ghost', 'data-testid': 'gq-' + k, onclick: () => { ta.value = Q[k] } }, label)
      const tg = (key, label, id) => { const b = h('button', { class: 'gk-btn ghost', 'data-testid': id, onclick: () => { GQ[key] = !GQ[key]; b.textContent = `${label}: ${GQ[key] ? 'ON' : 'OFF'}`; upd() } }, `${label}: OFF`); return b }
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, fill('me', 'My profile'), fill('schema', 'Introspection'), fill('other', 'Other user'), fill('deep', 'Deep query')), ta, h('div', { class: 'gk-row' }, run, tg('auth', 'Per-resolver authorization', 'gq-auth'), tg('limit', 'Depth limit', 'gq-limit')), out)); upd(); ctx.result('idle', 'A GraphQL endpoint (simulation)', 'Start with the introspection query.')
    }
  })

  /* S3. SMUGGLING */
  M.push({
    id: 'smuggle', title: 'Two servers, two opinions', goal: 'HTTP request smuggling: what happens when a front end and a back end disagree about where a request ends.', teaches: 'Content-Length vs Transfer-Encoding, desync, ambiguous requests, HTTP/2',
    job: 'Order up: a request travels through a front-end proxy and then a back-end server. Pick how each one measures the request and see when a hidden second request sneaks through.',
    intro: 'Many sites put a front end (a CDN, proxy or load balancer) in front of a back end. Both must agree where one request ends and the next begins. HTTP has two ways to say it, Content-Length and Transfer-Encoding: chunked. When the two servers disagree, a request can hide inside another. This is an advanced concept, so it is a simplified simulation, never a recipe.',
    concepts: ['smuggling-graphql-advanced-web', 'http-deep-dive', 'url-journey', 'defense-in-depth'],
    steps: [{ id: 'agree', text: 'Make both servers use the SAME rule and send the request', how: 'Set front and back to the same option, then press Send request.' }, { id: 'desync', text: 'Make them DISAGREE and send it again', how: 'Set front to Content-Length and back to Transfer-Encoding, then send.' }, { id: 'fix', text: 'Turn on strict parsing (reject ambiguous requests) and send again', how: 'Press the strict toggle and send. The server should reject the odd request.' }, { id: 'quiz', text: 'Answer the question', how: 'One question about the long-term fix.' }],
    tea: [
      { title: 'Where the boundary goes', text: 'Our test request carried BOTH headers, which a well-behaved client never does. When front end and back end use the same rule they see one request and everything is fine. When they use different rules, the front end thinks the request ended while the back end thinks there is more: the leftover bytes become the start of a second request, which the back end happily processes on the same connection. That mismatch is a desync.' },
      { title: 'Why it hurts', text: 'The hidden request is processed with the identity and trust of the connection, so it can slip past front-end security rules, poison caches, or get glued onto another user real request. It is subtle and powerful, and a classic advanced web finding (researchers have earned major bug bounties with it).' },
      { title: 'The fixes', text: 'Use HTTP/2 end to end where possible (it frames requests without this ambiguity), make the front and back end use the same parsing rules, reject any request that carries conflicting length headers, normalize requests at the edge, and keep proxy and server software patched. Strict parsing on the front end is what you turned on.' },
      { title: 'How to learn more', text: 'Study it conceptually first, then do the free PortSwigger Web Security Academy request smuggling labs in their sandbox. Never test live sites: desync attacks can disrupt other real users, so they are especially dangerous outside a lab.' },
    ],
    learned: ['Front and back end must agree where a request ends.', 'Disagreement lets a hidden request ride along (request smuggling).', 'HTTP/2 end to end and strict parsing prevent it.'],
    hints: ['Same rule on both sides is safe.', 'Different rules cause a desync.', 'Strict parsing rejects requests with both headers.'],
    build(ctx) {
      const { h } = ctx; const S = { strict: false }
      const mk = id => h('select', { 'data-testid': id, style: 'padding:8px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px' }, h('option', { value: 'cl' }, 'Content-Length'), h('option', { value: 'te' }, 'Transfer-Encoding'))
      const front = mk('sm-front'), back = mk('sm-back'), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'sm-out' })
      const req = 'POST /search HTTP/1.1\nHost: shop.example\nContent-Length: 11\nTransfer-Encoding: chunked\n\n0\n\nGET /admin HTTP/1.1   <- leftover bytes'
      const send = h('button', { class: 'gk-btn', 'data-testid': 'sm-send', onclick: () => {
        if (S.strict) { out.textContent = 'FRONT END: 400 Bad Request. The request has both Content-Length and Transfer-Encoding, which is ambiguous, so it is rejected before reaching the back end.'; ctx.mark('fix'); ctx.result('success', 'Rejected', 'Strict parsing blocks ambiguous requests.'); return }
        if (front.value === back.value) { out.textContent = `FRONT END (uses ${front.value === 'cl' ? 'Content-Length' : 'Transfer-Encoding'}): 1 request.\nBACK END (same rule): 1 request.\nBoth agree. Nothing is hidden.`; ctx.mark('agree'); ctx.result('success', 'Both agree', 'One request in, one request processed.'); return }
        out.textContent = `FRONT END (uses ${front.value === 'cl' ? 'Content-Length' : 'Transfer-Encoding'}): sees 1 request and forwards it.\nBACK END (uses ${back.value === 'cl' ? 'Content-Length' : 'Transfer-Encoding'}): sees the first request END early, and treats the leftover bytes as a SECOND request:\n  GET /admin HTTP/1.1\nThat second request never passed the front-end security rules. DESYNC (simulated).`; ctx.mark('desync'); ctx.result('fault', 'Desync', 'The servers disagreed, so a hidden request slipped through.'); ctx.mistake('smuggle', undefined, 'sass') } }, 'Send request')
      const strict = h('button', { class: 'gk-btn ghost', 'data-testid': 'sm-strict', onclick: () => { S.strict = !S.strict; strict.textContent = `Strict parsing: ${S.strict ? 'ON' : 'OFF'}` } }, 'Strict parsing: OFF')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag' }, 'The (simplified) request, with both headers'), h('pre', { class: 'gk-ed-out' }, req), h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag' }, 'Front end uses'), front, h('span', { class: 'gk-tag' }, 'Back end uses'), back, send, strict), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'Which is the best long-term defense against request smuggling?', correct: 1, options: [{ text: 'Blocking the word admin', why: 'The hidden request could target anything. This is whack-a-mole.' }, { text: 'Using HTTP/2 end to end and rejecting ambiguous requests', why: 'Yes. Remove the ambiguity instead of chasing individual payloads.' }, { text: 'Hiding the server version', why: 'The flaw is in how requests are measured, not in the version string.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Which fix removes the disagreement?') })
      ctx.result('idle', 'Front end and back end', 'Pick the same rule on both, then send.')
    }
  })

  /* S4. CLOUD */
  M.push({
    id: 'cloud', title: 'Audit the cloud account', goal: 'Cloud misconfigurations: public storage, over-permissive IAM, open firewalls and missing MFA.', teaches: 'Shared responsibility, public buckets, least-privilege IAM, security groups, MFA',
    job: 'Order up: a tiny pretend cloud account with four classic mistakes. Find them, fix them with one click each, and avoid breaking what is meant to be public.',
    intro: 'Most cloud breaches are not clever hacks, they are misconfigurations: a storage bucket left public, a role that can do everything, a firewall open to the whole internet. The cloud provider secures the platform, you secure how you configure it (the shared responsibility model). Here is a simulated account. Fix what is wrong, leave what is right.',
    concepts: ['cloud-security-shared', 'cloud-security-architecture', 'least-privilege-zero-trust', 'cicd-secrets-iac'],
    steps: [{ id: 'bucket', text: 'Make the customer exports bucket private', how: 'In Storage, press Make private next to acme-customer-exports.' }, { id: 'iam', text: 'Replace the role that can do everything with least privilege', how: 'In IAM, press Apply least privilege on app-server-role.' }, { id: 'sg', text: 'Stop SSH and the database being open to the whole internet', how: 'In Network, restrict ports 22 and 3306 to the company range. Leave 443 open.' }, { id: 'mfa', text: 'Turn on MFA for the root account', how: 'Press Enable MFA for root.' }, { id: 'quiz', text: 'Answer the question', how: 'Who is responsible for the configuration?' }],
    tea: [
      { title: 'The mistakes that cause breaches', text: 'A public customer-exports bucket means anyone with the name can download customer data. A role with the action * can do anything in the account, so one stolen credential is a total loss. A security group allowing SSH and a database port from 0.0.0.0/0 invites the whole internet to knock. A root account without MFA is one phished password from disaster. None of these needs an exploit, just a misconfiguration that nobody reviewed.' },
      { title: 'The trap', text: 'The public website bucket SHOULD be public: it serves the site. Making it private would have broken the site. Good auditing means knowing the intent of each resource, not blindly locking everything. Same for 443: the web port is open to the world on purpose.' },
      { title: 'Shared responsibility', text: 'The provider secures the data centers, hardware and the platform. YOU secure identities, data, network rules and configuration. That is why cloud security is mostly identity and configuration management: least-privilege IAM, MFA everywhere, private storage by default, restricted network rules, logging on (CloudTrail and similar), and encryption.' },
      { title: 'Catch it automatically', text: 'Do not rely on eyes. Cloud security posture management (CSPM) tools, infrastructure-as-code scanners (Checkov, tfsec), and guardrail policies flag public buckets and open ports before or right after they appear. Treat configuration as code that gets reviewed and scanned, and rehearse for the day a key leaks by rotating credentials quickly.' },
    ],
    learned: ['Cloud breaches are mostly misconfigurations.', 'Least privilege and MFA are the core controls.', 'You are responsible for configuration, the provider for the platform.'],
    hints: ['The website bucket is meant to be public.', 'Port 443 stays open, 22 and 3306 do not.', 'Root needs MFA.'],
    build(ctx) {
      const { h } = ctx; const S = { exports: 'public', site: 'public', iam: 'wild', ssh: 'world', db: 'world', mfa: false }
      const box = h('div'); const chk = () => { if (S.exports === 'private') ctx.mark('bucket'); if (S.iam === 'least') ctx.mark('iam'); if (S.ssh === 'internal' && S.db === 'internal' && S.web !== 'internal') ctx.mark('sg'); if (S.mfa) ctx.mark('mfa') }
      S.web = 'world'
      const row = (label, state, btn) => h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag ' + (state.bad ? 'hot' : '') }, label), state.bad ? h('span', { class: 'gk-tag', style: 'color:#ff6b8f' }, 'RISK') : h('span', { class: 'gk-tag', style: 'color:#2ee6a6' }, 'ok'), btn)
      const draw = () => { box.replaceChildren(
        h('div', { class: 'gk-lab', style: 'margin-bottom:8px' }, h('div', { class: 'gk-tag hot' }, 'Storage'),
          row('acme-public-site: public read (website files)', { bad: false }, h('button', { class: 'gk-btn ghost', 'data-testid': 'cl-site', onclick: () => { S.site = 'private'; ctx.mistake('site', 'Oops: that bucket serves the public website. Making it private takes the site down. Audit with intent, not reflex.', 'sass'); ctx.result('fault', 'Site down', 'That bucket is meant to be public. Undo and leave it.'); S.site = 'public' } }, 'Make private')),
          row(`acme-customer-exports: ${S.exports} read (customer data)`, { bad: S.exports === 'public' }, h('button', { class: 'gk-btn ghost', 'data-testid': 'cl-exports', onclick: () => { S.exports = 'private'; chk(); draw() } }, 'Make private'))),
        h('div', { class: 'gk-lab', style: 'margin-bottom:8px' }, h('div', { class: 'gk-tag hot' }, 'IAM'), row(`app-server-role: ${S.iam === 'wild' ? 'Action "*" on Resource "*" (can do anything)' : 'only s3:GetObject on one bucket'}`, { bad: S.iam === 'wild' }, h('button', { class: 'gk-btn ghost', 'data-testid': 'cl-iam', onclick: () => { S.iam = 'least'; chk(); draw() } }, 'Apply least privilege'))),
        h('div', { class: 'gk-lab', style: 'margin-bottom:8px' }, h('div', { class: 'gk-tag hot' }, 'Network (security group)'),
          row(`Port 22 (SSH): from ${S.ssh === 'world' ? '0.0.0.0/0 (whole internet)' : '10.0.0.0/24 (company)'}`, { bad: S.ssh === 'world' }, h('button', { class: 'gk-btn ghost', 'data-testid': 'cl-ssh', onclick: () => { S.ssh = 'internal'; chk(); draw() } }, 'Restrict')),
          row(`Port 3306 (database): from ${S.db === 'world' ? '0.0.0.0/0 (whole internet)' : '10.0.0.0/24 (company)'}`, { bad: S.db === 'world' }, h('button', { class: 'gk-btn ghost', 'data-testid': 'cl-db', onclick: () => { S.db = 'internal'; chk(); draw() } }, 'Restrict')),
          row(`Port 443 (HTTPS website): from ${S.web === 'world' ? '0.0.0.0/0 (public on purpose)' : '10.0.0.0/24 (site now unreachable!)'}`, { bad: false }, h('button', { class: 'gk-btn ghost', 'data-testid': 'cl-web', onclick: () => { S.web = 'internal'; ctx.mistake('web', 'That closes the website to customers. Port 443 is public on purpose.', 'sass'); ctx.result('fault', 'Site unreachable', 'Undo: HTTPS is meant to be open.'); S.web = 'world'; draw() } }, 'Restrict'))),
        h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'Root account'), row(`MFA: ${S.mfa ? 'enabled' : 'DISABLED'}`, { bad: !S.mfa }, h('button', { class: 'gk-btn ghost', 'data-testid': 'cl-mfa', onclick: () => { S.mfa = true; chk(); draw() } }, 'Enable MFA for root')))); ctx.refresh() }
      const quizBox = h('div'); ctx.el.append(box, quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'A public bucket leaks customer data. Whose responsibility is that under the shared responsibility model?', correct: 0, options: [{ text: 'The customer: configuration of the account is yours', why: 'Yes. The provider secures the platform, you secure identities, data and configuration.' }, { text: 'The cloud provider, they run the servers', why: 'They secure the infrastructure. Your settings are your job.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Who chose the bucket setting?') })
      ctx.result('idle', 'A pretend cloud account', 'Fix the four risks, leave the intentional public parts.')
    }
  })

  /* S5. WINDOWS EVENTS */
  const WE = [
    ['03:10:01', 4624, 'alice', '192.0.2.10', 'Logon success (type 2, interactive)', 'Normal morning logon.'],
    ['03:12:40', 4625, 'administrator', '203.0.113.9', 'Failed logon (bad password)', 'Failed logon for the built-in administrator from an outside address.'],
    ['03:12:41', 4625, 'administrator', '203.0.113.9', 'Failed logon (bad password)', 'Again, one second later.'],
    ['03:12:42', 4625, 'administrator', '203.0.113.9', 'Failed logon (bad password)', 'Three failures in three seconds: guessing.'],
    ['03:12:43', 4625, 'administrator', '203.0.113.9', 'Failed logon (bad password)', 'Same source again.'],
    ['03:12:44', 4625, 'administrator', '203.0.113.9', 'Failed logon (bad password)', 'Five failures from one IP in seconds: brute force.'],
    ['03:12:46', 4624, 'administrator', '203.0.113.9', 'Logon success (type 10, remote desktop)', 'DANGER: after the failures, the SAME IP logs in successfully over remote desktop. The password was guessed.'],
    ['03:14:05', 4688, 'administrator', '-', 'Process created: cmd.exe', 'A command prompt launched right after the remote logon.'],
    ['03:15:30', 4720, 'administrator', '-', 'A user account was created: svc_backup2', 'DANGER: a new account appears minutes after the break-in. Classic persistence.'],
    ['03:15:41', 4732, 'administrator', '-', 'Member added to Administrators: svc_backup2', 'DANGER: the new account is made an administrator.'],
    ['03:17:02', 4672, 'svc_backup2', '-', 'Special privileges assigned to new logon', 'The new account now logs in with admin rights.'],
    ['03:20:15', 1102, 'svc_backup2', '-', 'The audit log was cleared', 'DANGER: someone cleared the security log to cover their tracks. Real systems forward logs elsewhere so this cannot erase the evidence.'],
    ['04:01:00', 4624, 'bob', '192.0.2.33', 'Logon success (type 2)', 'Normal logon.']
  ]
  M.push({
    id: 'wevents', title: 'Read the Windows security log', goal: 'Windows event IDs: spot a brute force, a new admin account and a cleared log.', teaches: 'Windows Security log, event IDs 4624 4625 4688 4720 4732 4672 1102, attack timeline',
    job: 'Order up: a slice of a Windows security log tells a story of a break-in. Filter by event ID, click the dangerous rows, and rebuild the timeline.',
    intro: 'Windows records security events with numbers. A few IDs tell most stories: 4625 failed logon, 4624 successful logon, 4688 a process started, 4720 a user was created, 4732 someone was added to a group, 1102 the log was cleared. Defenders who know them can read an attack like a diary. Type an event ID in the filter box to focus on it.',
    concepts: ['windows-active-directory', 'monitoring-siem', 'incident-response', 'indicators-of-compromise'],
    steps: [{ id: 'fail', text: 'Filter 4625 and spot the brute force', how: 'Type  4625  and press Apply. Many failures from one IP in seconds.' }, { id: 'success', text: 'Click the successful logon from the attacker IP', how: 'Clear the filter, then click the 4624 row from 203.0.113.9 (remote desktop).' }, { id: 'admin', text: 'Click the event that makes a new account an administrator', how: 'Find event 4732.' }, { id: 'clear', text: 'Click the event that clears the log', how: 'Find event 1102.' }, { id: 'quiz', text: 'Answer the question', how: 'What is the first response step?' }],
    tea: [
      { title: 'A story in event IDs', text: 'Five 4625 failures from 203.0.113.9 in five seconds is a brute force. Then a 4624 type 10 success from the same IP means the password was guessed and the attacker logged in over remote desktop. A cmd.exe (4688) launches. Minutes later 4720 creates svc_backup2, 4732 adds it to Administrators, and 4672 shows it logging in with special privileges. Finally 1102 clears the log. That is a full intrusion: access, persistence, privilege and cover-up.' },
      { title: 'The signals to alert on', text: 'Many 4625 from one source followed by a 4624 success, remote logons (type 10) from the internet, new accounts and group changes (4720, 4732) outside change windows, and above all log clearing (1102 or 104). Each of these deserves a SIEM alert. Good names are a tell too: svc_backup2 looks routine on purpose.' },
      { title: 'Why logs must leave the box', text: 'The attacker cleared the local log, but a copy forwarded to a central SIEM or log server would still hold the story. Forward logs off the machine, protect them, and alert on the clearing itself. Also: do not expose RDP to the internet, use MFA, lockout policies and strong passwords, so the first step fails.' },
      { title: 'What you do next', text: 'Contain first: isolate the host and block the source IP. Then preserve evidence (copy logs, take a memory capture), reset the compromised credentials, remove the rogue account, and hunt for other hosts the attacker touched (that is where IOCs help). Then fix the root cause, which was a guessable password exposed to the internet, and write the report.' },
    ],
    learned: ['4625 is failed logon, 4624 success, 4720 new user, 4732 group add, 1102 log cleared.', 'Failures then a success from one IP means a guessed password.', 'Forward logs off the machine and alert on log clearing.'],
    hints: ['Filter by event ID.', 'The attacker IP is 203.0.113.9.', 'DANGER rows are labeled after you click them.'],
    build(ctx) {
      const { h } = ctx
      const filt = h('input', { 'data-testid': 'we-filter', placeholder: 'event ID, e.g. 4625', style: 'width:180px' }), tbl = h('div', { 'data-testid': 'we-table', style: 'max-height:280px;overflow:auto;font:12px var(--mono)' }), detail = h('div', { class: 'gk-ed-msg', 'data-testid': 'we-detail' })
      let cur = WE
      const draw = () => tbl.replaceChildren(...cur.map((e, i) => h('div', { 'data-testid': 'we-' + i, style: 'display:grid;grid-template-columns:70px 50px 130px 100px 1fr;gap:8px;padding:4px 6px;border-bottom:1px solid var(--border);cursor:pointer', onclick: () => {
        detail.className = 'gk-ed-msg ' + (/DANGER/.test(e[5]) ? 'bad' : 'good'); detail.textContent = `Event ${e[1]} at ${e[0]}: ${e[5]}`
        if (e[1] === 4624 && e[3] === '203.0.113.9') ctx.mark('success'); if (e[1] === 4732) ctx.mark('admin'); if (e[1] === 1102) ctx.mark('clear') } }, h('span', {}, e[0]), h('span', {}, e[1]), h('span', {}, e[2]), h('span', {}, e[3]), h('span', {}, e[4]))))
      const apply = h('button', { class: 'gk-btn', 'data-testid': 'we-apply', onclick: () => { const v = filt.value.trim(); cur = v ? WE.filter(e => String(e[1]) === v) : WE; draw(); if (v === '4625') { ctx.mark('fail'); ctx.result('idle', `${cur.length} failed logons`, 'Five failures from 203.0.113.9 in five seconds. That is a brute force.') } else ctx.result('idle', `${cur.length} events shown`, 'Click a row to read it.') } }, 'Apply')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-row' }, filt, apply, h('button', { class: 'gk-link', onclick: () => { filt.value = ''; cur = WE; draw() } }, 'Clear')), tbl, detail), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'You have confirmed the break-in. What is the best FIRST response step?', correct: 1, options: [{ text: 'Delete the new account and carry on', why: 'You lose evidence and miss the other places the attacker may be. Contain and preserve first.' }, { text: 'Isolate the affected host and block the source IP, while preserving the logs and evidence', why: 'Yes. Contain, preserve, then investigate, remediate and report.' }, { text: 'Reinstall the server immediately', why: 'Wiping destroys evidence. Collect it before rebuilding.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Contain first, but do not destroy the evidence.') })
      ctx.result('idle', '13 Windows events', 'Filter 4625 first.')
    }
  })

  /* ============ PART 5 (a) ============ */
  /* P1. BASH SCRIPTING */
  const bashRun = (src, files) => {
    const vars = {}, out = []
    const ex = s => s.replace(/\$\{?(\w+)\}?/g, (_, k) => (k in vars ? vars[k] : ''))
    const words = s => { const r = []; s.replace(/"([^"]*)"|'([^']*)'|(\S+)/g, (_, a, b, c) => { r.push(a !== undefined ? ex(a) : b !== undefined ? b : ex(c)); return '' }); return r }
    const listOf = s => {
      let m; s = s.trim()
      if ((m = /^\$\(cat\s+(\S+)\)$/.exec(s))) return (files[m[1]] || '').split('\n').map(x => x.trim()).filter(Boolean)
      if ((m = /^\{(\d+)\.\.(\d+)\}$/.exec(s))) { const r = []; for (let i = +m[1]; i <= +m[2]; i++) r.push(String(i)); return r }
      return words(s)
    }
    const cond = c => { const m = /^\[\s*(.+?)\s*\]$/.exec(c.trim()); if (!m) return false; const t = words(m[1]); if (t.length !== 3) return false; const [a, op, b] = t; return op === '=' || op === '==' ? a === b : op === '!=' ? a !== b : op === '-eq' ? +a === +b : op === '-gt' ? +a > +b : op === '-lt' ? +a < +b : false }
    const blockEnd = (ls, i, open, close) => { let d = 0; for (let j = i; j < ls.length; j++) { if (open.test(ls[j])) d++; if (close.test(ls[j])) { d--; if (!d) return j } } return -1 }
    let guard = 0
    const run = ls => {
      for (let i = 0; i < ls.length; i++) {
        if (++guard > 3000) { out.push('bash: script ran too long'); return }
        const l = ls[i]; let m
        if ((m = /^for\s+(\w+)\s+in\s+(.+?)\s*;?\s*(?:do)?$/.exec(l))) {
          const end = blockEnd(ls, i, /^for\s/, /^done$/); if (end < 0) { out.push('bash: syntax error: this for loop never reaches done'); return }
          let body = ls.slice(i + 1, end); if (body[0] === 'do') body = body.slice(1)
          for (const v of listOf(m[2])) { vars[m[1]] = v; run(body) }
          i = end; continue
        }
        if ((m = /^if\s+(\[.+\])\s*;?\s*(?:then)?$/.exec(l))) {
          const end = blockEnd(ls, i, /^if\s/, /^fi$/); if (end < 0) { out.push('bash: syntax error: this if never reaches fi'); return }
          let body = ls.slice(i + 1, end); if (body[0] === 'then') body = body.slice(1)
          let d = 0, el = -1; body.forEach((x, k) => { if (/^if\s/.test(x)) d++; if (/^fi$/.test(x)) d--; if (x === 'else' && !d) el = k })
          const yes = el < 0 ? body : body.slice(0, el), no = el < 0 ? [] : body.slice(el + 1)
          run(cond(m[1]) ? yes : no); i = end; continue
        }
        if ((m = /^(\w+)=(.*)$/.exec(l))) { vars[m[1]] = words(m[2])[0] || ''; continue }
        if ((m = /^echo\s*(.*)$/.exec(l))) { out.push(words(m[1]).join(' ')); continue }
        if (l === 'do' || l === 'then' || l === 'else' || l === 'done' || l === 'fi') continue
        out.push('bash: ' + l.split(/\s/)[0] + ': command not found (this mini shell knows echo, variables, for and if)')
      }
    }
    run(src.split('\n').map(l => l.replace(/\s#.*$/, '').replace(/^#.*$/, '').trim()).filter(Boolean))
    return { out: out.join('\n') + (out.length ? '\n' : ''), err: null }
  }
  M.push({
    id: 'bash', title: 'Your first shell script', goal: 'Variables, loops and if in a Bash script that checks a list of hosts.', teaches: 'Bash variables, for loops, if, reading a file, automation',
    job: 'Order up: write three tiny Bash scripts. The last one reads a host list and skips the one that is out of scope.',
    intro: `Okay so you can type one command at a time. A script is just those commands saved in a file so the computer runs them for you, a hundred times, without getting bored. This editor runs a small, safe Bash. Write the script, press Run, and your output must match the task.`,
    concepts: ['bash-powershell-automation', 'command-line-essentials', 'labs-learning-path'],
    steps: [{ id: 't1', text: 'Task 1: a variable and echo', how: 'target=10.0.0.5  then  echo "Scanning $target"' }, { id: 't2', text: 'Task 2: a for loop over three hosts', how: 'for h in 10.0.0.5 10.0.0.6 10.0.0.7 then do, echo, done.' }, { id: 't3', text: 'Task 3: read hosts.txt and skip the out-of-scope one', how: 'for h in $(cat hosts.txt), then if [ "$h" = "10.0.0.99" ] ... fi' }],
    tea: [
      { title: 'A script is a saved conversation', text: `Everything you typed in the terminal before can go in a file, one command per line. Run the file and the computer does all of it. That is automation, and it is the difference between checking one server by hand and checking five hundred before lunch.` },
      { title: 'Variables, loops and if', text: `target=10.0.0.5 stores a value (no spaces around the equals sign, Bash is picky). $target pastes it back. for h in a b c; do ... done repeats the block once per item. if [ "$h" = "x" ]; then ... else ... fi makes a decision. The square brackets are really a command, so keep the spaces inside them.` },
      { title: 'Scope lives in your script too', text: `Task 3 is the whole ethics lesson in six lines. The host list had 10.0.0.99 in it, which is OUT of scope. A script that blindly loops over a list happily attacks whatever you feed it. Good testers build the guardrail into the script: skip anything not on the approved list.` },
      { title: 'What is next', text: `Real Bash has pipes, functions and tools like grep and awk, and PowerShell is the Windows cousin. You will chain these with Python later. For now you can read a script and know exactly what loop and decision it makes.` },
    ],
    learned: ['A script is saved commands, so the computer repeats the work.', 'Variables, for loops and if cover most small scripts.', 'Build scope checks into your automation.'],
    hints: ['No spaces around = in a variable.', 'A for loop ends with done, an if ends with fi.', 'Use $(cat hosts.txt) to loop over file lines.'],
    build(ctx) {
      const { h } = ctx; const files = { 'hosts.txt': '10.0.0.5\n10.0.0.99\n10.0.0.6\n' }
      const eq = (out, want) => (out.trim() === want ? true : 'Your output was:\n' + (out.trim() || '(nothing, did you forget echo?)'))
      const ed = CodeLab.editor({ runner: src => bashRun(src, files), tasks: [
        { id: 't1', title: 'Variable', desc: 'Set a variable called target to 10.0.0.5 and make the script print:  Scanning 10.0.0.5  (use the variable, do not type the IP in the echo).', starter: '# bash\n', expect: 'Scanning 10.0.0.5', hint: 'target=10.0.0.5   then   echo "Scanning $target"', check: (out, code) => (!/target=\s*10\.0\.0\.5/.test(code) ? 'Create the variable first: target=10.0.0.5 (no spaces around the equals sign).' : !/\$target|\$\{target\}/.test(code) ? 'Use the variable inside echo with a dollar sign: $target' : eq(out, 'Scanning 10.0.0.5')) },
        { id: 't2', title: 'Loop', desc: 'Loop over 10.0.0.5, 10.0.0.6 and 10.0.0.7 and print one line each:  Checking 10.0.0.5  and so on.', starter: '# bash\n', expect: 'Checking 10.0.0.5\nChecking 10.0.0.6\nChecking 10.0.0.7', hint: 'for h in 10.0.0.5 10.0.0.6 10.0.0.7\ndo\n  echo "Checking $h"\ndone', check: (out, code) => (!/\bfor\b/.test(code) ? 'Use a for loop, not three echo lines.' : eq(out, 'Checking 10.0.0.5\nChecking 10.0.0.6\nChecking 10.0.0.7')) },
        { id: 't3', title: 'Scope guard', desc: 'Loop over every line of hosts.txt. For 10.0.0.99 print  skip 10.0.0.99  (out of scope). For any other host print  scan <host>.', starter: '# hosts.txt has three IPs\n', expect: 'scan 10.0.0.5\nskip 10.0.0.99\nscan 10.0.0.6', hint: 'for h in $(cat hosts.txt)\ndo\n  if [ "$h" = "10.0.0.99" ]\n  then\n    echo "skip $h"\n  else\n    echo "scan $h"\n  fi\ndone', check: (out, code) => (!/\bif\b/.test(code) || !/cat hosts\.txt/.test(code) ? 'Read the file with $(cat hosts.txt) and decide with an if.' : eq(out, 'scan 10.0.0.5\nskip 10.0.0.99\nscan 10.0.0.6')) },
      ], onPass: t => { ctx.mark(t.id); ctx.result('success', 'Task complete', 'Your script behaved.'); if (ed.done.size === 3) ctx.cheer() }, onFail: (t, why) => ctx.mistake('code-' + t.id, 'Not yet. Read the expected output and compare it with yours.') })
      ctx.el.append(h('div', { class: 'gk-lab' }, ed.el)); ctx.result('idle', 'Bash lab', 'Pick a task tab, write the script, press Run.')
    }
  })

  /* P2. REGEX */
  const RXLOG = ['Oct 12 03:10:01 sshd: FAILED login user=admin from 203.0.113.9', 'Oct 12 03:10:03 sshd: FAILED login user=root from 203.0.113.9', 'Oct 12 03:11:20 sshd: Accepted user=alice from 192.0.2.10', 'Oct 12 03:15:44 mail: contact support@acme-lab.example or ceo@acme-lab.example', 'Oct 12 03:16:02 sshd: FAILED login user=guest from 198.51.100.4']
  M.push({
    id: 'regex', title: 'Regex, the search superpower', goal: 'Write patterns that pull IPs, usernames and emails out of messy logs.', teaches: 'Regular expressions: \\d, +, character classes, groups, anchors',
    job: 'Order up: write three regex patterns against a real-looking log. The page highlights what your pattern catches, and it must catch exactly the right things.',
    intro: `A regular expression, or regex, is a tiny pattern language for finding text. Instead of searching for one exact word, you describe a shape: "digits, a dot, digits, a dot...". Security people use it daily to pull IPs and users out of giant logs. Type a pattern, press Test, and watch the highlights.`,
    concepts: ['regex-data-extraction', 'python-for-security', 'monitoring-siem'],
    steps: [{ id: 't1', text: 'Task 1: catch every IP address', how: 'An IP is digits, dot, digits, dot, digits, dot, digits. \\d+ means one or more digits, \\. is a real dot.' }, { id: 't2', text: 'Task 2: catch the user=NAME pieces', how: 'The word user= followed by letters: user=\\w+' }, { id: 't3', text: 'Task 3: catch the email addresses', how: 'letters, an @, letters, a dot, letters. Try [\\w.]+@[\\w.-]+' }, { id: 'quiz', text: 'Answer the question', how: 'What does \\d+ mean?' }],
    tea: [
      { title: 'A pattern, not a word', text: `\\d means "any one digit", and the plus after it means "one or more of those". So \\d+\\.\\d+\\.\\d+\\.\\d+ reads as: some digits, a dot, some digits, a dot, some digits, a dot, some digits. The backslash before the dot matters, because a bare dot means "any character" in regex. That is the number one beginner trap.` },
      { title: 'The toolbox', text: `\\w is a letter, digit or underscore. [abc] is any one of a, b or c. + means one or more, * means zero or more, ? means optional. ^ anchors the start of a line and $ the end. Parentheses make a group so you can pull out just part of a match, like the name after user=.` },
      { title: 'Why defenders love it', text: `A SIEM search, a grep, a Python script and a Wireshark filter all take regex. Finding every failed login IP in a million lines is one pattern. It is also how attackers hunt for secrets in leaked code, so the same skill helps you find your own leaks first.` },
      { title: 'Greedy surprises', text: `Regex grabs as much as it can by default. That is why careless patterns swallow too much text. Test your patterns on real samples like you just did, and be suspicious of any pattern you have not tried on a nasty example.` },
    ],
    learned: ['\\d, \\w and + describe shapes of text.', 'A dot must be escaped as \\. to mean a real dot.', 'Test patterns on real samples before trusting them.'],
    hints: ['IP: \\d+\\.\\d+\\.\\d+\\.\\d+', 'Username: user=\\w+', 'Email: [\\w.]+@[\\w.-]+'],
    build(ctx) {
      const { h } = ctx
      const T = [
        { id: 't1', title: 'IP addresses', want: ['203.0.113.9', '203.0.113.9', '192.0.2.10', '198.51.100.4'] },
        { id: 't2', title: 'user=NAME', want: ['user=admin', 'user=root', 'user=alice', 'user=guest'] },
        { id: 't3', title: 'Emails', want: ['support@acme-lab.example', 'ceo@acme-lab.example'] }]
      let cur = 0
      const inp = h('input', { 'data-testid': 'rx-in', placeholder: 'type a pattern, e.g. \\d+', style: 'width:100%;padding:9px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px;font-family:var(--mono)' })
      const view = h('pre', { class: 'gk-ed-out', 'data-testid': 'rx-view', style: 'white-space:pre-wrap' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'rx-msg' }), tabs = h('div', { class: 'gk-ed-tabs' }), got = h('div', { class: 'gk-tag', 'data-testid': 'rx-got' })
      const done = new Set()
      const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]))
      const drawTabs = () => tabs.replaceChildren(...T.map((t, i) => h('button', { class: 'gk-ed-tab ' + (i === cur ? 'on ' : '') + (done.has(t.id) ? 'ok' : ''), 'data-testid': 'rx-task-' + t.id, onclick: () => { cur = i; inp.value = ''; msg.textContent = ''; msg.className = 'gk-ed-msg'; got.textContent = ''; draw() } }, (done.has(t.id) ? '✓ ' : '') + (i + 1) + '. ' + t.title)))
      const matches = () => { let rx; try { rx = new RegExp(inp.value, 'g') } catch (e) { return null } if (!inp.value) return []; return [...RXLOG.join('\n').matchAll(rx)].filter(m => m[0].length).map(m => m[0]) }
      const draw = () => { drawTabs(); const full = RXLOG.join('\n'); let html = esc(full); const ms = matches(); if (ms && ms.length) { let rx = new RegExp(inp.value, 'g'); html = ''; let last = 0; for (const m of full.matchAll(rx)) { if (!m[0].length) continue; html += esc(full.slice(last, m.index)) + '<mark style="background:#ff2d78;color:#fff;border-radius:3px">' + esc(m[0]) + '</mark>'; last = m.index + m[0].length } html += esc(full.slice(last)) } view.innerHTML = html }
      inp.addEventListener('input', draw)
      const test = h('button', { class: 'gk-btn', 'data-testid': 'rx-test', onclick: () => {
        const ms = matches(); if (ms === null) { msg.className = 'gk-ed-msg bad'; msg.textContent = 'That is not a valid pattern. Check brackets and backslashes.'; ctx.mistake('rx-bad', 'The pattern is broken. Check your brackets and slashes.'); return }
        const t = T[cur]; got.textContent = `Your pattern caught ${ms.length} thing(s). The task wants ${t.want.length}.`
        if (JSON.stringify(ms) === JSON.stringify(t.want)) { done.add(t.id); drawTabs(); msg.className = 'gk-ed-msg good'; msg.textContent = 'Exactly the right matches.'; ctx.mark(t.id); ctx.result('success', 'Pattern works', 'Caught exactly what the task asked for.') }
        else { msg.className = 'gk-ed-msg bad'; msg.textContent = ms.length > t.want.length ? 'Too greedy: you caught extra stuff. Make the pattern more specific.' : 'Too picky: some matches are missing. Loosen the pattern a little.'; ctx.mistake('rx-' + t.id, 'Look at the highlights: what did you miss or over-catch?') } } }, 'Test pattern')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, tabs, h('p', {}, 'Find matches in the log below, then press Test.'), inp, h('div', { class: 'gk-row' }, test, got), view, msg), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'In a regex, what does \\d+ match?', correct: 1, options: [{ text: 'Exactly one letter', why: 'Letters are \\w or [a-z]. \\d is for digits.' }, { text: 'One or more digits in a row', why: 'Yes. \\d is a digit and the + means one or more.' }, { text: 'A dot and a number', why: 'A real dot would be \\. and the + only repeats the digit before it.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Break it into two pieces: \\d and +.') })
      ctx.result('idle', 'Regex lab', 'Pick Task 1 and type a pattern.')
    }
  })

  /* P3. SQL */
  const SQLDB = {
    users: [{ id: 1, name: 'alice', role: 'user', failed: 0 }, { id: 2, name: 'bob', role: 'user', failed: 1 }, { id: 3, name: 'carol', role: 'admin', failed: 0 }, { id: 4, name: 'dave', role: 'user', failed: 9 }, { id: 5, name: 'erin', role: 'admin', failed: 2 }],
    logins: [{ user: 'alice', ip: '192.0.2.10', ok: 1 }, { user: 'admin', ip: '203.0.113.9', ok: 0 }, { user: 'root', ip: '203.0.113.9', ok: 0 }, { user: 'dave', ip: '203.0.113.9', ok: 0 }, { user: 'dave', ip: '203.0.113.9', ok: 0 }, { user: 'bob', ip: '198.51.100.4', ok: 0 }, { user: 'carol', ip: '192.0.2.77', ok: 1 }, { user: 'guest', ip: '203.0.113.9', ok: 0 }] }
  const sqlRun = q => {
    const m = /^\s*select\s+(.+?)\s+from\s+(\w+)(?:\s+where\s+(.+?))?(?:\s+order\s+by\s+(\w+)(?:\s+(asc|desc))?)?(?:\s+limit\s+(\d+))?\s*;?\s*$/i.exec(q)
    if (!m) return { err: 'I only understand queries shaped like: SELECT columns FROM table WHERE condition. Check the spelling of SELECT and FROM.' }
    const tbl = SQLDB[m[2].toLowerCase()]; if (!tbl) return { err: `No table called ${m[2]}. The tables are users and logins.` }
    let rows = tbl.slice()
    const cond = c => { const mm = /^\s*(\w+)\s*(=|!=|<>|>=|<=|>|<|like)\s*('[^']*'|\d+)\s*$/i.exec(c); if (!mm) throw new Error(`I could not read the condition "${c.trim()}". Text goes in single quotes, like role = 'admin'.`); const col = mm[1].toLowerCase(); if (!(col in tbl[0])) throw new Error(`There is no column ${mm[1]} in ${m[2]}. Columns: ${Object.keys(tbl[0]).join(', ')}.`); let v = mm[3]; v = v[0] === "'" ? v.slice(1, -1) : +v; const op = mm[2].toLowerCase()
      return r => { const x = r[col]; return op === '=' ? x == v : op === '!=' || op === '<>' ? x != v : op === '>' ? x > v : op === '<' ? x < v : op === '>=' ? x >= v : op === '<=' ? x <= v : new RegExp('^' + String(v).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*') + '$', 'i').test(String(x)) } }
    try { if (m[3]) { const ors = m[3].split(/\s+or\s+/i).map(g => g.split(/\s+and\s+/i).map(cond)); rows = rows.filter(r => ors.some(g => g.every(f => f(r)))) } } catch (e) { return { err: e.message } }
    if (m[4]) { const c = m[4].toLowerCase(); if (!(c in tbl[0])) return { err: `There is no column ${m[4]} to sort by.` }; rows.sort((a, b) => (a[c] > b[c] ? 1 : a[c] < b[c] ? -1 : 0)); if ((m[5] || '').toLowerCase() === 'desc') rows.reverse() }
    if (m[6]) rows = rows.slice(0, +m[6])
    const sel = m[1].trim()
    if (/^count\(\*\)$/i.test(sel)) return { cols: ['count'], rows: [{ count: rows.length }] }
    const cols = sel === '*' ? Object.keys(tbl[0]) : sel.split(',').map(s => s.trim().toLowerCase())
    for (const c of cols) if (!(c in tbl[0])) return { err: `There is no column ${c} in ${m[2]}. Columns: ${Object.keys(tbl[0]).join(', ')}.` }
    return { cols, rows: rows.map(r => Object.fromEntries(cols.map(c => [c, r[c]]))) }
  }
  M.push({
    id: 'sql', title: 'Talk to a database', goal: 'SELECT, WHERE, COUNT and ORDER BY on a tiny user database.', teaches: 'SQL basics: SELECT, FROM, WHERE, AND/OR, ORDER BY, COUNT',
    job: 'Order up: ask a pretend database three questions in SQL. Later you will see how attackers abuse this exact language, so learn it straight first.',
    intro: `A database is a set of tables, like spreadsheets. SQL (say "sequel") is the language you use to ask them questions. Two tables live here: users (id, name, role, failed) and logins (user, ip, ok). Type a query and press Run. Text values go in single quotes.`,
    concepts: ['sql-fundamentals', 'injection-defense', 'owasp-top10'],
    steps: [{ id: 't1', text: 'Task 1: show every column of the users table', how: 'SELECT * FROM users  (the star means all columns)' }, { id: 't2', text: 'Task 2: find only the admins', how: "SELECT name FROM users WHERE role = 'admin'" }, { id: 't3', text: 'Task 3: count the failed logins in the logins table', how: 'SELECT COUNT(*) FROM logins WHERE ok = 0' }, { id: 'quiz', text: 'Answer the question', how: 'What does WHERE do?' }],
    tea: [
      { title: 'Tables, rows and columns', text: `A table is a grid. Each row is one thing (one user) and each column is one fact about it (name, role). SELECT picks which columns, FROM picks the table, WHERE picks which rows. That is 90 percent of all SQL you will read.` },
      { title: 'Asking sharper questions', text: `WHERE role = 'admin' kept only the admins. You can join conditions with AND and OR, sort with ORDER BY failed DESC, and cap results with LIMIT 3. COUNT(*) counts the rows instead of listing them, so it answered "how many failed logins" in one number.` },
      { title: 'Why a hacker cares', text: `Websites build SQL text from what you type. If the site glues your input straight into the query, you can change the question it asks. That is SQL injection, and you break and fix it later in the Fool the login mission. You need the straight version first so the trick makes sense.` },
      { title: "The defender's habit", text: `Never build queries by pasting user text into them. Use parameterized queries, where the database treats your input strictly as data. Also give the app's database account the least access it needs, so one bug cannot read every table.` },
    ],
    learned: ['SELECT picks columns, FROM picks a table, WHERE picks rows.', 'COUNT(*) counts rows instead of listing them.', 'SQL built from user text is how injection happens.'],
    hints: ['SELECT * FROM users', "WHERE role = 'admin' (single quotes around text)", 'SELECT COUNT(*) FROM logins WHERE ok = 0'],
    build(ctx) {
      const { h } = ctx
      const ta = h('textarea', { 'data-testid': 'sql-in', rows: 3, class: 'gk-ed-code', style: 'min-height:70px', spellcheck: 'false' }, 'SELECT * FROM users')
      const out = h('pre', { class: 'gk-ed-out', 'data-testid': 'sql-out' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'sql-msg' })
      const fmt = r => { const w = r.cols.map(c => Math.max(c.length, ...r.rows.map(x => String(x[c]).length))); return r.cols.map((c, i) => c.padEnd(w[i])).join(' | ') + '\n' + w.map(n => '-'.repeat(n)).join('-+-') + '\n' + r.rows.map(x => r.cols.map((c, i) => String(x[c]).padEnd(w[i])).join(' | ')).join('\n') + `\n(${r.rows.length} row${r.rows.length === 1 ? '' : 's'})` }
      const run = h('button', { class: 'gk-btn', 'data-testid': 'sql-run', onclick: () => {
        const r = sqlRun(ta.value); if (r.err) { out.textContent = ''; msg.className = 'gk-ed-msg bad'; msg.textContent = r.err; ctx.mistake('sql-err', 'SQL is fussy. Read the message: it points at the problem.'); return }
        out.textContent = fmt(r); msg.className = 'gk-ed-msg good'; msg.textContent = 'Query ran.'
        const q = ta.value.toLowerCase().replace(/\s+/g, ' ')
        if (r.cols.length === 4 && r.rows.length === 5 && /from users/.test(q) && !/where/.test(q)) ctx.mark('t1')
        if (r.cols.join() === 'name' && /from users/.test(q) && r.rows.map(x => x.name).sort().join() === 'carol,erin') ctx.mark('t2')
        if (r.cols.join() === 'count' && /from logins/.test(q) && r.rows[0].count === 6 && /where/.test(q)) { ctx.mark('t3'); ctx.result('success', '6 failed logins', 'Six rows had ok = 0.') } } }, 'Run query')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag' }, 'users(id, name, role, failed)   logins(user, ip, ok)'), ta, h('div', { class: 'gk-row' }, run), out, msg), quizBox)
      ctx.quiz(quizBox, [{ q: 'What does the WHERE part of a query do?', correct: 0, options: [{ text: 'Chooses which rows to keep', why: 'Yes. SELECT picks columns, WHERE filters rows.' }, { text: 'Chooses which table to read', why: 'That is FROM.' }, { text: 'Sorts the result', why: 'Sorting is ORDER BY.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'WHERE is a filter.') })
      ctx.result('idle', 'SQL lab', 'Try Task 1 with the query already in the box.')
    }
  })

  /* P4. NETWORK BASICS */
  M.push({
    id: 'netbasics', title: 'How computers talk', goal: 'IP addresses, ports, the TCP handshake and subnets.', teaches: 'IPv4, ports, TCP three-way handshake, CIDR subnets',
    job: 'Order up: put the TCP handshake in order, match four ports to their services, and answer two subnet questions.',
    intro: `Before you scan or sniff anything you need the map. Every device on a network has an IP address (like a street address) and runs services on ports (like apartment numbers). Before two computers exchange data over TCP they say hello in three steps. Let us build that in order.`,
    concepts: ['ipv4-subnetting', 'tcp-udp-ports', 'osi-tcpip', 'dns-dhcp'],
    steps: [{ id: 'hs', text: 'Click the three-way handshake in the right order', how: 'Start with the client asking to connect (SYN).' }, { id: 'ports', text: 'Match the four ports to their services', how: 'Pick the service for ports 22, 53, 80 and 443, then press Check.' }, { id: 'quiz', text: 'Answer the two subnet questions', how: 'A /24 network has 256 addresses. Think about which IPs share the first three numbers.' }],
    tea: [
      { title: 'The three-way handshake', text: `SYN: the client says "can we talk?". SYN-ACK: the server says "yes, and can YOU hear me?". ACK: the client says "loud and clear". Only then does data flow. This is why a port scan can see open ports: an open port answers the SYN with a SYN-ACK, a closed one says no, and a firewalled one stays silent.` },
      { title: 'Ports are apartment numbers', text: `An IP address finds the building, the port finds the door. 22 is SSH (remote login), 53 is DNS (names to numbers), 80 is HTTP and 443 is HTTPS. There are 65,535 ports. Each open port is a service that could have a bug, so fewer open ports means a smaller attack surface.` },
      { title: 'Subnets and CIDR', text: `192.0.2.0/24 means the first 24 bits (the first three numbers) are the network, and the last number is the host. So 192.0.2.1 to 192.0.2.254 are neighbors. A /16 has 65,536 addresses, a /24 has 256. Scope documents use ranges like this, so reading CIDR is how you know what is allowed to be scanned.` },
      { title: 'Why it matters', text: `Every recon tool you will use, nmap, netcat, Wireshark, speaks this language. Know the handshake and you can read a packet capture. Know CIDR and you will never scan a range you are not allowed to touch.` },
    ],
    learned: ['TCP connects with SYN, SYN-ACK, ACK.', 'Ports pick the service: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS.', 'A /24 is 256 addresses sharing the first three numbers.'],
    hints: ['SYN first, ACK last.', '22 is remote login, 53 is names, 80 and 443 are the web.', 'Same first three numbers means same /24.'],
    build(ctx) {
      const { h } = ctx; const order = ['SYN', 'SYN-ACK', 'ACK']; let nextI = 0; const seq = h('div', { class: 'gk-tag', 'data-testid': 'hs-seq' }, 'Sequence: (empty)')
      const hb = ['ACK', 'SYN', 'SYN-ACK'].map(x => h('button', { class: 'gk-btn ghost', 'data-testid': 'hs-' + x, onclick: () => {
        if (x !== order[nextI]) { ctx.mistake('hs', `That is not what comes ${nextI === 0 ? 'first' : 'next'}. The client starts by asking to connect.`, 'sass'); return }
        nextI++; seq.textContent = 'Sequence: ' + order.slice(0, nextI).join(' → '); if (nextI === 3) { ctx.mark('hs'); ctx.result('success', 'Handshake complete', 'Now data can flow.') } } }, x))
      const P = [[22, 'Remote login (SSH)'], [53, 'DNS (names to IPs)'], [80, 'Web (HTTP)'], [443, 'Secure web (HTTPS)']]; const opts = P.map(p => p[1]).slice().sort(), sels = P.map(p => h('select', { 'data-testid': 'port-' + p[0], style: 'padding:6px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px' }, h('option', { value: '' }, 'choose...'), ...opts.map(o => h('option', { value: o }, o))))
      const pchk = h('button', { class: 'gk-btn', 'data-testid': 'port-check', onclick: () => { const bad = P.filter((p, i) => sels[i].value !== p[1]); if (bad.length) { ctx.mistake('ports', undefined, 'sass'); ctx.result('fault', 'Not yet', `${bad.length} port(s) are wrong or empty.`); return } ctx.mark('ports'); ctx.result('success', 'Ports matched', 'You can read a scan result now.') } }, 'Check ports')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'Step 1: the TCP handshake'), h('div', { class: 'gk-row' }, hb), seq), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-tag hot' }, 'Step 2: match the ports'), ...P.map((p, i) => h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag' }, 'Port ' + p[0]), sels[i])), pchk), quizBox)
      ctx.quiz(quizBox, [
        { q: 'How many addresses are in 192.0.2.0/24?', correct: 2, options: [{ text: '24', why: 'The 24 counts network bits, not addresses.' }, { text: '254', why: 'Usable hosts are 254, but the whole /24 holds 256 addresses.' }, { text: '256', why: 'Yes. 8 host bits gives 2 to the 8th, which is 256 addresses.' }] },
        { q: 'Which pair is in the SAME /24 network?', correct: 0, options: [{ text: '10.0.0.5 and 10.0.0.200', why: 'Yes. The first three numbers match.' }, { text: '10.0.0.5 and 10.0.1.5', why: 'The third number differs, so these are different /24 networks.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Count the host bits, or compare the first three numbers.') })
      ctx.result('idle', 'Network lab', 'Start with the handshake.')
    }
  })

  /* P5. PROXY */
  M.push({
    id: 'proxy', title: 'Sit in the middle (Burp style)', goal: 'Intercept and edit a web request, then see why the server must never trust the browser.', teaches: 'Intercepting proxy, request editing, parameter tampering, server-side validation',
    job: 'Order up: a pretend shop trusts the price sent by the browser. Use an intercepting proxy to change the price, then fix the server.',
    intro: `A web proxy like Burp Suite or OWASP ZAP sits between your browser and the website, so you can pause every request, read it, edit it and then send it on. It is the single most useful web testing tool. This is a simulation against ACME's lab shop, which is in scope.`,
    concepts: ['web-proxies-burp', 'http-deep-dive', 'owasp-top10'],
    steps: [{ id: 'on', text: 'Turn interception ON and press Buy laptop', how: 'Press the Intercept button, then Buy laptop. The request pauses in the proxy.' }, { id: 'tamper', text: 'Change price=500 to price=1 and press Forward', how: 'Edit the text in the request box, then Forward.' }, { id: 'fix', text: 'Turn on the server-side price check and try the tampered request again', how: 'Press the server price check toggle, then Buy laptop, edit the price, Forward.' }, { id: 'quiz', text: 'Answer the question', how: 'Who should decide the price?' }],
    tea: [
      { title: 'What a proxy shows you', text: `Your browser shows a pretty page, but underneath it sends plain text requests: a method, a path, headers and a body. The proxy lets you see that text and change it before the server gets it. The price=500 field looked untouchable on the page, but it is just text you can edit.` },
      { title: 'Parameter tampering', text: `The shop took the price from the browser and charged $1. The browser is controlled by the user, so anything it sends can be faked, hidden fields, cookies and prices included. Client-side checks are for friendly users, not for security.` },
      { title: 'The fix', text: `The server must own the price. It looks up the real price from its own database using the item id and ignores whatever the browser claims. After you turned the check on, the same tampered request got a 400 error. The rule: never trust input, always validate on the server.` },
      { title: 'Your workflow', text: `Real testers: browse the app through the proxy, look at the history, send interesting requests to Repeater to replay them, and tweak one thing at a time. Always inside scope, always with permission. Burp Community is free, and PortSwigger Academy has free labs.` },
    ],
    learned: ['A proxy lets you read and edit requests before they reach the server.', 'Anything the browser sends can be faked.', 'The server must validate and own prices, roles and ids.'],
    hints: ['Intercept first, then Buy.', 'Edit price=500 down to price=1.', 'Server check ON, then repeat the attack.'],
    build(ctx) {
      const { h } = ctx; const S = { on: false, check: false, pend: false }
      const raw = price => `POST /checkout HTTP/1.1\nHost: shop.acme-lab.example\nContent-Type: application/x-www-form-urlencoded\n\nitem=laptop&price=${price}&qty=1`
      const ta = h('textarea', { 'data-testid': 'px-req', rows: 7, class: 'gk-ed-code', spellcheck: 'false', disabled: true }, '(no request paused)'), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'px-out' })
      const fwd = h('button', { class: 'gk-btn', 'data-testid': 'px-fwd', disabled: true, onclick: () => {
        S.pend = false; ta.disabled = true; fwd.disabled = true; const m = /price=(\d+)/.exec(ta.value); const price = m ? +m[1] : 500
        if (S.check && price !== 500) { out.textContent = '400 Bad Request: price does not match the catalog. The server uses its own price list.'; ctx.mark('fix'); ctx.result('success', 'Rejected', 'The server ignored the browser and validated the price.'); return }
        if (price < 500) { out.textContent = `200 OK: order placed. Charged $${price} for a $500 laptop.`; ctx.mark('tamper'); ctx.result('fault', 'Free laptop', 'The server trusted the browser price.'); ctx.mistake('px', 'You just bought a $500 laptop for $' + price + '. The server believed the browser.', 'sass'); return }
        out.textContent = `200 OK: order placed. Charged $${price}.` } }, 'Forward')
      const buy = h('button', { class: 'gk-btn', 'data-testid': 'px-buy', onclick: () => {
        if (S.pend) return
        if (!S.on) { out.textContent = '200 OK: order placed. Charged $500. (Interception is off, so you did not see the request.)'; return }
        S.pend = true; ta.disabled = false; ta.value = raw(500); fwd.disabled = false; ctx.mark('on'); ctx.result('idle', 'Request paused in the proxy', 'Edit it, then Forward.') } }, 'Buy laptop')
      const icb = h('button', { class: 'gk-btn ghost', 'data-testid': 'px-int', onclick: () => { S.on = !S.on; icb.textContent = 'Intercept: ' + (S.on ? 'ON' : 'OFF') } }, 'Intercept: OFF')
      const chk = h('button', { class: 'gk-btn ghost', 'data-testid': 'px-check', onclick: () => { S.check = !S.check; chk.textContent = 'Server price check: ' + (S.check ? 'ON' : 'OFF') } }, 'Server price check: OFF')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag' }, 'ACME lab shop (in scope). Laptop: $500'), h('div', { class: 'gk-row' }, icb, buy, chk), h('div', { class: 'gk-tag hot' }, 'Proxy: paused request'), ta, h('div', { class: 'gk-row' }, fwd), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'Where should the real price of an item come from?', correct: 1, options: [{ text: 'A hidden field in the page, because users cannot see it', why: 'Hidden does not mean protected. A proxy shows and edits it.' }, { text: 'The server own database, looked up by item id', why: 'Yes. The browser is untrusted, so the server owns the truth.' }, { text: 'JavaScript that checks it before sending', why: 'Client-side checks are skipped by anyone using a proxy.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Who controls the browser?') })
      ctx.result('idle', 'Proxy lab', 'Turn Intercept on first.')
    }
  })

  /* ============ PART 5 (b) ============ */
  /* P6. JWT */
  const b64u = s => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  const unb64u = s => { try { return atob(s.replace(/-/g, '+').replace(/_/g, '/')) } catch (e) { return null } }
  const fakeSig = (data, secret) => { let x = 5381; const t = data + secret; for (let i = 0; i < t.length; i++) x = ((x << 5) + x + t.charCodeAt(i)) >>> 0; return x.toString(16).padStart(8, '0') }
  M.push({
    id: 'jwt', title: 'Read and tamper a login token', goal: 'JWTs: decode one, forge a role, and see why the signature check matters.', teaches: 'JWT structure, base64 is not encryption, signature verification, never trusting claims',
    job: 'Order up: decode a login token, edit the role inside it, and watch a careless server accept it. Then turn on signature checking.',
    intro: `After you log in, many sites give your browser a token to prove who you are. A JWT (JSON Web Token) is three chunks joined by dots: header, payload, signature. The payload is just text anyone can read. What stops you from editing it is the signature, if the server actually checks it. Lab only, a pretend server.`,
    concepts: ['apis-sessions-tokens', 'owasp-top10', 'web-proxies-burp'],
    steps: [{ id: 'dec', text: 'Decode the token and read the payload', how: 'Press Decode. Find the role field.' }, { id: 'forge', text: 'Change the role to admin and send it (verification OFF)', how: 'Edit "role" in the payload box, press Re-encode and send.' }, { id: 'fix', text: 'Turn signature verification ON and send the forged token again', how: 'Toggle verify, then send the forged token. It must be rejected.' }, { id: 'quiz', text: 'Answer the question', how: 'Is base64 encryption?' }],
    tea: [
      { title: 'Three chunks, two are readable', text: `header.payload.signature. The header and payload are base64, which is just a way to write text with safe characters. Anyone can decode it with no key at all. You read your own token: name alice, role user. So never put secrets, passwords or personal data in a JWT payload.` },
      { title: 'Forging a role', text: `You changed role from user to admin, re-encoded it and sent it. The careless server never checked the signature, so it believed you. The payload is a claim, not a fact, until the signature proves it came from the server.` },
      { title: 'The signature is the whole point', text: `The signature is computed from the header, payload and a secret only the server knows. Change one letter in the payload and the signature no longer matches, so a server that verifies rejects it, which is what happened when you turned verification on. Real bugs here include servers that accept "alg: none" (no signature), weak signing secrets that can be guessed offline, and tokens that never expire.` },
      { title: 'Defender checklist', text: `Always verify the signature with a strong secret or key, pin the allowed algorithm, set short expiry times, keep tokens out of URLs, check the role again on the server for sensitive actions, and have a way to revoke tokens when something leaks.` },
    ],
    learned: ['A JWT payload is readable by anyone, so keep secrets out.', 'The signature is what makes the claims trustworthy.', 'Servers must verify the signature and pin the algorithm.'],
    hints: ['Decode first.', 'Edit the JSON role value in the payload box.', 'Verification ON makes the forged token fail.'],
    build(ctx) {
      const { h } = ctx; const SECRET = 'lab-only-secret', S = { verify: false }
      const head = b64u('{"alg":"HS256","typ":"JWT"}'), pay = b64u('{"user":"alice","role":"user","exp":1893456000}'), sig = fakeSig(head + '.' + pay, SECRET)
      const token = `${head}.${pay}.${sig}`
      const tokEl = h('pre', { class: 'gk-ed-out', 'data-testid': 'jwt-tok', style: 'white-space:pre-wrap;word-break:break-all' }, token)
      const hdr = h('pre', { class: 'gk-ed-out', 'data-testid': 'jwt-head' }), body = h('textarea', { 'data-testid': 'jwt-pay', rows: 4, class: 'gk-ed-code', style: 'min-height:80px', spellcheck: 'false', disabled: true }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'jwt-out' })
      let forged = null
      const dec = h('button', { class: 'gk-btn', 'data-testid': 'jwt-dec', onclick: () => { hdr.textContent = 'Header: ' + unb64u(head); body.value = unb64u(pay); body.disabled = false; ctx.mark('dec'); ctx.result('idle', 'Decoded', 'No key needed. That is base64, not encryption.') } }, 'Decode')
      const send = (tok, label) => {
        const [a, b, c] = tok.split('.'); const p = unb64u(b); let j; try { j = JSON.parse(p) } catch (e) { out.textContent = '400 Bad token: payload is not valid JSON.'; return }
        if (S.verify && fakeSig(a + '.' + b, SECRET) !== c) { out.textContent = '401 Unauthorized: invalid signature.'; if (j.role === 'admin') { ctx.mark('fix'); ctx.result('success', 'Forgery rejected', 'The signature no longer matches the edited payload.') } return }
        out.textContent = `200 OK: welcome ${j.user}, role = ${j.role}.` + (j.role === 'admin' ? '\nAdmin panel unlocked.' : '')
        if (j.role === 'admin' && !S.verify) { ctx.mark('forge'); ctx.result('fault', 'Forged admin', 'The server never checked the signature.'); ctx.mistake('jwt', 'You promoted yourself to admin by editing text. The server believed the claim.', 'sass') } }
      const reenc = h('button', { class: 'gk-btn', 'data-testid': 'jwt-send', onclick: () => { if (body.disabled) { out.textContent = 'Decode the token first.'; return } forged = `${head}.${b64u(body.value)}.${sig}`; tokEl.textContent = forged; send(forged) } }, 'Re-encode and send')
      const sendOrig = h('button', { class: 'gk-btn ghost', 'data-testid': 'jwt-orig', onclick: () => send(token) }, 'Send original token')
      const vt = h('button', { class: 'gk-btn ghost', 'data-testid': 'jwt-verify', onclick: () => { S.verify = !S.verify; vt.textContent = 'Verify signature: ' + (S.verify ? 'ON' : 'OFF') } }, 'Verify signature: OFF')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'Your login token (pretend server)'), tokEl, h('div', { class: 'gk-row' }, dec, sendOrig, vt), hdr, h('div', { class: 'gk-tag' }, 'Payload (edit me after decoding)'), body, h('div', { class: 'gk-row' }, reenc), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'Is base64 encoding the same as encryption?', correct: 1, options: [{ text: 'Yes, nobody can read it without a key', why: 'You just read the payload with no key at all.' }, { text: 'No, it is only a way to write text safely. Anyone can decode it', why: 'Yes. Encoding is not secrecy. Only the signature protects integrity.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'You decoded it without any key.') })
      ctx.result('idle', 'Token lab', 'Press Decode first.')
    }
  })

  /* P7. PRIVESC */
  M.push({
    id: 'privesc', title: 'Find the easy road to root', goal: 'Audit a Linux box for sudo, SUID and cron mistakes, then harden them.', teaches: 'sudo -l, SUID binaries, world-writable root scripts, privilege escalation defense',
    job: 'Order up: you are a low-privilege user on a lab server. Find three common misconfigurations that would let you become root, then fix each one.',
    intro: `Privilege escalation means going from a normal user to root (the all-powerful account). Attackers rarely need a fancy exploit, they just look for sloppy settings. Defenders audit the same places first. This is your own lab box, so you audit and then harden it.`,
    concepts: ['privilege-escalation-defense', 'least-privilege-zero-trust', 'command-line-essentials'],
    steps: [{ id: 'sudo', text: 'Check what you may run as root: sudo -l', how: 'Type  sudo -l . Spot the program that can run without a password.' }, { id: 'suid', text: 'Find SUID files: find / -perm -4000', how: 'Type  find / -perm -4000 . One entry does not belong.' }, { id: 'cron', text: 'Read the cron table and find the writable script', how: 'Type  cat /etc/crontab  then  find / -writable -type f .' }, { id: 'f1', text: 'Fix sudo: fix-sudo vim', how: 'Type  fix-sudo vim  to remove the dangerous rule.' }, { id: 'f2', text: 'Fix SUID: chmod u-s /usr/bin/pkg-tool', how: 'Type  chmod u-s /usr/bin/pkg-tool' }, { id: 'f3', text: 'Fix the script: chmod o-w /opt/backup.sh', how: 'Type  chmod o-w /opt/backup.sh' }],
    tea: [
      { title: 'sudo rules that hand over root', text: `sudo lets a user run a command as root. The rule  (ALL) NOPASSWD: /usr/bin/vim  looks harmless, but a text editor can launch a shell, and that shell would be root. Many common programs (editors, pagers, find, python) have this "shell escape" trick, so giving them out with sudo is like handing over the keys. Only allow exactly the commands a user needs.` },
      { title: 'SUID, the sticky root badge', text: `A file with the SUID bit (the s in -rwsr-xr-x) runs with its owner's powers, usually root. passwd and sudo need it. A custom tool like pkg-tool with SUID set is a red flag, because any bug in it becomes a root bug. List them, know why each exists, and remove the bit from anything you cannot justify.` },
      { title: 'Writable scripts run by root', text: `cron runs jobs on a schedule. This one runs /opt/backup.sh every minute as root, and the script was world-writable. Anyone could append a command and wait for root to run it within a minute. Rule: anything root executes must be owned by root and writable only by root.` },
      { title: 'Your audit checklist', text: `sudo -l, SUID/SGID files, cron jobs and the scripts they call, world-writable files, passwords in config files, and kernel patch level. Tools like LinPEAS automate it, and defenders run them on their own servers first. Least privilege is the cure for all of it.` },
    ],
    learned: ['sudo rules for editors and pagers can give away root.', 'Unexpected SUID files and writable root scripts are classic escalation paths.', 'Anything root runs must be writable by root only.'],
    hints: ['sudo -l first.', 'The odd SUID file is under /usr/bin.', 'The cron script is in /opt.'],
    build(ctx) {
      const { h } = ctx; const S = { sudoBad: true, suidBad: true, writBad: true }
      const fs = { home: { rookie: { 'notes.txt': 'Audit this lab server. Look for easy roads to root.\n' } }, etc: { crontab: '# m h dom mon dow user command\n* * * * * root /opt/backup.sh\n' }, opt: { 'backup.sh': '#!/bin/bash\ntar czf /backups/site.tgz /var/www\n' }, usr: { bin: { 'pkg-tool': '(binary)' } } }
      const t = CodeLab.terminal({ fs, welcome: 'Lab server, user rookie. Try: sudo -l', cmds: {
        sudo: a => { if (a[0] !== '-l') return { err: 'sudo: this lab only supports  sudo -l  (list what you may run)' }; ctx.mark('sudo'); return 'User rookie may run the following commands on lab-server:\n' + (S.sudoBad ? '    (ALL) NOPASSWD: /usr/bin/vim\n' : '') + '    (ALL) /usr/bin/systemctl status ssh' },
        find: a => { const s = a.join(' ')
          if (/-perm\s+-4000/.test(s)) { ctx.mark('suid'); return '/usr/bin/passwd\n/usr/bin/sudo\n' + (S.suidBad ? '/usr/bin/pkg-tool   <- custom tool, why is this SUID root?' : '') }
          if (/-writable/.test(s)) { return S.writBad ? '/opt/backup.sh   (world-writable, run by root cron)' : '(nothing suspicious is writable)' }
          return { err: 'find: try  find / -perm -4000   or   find / -writable -type f' } },
        'fix-sudo': a => { if (a[0] !== 'vim') return { err: 'usage: fix-sudo vim' }; S.sudoBad = false; ctx.mark('f1'); return 'Removed the NOPASSWD vim rule from sudoers.' },
        chmod: a => { const s = a.join(' ')
          if (s === 'u-s /usr/bin/pkg-tool') { S.suidBad = false; ctx.mark('f2'); return 'SUID bit removed from pkg-tool.' }
          if (s === 'o-w /opt/backup.sh') { S.writBad = false; ctx.mark('f3'); return 'backup.sh is no longer world-writable.' }
          return { err: 'chmod: in this lab try  u-s /usr/bin/pkg-tool  or  o-w /opt/backup.sh' } } },
      onCommand: (line, out, isErr) => { if (!isErr && /^cat\s+\/etc\/crontab$/.test(line)) ctx.mark('cron0') ; if (!isErr && /^find\s+\/\s+-writable/.test(line) && out.includes('backup.sh')) ctx.mark('cron') } })
      ctx.el.append(h('div', { class: 'gk-lab' }, t.el)); t.focus(); ctx.result('idle', 'Linux audit', 'Start with sudo -l')
    }
  })

  /* P8. KERBEROS */
  M.push({
    id: 'kerb', title: 'Service accounts under siege (Kerberoasting)', goal: 'Understand Kerberoasting and harden weak service-account passwords.', teaches: 'SPNs, Kerberos service tickets, offline cracking, gMSA, AES, event 4769',
    job: 'Order up: audit a pretend Active Directory. Find the service accounts a Kerberoast would target, harden them, and spot the attack in the ticket log.',
    intro: `In a Windows domain, any user can ask for a ticket to talk to a service, and that ticket is encrypted with the service account's password. Kerberoasting means requesting those tickets and cracking the password offline, with nobody watching. It works because service accounts often have weak passwords nobody ever changes. Lab only, and you defend.`,
    concepts: ['ad-attack-paths-defense', 'windows-active-directory', 'password-cracking-tools'],
    steps: [{ id: 'find', text: 'List the service accounts (accounts with an SPN)', how: 'Press List service accounts.' }, { id: 'fix', text: 'Harden svc_sql and svc_web (gMSA or a long random password)', how: 'Pick a fix for each weak account and press Apply.' }, { id: 'aes', text: 'Disable RC4 so tickets use AES', how: 'Press the Disable RC4 toggle.' }, { id: 'spot', text: 'Spot the attacker in the ticket log', how: 'Click the user who requested many service tickets with RC4.' }],
    tea: [
      { title: 'How the attack works', text: `Any domain user can request a service ticket (event 4769) for any account that has a service principal name, an SPN. Part of that ticket is encrypted with the service account's password hash. An attacker takes the ticket home and guesses passwords offline, so there are no failed logins and no lockouts. A weak password like Summer2020! falls in minutes.` },
      { title: 'The fixes', text: `Group managed service accounts (gMSA) have 120-character passwords that Windows rotates by itself, so they are uncrackable in practice. Where you cannot use gMSA, use 25 or more random characters. Disable the old RC4 encryption so tickets use AES, which is far slower to crack. Remove accounts nobody needs, and never make a service account a Domain Admin.` },
      { title: 'How you would catch it', text: `Look at event 4769. One normal user asking for tickets to a dozen different services in one minute, especially with encryption type 0x17 (RC4), is a Kerberoast. Honeypot service accounts that nobody should ever request make a great tripwire.` },
      { title: 'Why it ties to the AD path', text: `This is one hop in the attack path graph you drew earlier: a cracked service account with too many rights becomes the road to Domain Admin. Hardening this cuts the path at an early, cheap point.` },
    ],
    learned: ['Service tickets can be requested by any user and cracked offline.', 'gMSA, long passwords and AES defeat Kerberoasting.', 'Many 4769 events with RC4 from one user is a red flag.'],
    hints: ['svc_sql and svc_web are the weak ones.', 'gMSA or a 25 plus character password.', 'The attacker asked for 6 tickets in a minute.'],
    build(ctx) {
      const { h } = ctx; const A = [{ n: 'svc_sql', pw: 'Summer2020!', age: '5 years', weak: true, fix: '' }, { n: 'svc_web', pw: 'Welcome1', age: '3 years', weak: true, fix: '' }, { n: 'svc_backup', pw: '(gMSA, 120 chars, auto-rotated)', age: '1 day', weak: false, fix: 'ok' }]
      const S = { rc4: true, listed: false }
      const box = h('div'), logBox = h('div'), msg = h('div', { class: 'gk-ed-msg' })
      const LOG = [['bob', 'HTTP/intranet', '0x12', 1], ['alice', 'CIFS/files', '0x12', 1], ['dave', 'MSSQL/db01', '0x17', 1], ['dave', 'HTTP/web02', '0x17', 1], ['dave', 'MSSQL/db02', '0x17', 1], ['dave', 'FTP/old01', '0x17', 1], ['dave', 'HTTP/crm', '0x17', 1], ['dave', 'MSSQL/bi', '0x17', 1], ['carol', 'CIFS/files', '0x12', 1]]
      const draw = () => { box.replaceChildren(h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'kb-list', onclick: () => { S.listed = true; ctx.mark('find'); draw() } }, 'List service accounts'), h('button', { class: 'gk-btn ghost', 'data-testid': 'kb-rc4', onclick: () => { S.rc4 = false; ctx.mark('aes'); draw() } }, 'Disable RC4: ' + (S.rc4 ? 'still on' : 'OFF (AES only)'))),
        S.listed ? h('div', { class: 'gk-lab', style: 'margin-top:8px' }, ...A.map((a, i) => h('div', { class: 'gk-row' }, h('span', { class: 'gk-tag ' + (a.weak && !a.fix ? 'hot' : '') }, `${a.n}  |  pw: ${a.pw}  |  age: ${a.age}`), a.weak && !a.fix ? h('select', { 'data-testid': 'kb-fix-' + i, style: 'padding:6px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px', onchange: e => { a.pick = e.target.value } }, h('option', { value: '' }, 'choose fix...'), h('option', { value: 'gmsa' }, 'Convert to gMSA'), h('option', { value: 'long' }, 'Set 25+ random chars'), h('option', { value: 'lock' }, 'Make it a Domain Admin')) : h('span', { class: 'gk-tag', style: 'color:#2ee6a6' }, a.fix === 'ok' ? 'safe' : 'fixed: ' + a.fix))), h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'kb-apply', onclick: () => {
          let bad = false; A.forEach(a => { if (a.weak && !a.fix && a.pick) { if (a.pick === 'lock') { ctx.mistake('kb-da', 'Making a service account a Domain Admin turns a stolen password into total takeover. Never do that.', 'sass'); bad = true } else a.fix = a.pick === 'gmsa' ? 'gMSA' : 'long random password' } })
          if (!bad && A.every(a => !a.weak || a.fix)) { ctx.mark('fix'); ctx.result('success', 'Hardened', 'Both weak accounts are now very hard to crack.') } draw() } }, 'Apply fixes'))) : null) }
      const lg = () => { logBox.replaceChildren(h('div', { class: 'gk-tag hot' }, 'Event 4769 log (Kerberos service tickets)'), ...LOG.map(l => h('button', { class: 'gk-mission', style: 'text-align:left;padding:6px 10px;margin:2px 0', 'data-testid': 'kb-log-' + l[0], onclick: () => { if (l[0] === 'dave') { ctx.mark('spot'); msg.className = 'gk-ed-msg good'; msg.textContent = 'dave requested 6 different service tickets, all with RC4, in one minute. That is a Kerberoast.' } else { msg.className = 'gk-ed-msg bad'; msg.textContent = `${l[0]} asked for one ticket. Looks like normal use.`; ctx.mistake('kb-log', 'Look for the user asking for many different services fast.') } } }, `${l[0].padEnd(6)} service=${l[1].padEnd(14)} enc=${l[2]}`))) }
      ctx.el.append(h('div', { class: 'gk-lab' }, box), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, logBox, msg)); draw(); lg(); ctx.result('idle', 'Domain audit', 'Press List service accounts.')
    }
  })

  /* P9. DNS TUNNEL */
  M.push({
    id: 'dnstun', title: 'Secrets hiding in DNS', goal: 'Spot DNS tunneling (what DNScat2 does) in a query log.', teaches: 'DNS tunneling, long random subdomains, query volume, blocking at the resolver',
    job: 'Order up: a DNS log hides a tunnel that smuggles data out. Pick the suspicious queries, then choose the right response.',
    intro: `DNS turns names into IP addresses, and almost every network lets DNS through. Tools like DNScat2 hide data inside DNS queries, so a computer can talk to an attacker even when other traffic is blocked. This is the defender's side: find the tunnel in the log.`,
    concepts: ['pivoting-tunnels-defense', 'dns-dhcp', 'monitoring-siem'],
    steps: [{ id: 'spot', text: 'Mark every tunnel query, then press Check', how: 'Look for very long, random-looking subdomains of the same domain.' }, { id: 'quiz', text: 'Choose the right response', how: 'Block at the resolver and investigate the host.' }],
    tea: [
      { title: 'DNS as a smuggling route', text: `A normal query looks like www.acme-lab.example. A tunnel packs data into the name, like 4a6f68...x9.t.evil-lab.example. The attacker's DNS server reads the hidden data out of the name and answers with hidden commands. Firewalls often allow DNS freely, so this is a favorite way to slip out.` },
      { title: 'The tells', text: `Very long labels, random-looking letters and digits, hundreds of queries to one odd domain, unusual record types like TXT, and one host that does far more DNS than its neighbors. In our log six queries to one domain with 40-plus character random names stood out immediately.` },
      { title: 'Response', text: `Block the domain at your DNS resolver, isolate the host that was talking and investigate it (it already has malware or a tool installed), and use the indicators (the domain, the host, the timestamps) to hunt for other infected machines. Prevention: force all clients through your own resolver, log DNS, alert on length and volume, and use DNS filtering.` },
      { title: 'Tunnels are not always evil', text: `Some security products and VPN tools use DNS legitimately, so confirm before you panic. The pattern plus an unknown domain is what makes it suspicious.` },
    ],
    learned: ['Tunnels hide data in long random DNS names.', 'One host sending hundreds of queries to an odd domain is a red flag.', 'Block at the resolver and investigate the host.'],
    hints: ['Look at name length.', 'All six use the same parent domain.', 'The answer is block plus investigate.'],
    build(ctx) {
      const { h } = ctx
      const Q = [['09:00:01', '10.0.0.21', 'www.acme-lab.example', 0], ['09:00:02', '10.0.0.30', 'mail.acme-lab.example', 0], ['09:00:03', '10.0.0.44', 'kj29dkd8f7s6a5d4f3g2h1j0k9l8z7x6c5v4.t.evil-lab.example', 1], ['09:00:03', '10.0.0.44', 'p0o9i8u7y6t5r4e3w2q1a2s3d4f5g6h7j8k9.t.evil-lab.example', 1], ['09:00:04', '10.0.0.21', 'cdn.acme-lab.example', 0], ['09:00:04', '10.0.0.44', 'm1n2b3v4c5x6z7l8k9j0h1g2f3d4s5a6q7w8.t.evil-lab.example', 1], ['09:00:05', '10.0.0.30', 'updates.vendor.example', 0], ['09:00:05', '10.0.0.44', 'z9x8c7v6b5n4m3a2s1d0f9g8h7j6k5l4p3o2.t.evil-lab.example', 1], ['09:00:06', '10.0.0.52', 'intranet.acme-lab.example', 0], ['09:00:06', '10.0.0.44', 'e5r4t3y2u1i0o9p8a7s6d5f4g3h2j1k0l9z8.t.evil-lab.example', 1], ['09:00:07', '10.0.0.44', 'q1w2e3r4t5y6u7i8o9p0a1s2d3f4g5h6j7k8.t.evil-lab.example', 1], ['09:00:07', '10.0.0.21', 'login.acme-lab.example', 0]]
      const sel = new Set(); const rows = h('div', { 'data-testid': 'dt-rows', style: 'font:12px var(--mono)' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'dt-msg' })
      const draw = () => rows.replaceChildren(...Q.map((q, i) => h('div', { 'data-testid': 'dt-' + i, style: `display:grid;grid-template-columns:70px 90px 1fr 40px;gap:8px;padding:5px 6px;border-bottom:1px solid var(--border);cursor:pointer;${sel.has(i) ? 'background:rgba(255,45,120,.25)' : ''}`, onclick: () => { sel.has(i) ? sel.delete(i) : sel.add(i); draw() } }, h('span', {}, q[0]), h('span', {}, q[1]), h('span', { style: 'word-break:break-all' }, q[2]), h('span', {}, 'len ' + q[2].length))))
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'dt-check', onclick: () => { const want = Q.map((q, i) => q[3] ? i : -1).filter(i => i >= 0), ok = want.length === sel.size && want.every(i => sel.has(i)); if (ok) { ctx.mark('spot'); msg.className = 'gk-ed-msg good'; msg.textContent = 'All six tunnel queries found: same domain, long random names, one host (10.0.0.44).' } else { msg.className = 'gk-ed-msg bad'; msg.textContent = sel.size < want.length ? 'You missed some. Look for the same ugly parent domain.' : 'Too many marked. A normal long name is not enough, look for random-looking text on one odd domain.'; ctx.mistake('dt', undefined, 'sass') } } }, 'Check my picks')
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'DNS query log. Click the suspicious rows.'), rows, h('div', { class: 'gk-row' }, chk), msg), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'You found the tunnel from host 10.0.0.44. What is the best response?', correct: 1, options: [{ text: 'Ignore it, DNS is always harmless', why: 'DNS is a favorite escape route precisely because people ignore it.' }, { text: 'Block the domain at the resolver and isolate and investigate the host', why: 'Yes. Cut the channel, then find out what is running on that machine.' }, { text: 'Turn DNS off for the whole company', why: 'That breaks everything. Targeted blocking is the answer.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Cut the channel without breaking the business.') })
      ctx.result('idle', 'DNS log', 'Click the rows that look like a tunnel.')
    }
  })

  /* P10. FORENSICS */
  M.push({
    id: 'forensics', title: 'Catch the fake timestamp', goal: 'Basic forensics: timelines, timestomping and file hashes.', teaches: 'MAC times, timestomping, stat, hashes, evidence handling',
    job: 'Order up: you are the investigator. Five files were seized from a hacked PC. Use the timeline and stat to find the one with a faked date, then check its hash.',
    intro: `Digital forensics is detective work on computers. Files carry timestamps: when they were created, modified and changed. Attackers sometimes fake those dates (timestomping) so a malicious file looks old and boring. The trick is that faking leaves a clue. This is a simulated case, and the first rule is look, never touch the original.`,
    concepts: ['incident-response', 'indicators-of-compromise', 'malware-analysis-basics'],
    steps: [{ id: 'cd', text: 'Go to the evidence folder: cd case/evidence', how: 'Type  cd case/evidence  then  ls .' }, { id: 'time', text: 'Build a timeline: timeline', how: 'Type  timeline  to list modified and created dates.' }, { id: 'stat', text: 'Inspect the odd file: stat svch0st.exe', how: 'The file whose modified date is BEFORE it was created.' }, { id: 'hash', text: 'Fingerprint it: sha256sum svch0st.exe', how: 'Type  sha256sum svch0st.exe  and compare with known_good.txt.' }, { id: 'quiz', text: 'Answer the question', how: 'Should you analyze the original?' }],
    tea: [
      { title: 'Three kinds of time', text: `Files keep a created time, a modified time (content changed) and a changed time (the file entry itself changed, such as a rename or permission change). Attackers use tools to set the visible modified time back years so the malware blends in. That is timestomping.` },
      { title: 'The tell', text: `svch0st.exe (note the zero, imitating the real svchost.exe) claims it was modified in 2019, but it was created in October 2026. A file cannot be edited before it exists. The metadata contradicts itself, and the change time still shows the recent moment the file was touched. Fake dates are hard to fake perfectly.` },
      { title: 'Hashes are fingerprints', text: `A SHA-256 hash is a short fingerprint of a file. Change one byte and the hash changes completely. Comparing the hash with known_good.txt showed it does not match any trusted file, and you can search that hash on threat intelligence sites to see if others have seen it.` },
      { title: 'Evidence rules', text: `Work on a copy, never the original. Hash the original before and after you copy it to prove nothing changed. Write down every step with the time (chain of custody). Collect volatile data like memory before you power anything off. If it might go to court, you must be able to prove you did not alter it.` },
    ],
    learned: ['Timestomping fakes modified times, but metadata often contradicts itself.', 'A hash is a fingerprint of a file.', 'Work on a copy and keep notes of every step.'],
    hints: ['cd case/evidence.', 'Look for modified earlier than created.', 'stat shows all the times of one file.'],
    build(ctx) {
      const { h } = ctx
      const F = { 'report.docx': ['2026-10-11 09:12', '2026-10-01 15:40', '2026-10-11 09:12'], 'invoice.pdf': ['2026-09-30 14:00', '2026-09-30 13:50', '2026-09-30 14:00'], 'svch0st.exe': ['2019-03-14 08:00', '2026-10-30 02:14', '2026-10-30 02:15'], 'notes.txt': ['2026-10-29 17:30', '2026-10-20 10:00', '2026-10-29 17:30'], 'backup.zip': ['2026-10-28 23:00', '2026-10-28 22:55', '2026-10-28 23:00'] }
      const fs = { home: { rookie: { case: { evidence: Object.assign({ 'known_good.txt': 'Trusted hashes:\nsvchost.exe  9f2c11ab...\nreport.docx  41de7c02...\n' }, Object.fromEntries(Object.keys(F).map(k => [k, '(file contents)']))) } } } }
      const t = CodeLab.terminal({ fs, welcome: 'Forensics workstation. Evidence is read-only. Try: cd case/evidence', cmds: {
        timeline: () => { ctx.mark('time'); return 'FILE            MODIFIED          CREATED\n' + Object.entries(F).map(([k, v]) => `${k.padEnd(15)} ${v[0]}  ${v[1]}`).join('\n') + '\n\nA file cannot be modified before it was created. Watch the dates.' },
        stat: a => { const f = a[0]; if (!F[f]) return { err: `stat: cannot stat '${f || ''}': No such file` }; const v = F[f]; if (f === 'svch0st.exe') ctx.mark('stat'); return `  File: ${f}\nModify: ${v[0]}\nChange: ${v[2]}\n Birth: ${v[1]}` + (f === 'svch0st.exe' ? '\n\nModify is years BEFORE Birth, but Change is recent. Timestomped.' : '') },
        sha256sum: a => { if (a[0] === 'svch0st.exe') { ctx.mark('hash'); return 'c0ffee1234deadbeef0badc0de99aa11bb22cc33dd44ee55ff6677889900aabb  svch0st.exe\n(not in known_good.txt, so this is not a trusted file)' } return F[a[0]] ? '41de7c02aa55bb66cc77dd88ee99ff00112233445566778899aabbccddeeff00  ' + a[0] : { err: 'sha256sum: ' + a[0] + ': No such file' } } },
      onCommand: (line, out, isErr) => { if (!isErr && /^cd\s+(\.\/)?case\/evidence\/?$/.test(line)) ctx.mark('cd') } })
      const quizBox = h('div'); ctx.el.append(h('div', { class: 'gk-lab' }, t.el), quizBox); t.focus()
      ctx.quiz(quizBox, [{ q: 'What should you do before analyzing a suspicious file from a seized machine?', correct: 1, options: [{ text: 'Open and run it to see what it does', why: 'That could change it, infect you and wreck the evidence.' }, { text: 'Hash the original, make a copy and work on the copy, noting every step', why: 'Yes. Prove the original is untouched and keep a chain of custody.' }, { text: 'Delete it so it cannot spread', why: 'That destroys evidence. Isolate it, do not delete it.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think like a detective: keep the original pristine.') })
      ctx.result('idle', 'Forensics desk', 'Type cd case/evidence')
    }
  })

  return M
})()
