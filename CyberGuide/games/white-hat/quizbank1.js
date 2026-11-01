/* WHITE HAT quiz bank, part 1: levels 1 and 2. Q = multiple choice, C = type a command, P = write Python. Gossip voice, no em dashes. */
var CYBER_QUIZ = window.CYBER_QUIZ || (window.CYBER_QUIZ = {})
;(() => {
  const Q = (q, o, a, w) => ({ q, o, a, w }), C = (q, ok, ex, w, ci) => ({ t: 'cmd', q, ok, ex, w, ci }), P = (q, out, ex, w) => ({ t: 'py', q, out, ex, w })
  Object.assign(CYBER_QUIZ, {
    shell: [
      Q('What does the command pwd print?', ['The folder you are standing in', 'Your password', 'A list of every file'], 0, 'pwd means print working directory. It tells you where you are.'),
      C('Show ALL files in this folder, including hidden ones.', ['^ls\\s+-[a-zA-Z]*a[a-zA-Z]*$'], 'ls -a', 'The -a flag means all, so dotfiles show up too.'),
      Q('How can you tell a file is hidden on Linux?', ['Its name starts with a dot', 'Its name ends with .hidden', 'It is bigger than 1 MB'], 0, 'A leading dot hides it from a plain ls. Attackers and admins both love hidden files.'),
      C('Walk into a folder called projects.', ['^cd\\s+projects/?$'], 'cd projects', 'cd means change directory.'),
      Q('What does cd .. do?', ['Moves you up one folder', 'Deletes the current folder', 'Lists the parent folder'], 0, 'Two dots always mean the parent folder.'),
      C('Print the contents of the file todo.txt on screen.', ['^cat\\s+todo\\.txt$'], 'cat todo.txt', 'cat dumps a file to the screen.'),
    ],
    logs: [
      Q('What is a log file?', ['A diary of what happened on a system', 'A list of passwords', 'A backup of the whole disk'], 0, 'Logs are the black box recorder after an incident.'),
      C('Show only the lines in auth.log that contain FAILED.', ['^grep\\s+"?FAILED"?\\s+auth\\.log$'], 'grep FAILED auth.log', 'grep is the metal detector for text.'),
      C('Count how many lines in auth.log contain FAILED, using grep and a pipe into wc -l.', ['^grep\\s+"?FAILED"?\\s+auth\\.log\\s*\\|\\s*wc\\s+-l$'], 'grep FAILED auth.log | wc -l', 'The pipe feeds grep output into wc, which counts lines.'),
      Q('What does the pipe symbol | do?', ['Sends the output of one command into the next', 'Runs two commands at the same time', 'Deletes the first command'], 0, 'Small tools chained together do big jobs.'),
      Q('Many failed logins from one IP in minutes usually means...', ['A brute-force password guessing attack', 'A broken keyboard', 'Normal Monday traffic'], 0, 'Humans mistype once. Bots mistype hundreds of times.'),
    ],
    perms: [
      Q('A file shows -rw-r--r--. Who can WRITE to it?', ['Only the owner', 'Everyone', 'Only root'], 0, 'The first rw is the owner. The groups and others only have r (read).'),
      C('Make secrets.txt readable and writable only by its owner (use the number form).', ['^chmod\\s+600\\s+secrets\\.txt$'], 'chmod 600 secrets.txt', '6 is read plus write for the owner, and 0 means nothing for group and others.'),
      C('Make the script deploy.sh executable.', ['^chmod\\s+(\\+x|u\\+x|a\\+x|755|700)\\s+deploy\\.sh$'], 'chmod +x deploy.sh', 'The x bit lets the file be run as a program.'),
      Q('Why is a world-writable script that root runs dangerous?', ['Anyone can edit it and root will run their code', 'It uses more disk space', 'It slows the CPU'], 0, 'Whatever root executes must be writable by root only.'),
      Q('Least privilege means...', ['Give each user only the access they need', 'Give everyone admin to keep it simple', 'Delete all accounts'], 0, 'Small permissions mean small blast radius when something goes wrong.'),
    ],
    bash: [
      Q('Which line correctly creates a Bash variable?', ['target=10.0.0.5', 'target = 10.0.0.5', 'set target to 10.0.0.5'], 0, 'No spaces around the equals sign in Bash. It is picky.'),
      Q('A Bash for loop ends with which word?', ['done', 'end', 'fi'], 0, 'for ... do ... done. An if block ends with fi.'),
      C('Print the value of the variable ip with echo.', ['^echo\\s+"?\\$ip"?$', '^echo\\s+"?\\$\\{ip\\}"?$'], 'echo $ip', 'The dollar sign pastes in the variable value.'),
      Q('What does $(cat hosts.txt) give you?', ['The contents of the file hosts.txt', 'A new file called hosts.txt', 'The size of the file'], 0, 'The $( ) part runs the command and drops its output in place.'),
      Q('Why build a scope check into a scan script?', ['So it never touches hosts you have no permission to test', 'To make the script faster', 'Because Bash requires it'], 0, 'A script blindly loops over whatever you give it. The guardrail is your job.'),
    ],
    py1: [
      P('Print the text Hello, hacker! (exactly).', 'Hello, hacker!', 'print("Hello, hacker!")', 'print shows text, and text lives in quotes.'),
      P('Make Python print the result of 7 * 6.', '42', 'print(7 * 6)', 'Python is a calculator with a very good memory.'),
      Q('In Python, text inside quotes is called a...', ['String', 'Integer', 'Loop'], 0, 'Strings are text. Quotes must open and close.'),
      P('Put "Ada" in a variable called name, then print Hi, Ada! using an f-string.', 'Hi, Ada!', 'name = "Ada"\nprint(f"Hi, {name}!")', 'The f in front is what makes the curly braces work.'),
      Q('What does 2 ** 10 equal in Python?', ['1024', '20', '100'], 0, 'Two stars means power: 2 multiplied by itself 10 times.'),
    ],
    py2: [
      P('Use a for loop with range to print the numbers 1, 2, 3 on separate lines.', '1\n2\n3', 'for i in range(1, 4):\n    print(i)', 'range(1, 4) stops BEFORE 4.'),
      Q('What numbers does range(3) produce?', ['0, 1, 2', '1, 2, 3', '0, 1, 2, 3'], 0, 'Python counts from 0 and stops before the end number.'),
      P('Set x = 5. Print big if x is greater than 3.', 'big', 'x = 5\nif x > 3:\n    print("big")', 'An if line ends with a colon and the block is indented.'),
      Q('A while loop keeps running...', ['As long as its condition stays true', 'Exactly ten times', 'Until you press Run again'], 0, 'If the condition never becomes false you get an infinite loop.'),
      Q('Which symbol means "equal to" when comparing in Python?', ['==', '=', '=>'], 0, 'One = stores a value. Two == asks if two things are equal.'),
    ],
    py3: [
      P('Write a function double(n) that returns n * 2, then print double(21).', '42', 'def double(n):\n    return n * 2\nprint(double(21))', 'def defines it, return hands the answer back.'),
      Q('In a Python list, what position does the FIRST item have?', ['0', '1', '-1'], 0, 'Lists count from zero. A list of 3 has positions 0, 1 and 2.'),
      P('Make the dictionary d = {"port": 443} and print the value for the key "port".', '443', 'd = {"port": 443}\nprint(d["port"])', 'A dictionary looks things up by key.'),
      Q('What does d.get("x", 0) do when "x" is missing?', ['Returns 0 instead of crashing', 'Raises a KeyError', 'Adds x to the dictionary'], 0, '.get lets you give a safe default.'),
      Q('Why put code inside a function?', ['So you can reuse it with different inputs', 'Because Python will not run otherwise', 'To make it run in the background'], 0, 'Write once, call a hundred times.'),
    ],
    regex: [
      Q('In a regex, \\d matches...', ['Any one digit', 'Any one letter', 'A dollar sign'], 0, '\\d is a digit. \\w is a word character.'),
      C('Type a regex that matches one or more digits in a row.', ['^\\\\d\\+$', '^\\[0-9\\]\\+$'], '\\d+', 'The plus means one or more of the thing before it.'),
      Q('How do you match a REAL dot in a regex?', ['\\.', '.', '*'], 0, 'A bare dot matches any character. Escape it with a backslash for a real dot.'),
      Q('What does + mean in a regex?', ['One or more of the previous thing', 'Zero or one of the previous thing', 'Add two numbers'], 0, '* is zero or more, ? is optional.'),
      Q('Why test a regex on real samples before you trust it?', ['Patterns often catch too much or too little', 'Regex only works once', 'The computer needs practice'], 0, 'Greedy patterns swallow text. Always try them on nasty examples.'),
    ],
    sql: [
      C('Write a query that shows every column of the table users.', ['^select\\s+\\*\\s+from\\s+users;?$'], 'SELECT * FROM users', 'The star means all columns.', true),
      Q('What does WHERE do in a query?', ['Filters which rows come back', 'Chooses the table', 'Sorts the results'], 0, 'SELECT picks columns, FROM picks the table, WHERE picks rows.'),
      C('Count the rows in logins where ok = 0.', ['^select\\s+count\\(\\*\\)\\s+from\\s+logins\\s+where\\s+ok\\s*=\\s*0;?$'], 'SELECT COUNT(*) FROM logins WHERE ok = 0', 'COUNT(*) gives one number instead of the list.', true),
      Q('How do you write a text value in SQL?', ["In single quotes, like 'admin'", 'In square brackets', 'With a dollar sign'], 0, "role = 'admin'. Numbers do not need quotes."),
      Q('SQL injection happens when...', ['User text is pasted straight into the query', 'The database is full', 'A table has too many columns'], 0, 'The cure is parameterized queries, where input is only ever data.'),
    ],
  })
})()
