/* WHITE HAT quiz bank, part 3: levels 5, 6 and 7. */
var CYBER_QUIZ = window.CYBER_QUIZ || (window.CYBER_QUIZ = {})
;(() => {
  const Q = (q, o, a, w) => ({ q, o, a, w }), C = (q, ok, ex, w, ci) => ({ t: 'cmd', q, ok, ex, w, ci }), P = (q, out, ex, w) => ({ t: 'py', q, out, ex, w })
  Object.assign(CYBER_QUIZ, {
    privesc: [
      C('List what the current user may run with sudo.', ['^sudo\\s+-l$'], 'sudo -l', 'The first command of every Linux privilege audit.'),
      C('Find all files with the SUID bit set, starting from the root folder.', ['^find\\s+/\\s+-perm\\s+-4000$', '^find\\s+/\\s+-perm\\s+-u=s$'], 'find / -perm -4000', 'SUID files run with their owner power, usually root.'),
      Q('Why is a sudo rule allowing vim without a password dangerous?', ['An editor can launch a shell, and that shell is root', 'Vim is slow', 'It deletes logs'], 0, 'Editors, pagers and find all have shell escapes.'),
      Q('A cron job runs /opt/backup.sh as root every minute and the script is world-writable. The risk is...', ['Anyone can add commands that root will run', 'The backup gets bigger', 'Cron stops working'], 0, 'Whatever root executes must be writable by root only.'),
      C('Remove the world-write permission from /opt/backup.sh.', ['^chmod\\s+(o-w|go-w|755|750|700|644)\\s+/opt/backup\\.sh$'], 'chmod o-w /opt/backup.sh', 'Take away other write, keep the script working for root.'),
    ],
    msf: [
      Q('What is the Metasploit framework?', ['A toolkit with modules to test known vulnerabilities in a lab', 'A password manager', 'An antivirus'], 0, 'Authorized testing only, against systems you are allowed to touch.'),
      Q('What must you do before setting RHOSTS to a target?', ['Check that the IP is in the scope document', 'Reboot the lab', 'Turn off logging'], 0, 'RHOSTS is the remote host. Scope first, always.'),
      Q('The old vsftpd 2.3.4 backdoor is fixed by...', ['Upgrading to a patched version', 'Hiding the banner', 'Renaming the user'], 0, 'Patching removes the hole, hiding does not.'),
      Q('The real deliverable of an exploitation test is...', ['The fix list for the defender', 'The exploit itself', 'A screenshot of root for bragging'], 0, 'Clients pay for the fix, not the fireworks.'),
      Q('Why stop after getting a shell proof in the lab?', ['More access can break things and is outside the agreed goal', 'The shell expires', 'Bash is slow'], 0, 'Smallest proof, then report.'),
    ],
    triage: [
      Q('A scanner reports 40 CRITICAL findings. What do you do first?', ['Validate them, because some are false positives', 'Send the raw report to the client', 'Patch everything at once'], 0, 'Scanners guess. Humans confirm.'),
      Q('A false positive is...', ['A finding reported that is not actually a problem', 'A real hole that was missed', 'A login error'], 0, 'Fixing fake problems wastes everyone time.'),
      Q('Which should be fixed FIRST?', ['An exploitable hole on an internet-facing server with sensitive data', 'A missing header on an internal test page', 'A cosmetic warning'], 0, 'Priority = how bad, how easy to reach, how valuable.'),
      Q('Why does context change severity?', ['The same bug is worse on a critical, exposed system', 'Scanners are always right', 'It does not'], 0, 'A CVSS number is a starting point, not the verdict.'),
      Q('A finding with no proof is...', ['A claim, not yet a finding', 'Always a false positive', 'The highest priority'], 0, 'Evidence turns a guess into a finding.'),
    ],
    kerb: [
      Q('Kerberoasting works because...', ['Any user can request service tickets that are encrypted with the service account password', 'Admins share passwords', 'Kerberos has no encryption'], 0, 'The ticket is taken offline and cracked with no failed logins.'),
      Q('Which fix makes service account passwords practically uncrackable?', ['A gMSA (auto-rotated 120-character password)', 'Adding an exclamation mark', 'Changing it yearly'], 0, 'Length and rotation beat human-chosen passwords.'),
      Q('Which event ID records a Kerberos service ticket request?', ['4769', '1102', '4720'], 0, '4769 plus encryption type 0x17 (RC4) is the classic tripwire.'),
      Q('What should you NEVER do to a weak service account?', ['Make it a Domain Admin', 'Rotate its password', 'Delete it if unused'], 0, 'A cracked admin account is total takeover.'),
      Q('Why disable RC4 for Kerberos tickets?', ['AES is far slower to crack', 'RC4 uses too much memory', 'Tickets expire sooner'], 0, 'Slower cracking buys defenders time.'),
    ],
    ad: [
      Q('What does an attack path graph (BloodHound style) show?', ['Chains of permissions leading to Domain Admin', 'Network cables', 'Passwords'], 0, 'Attackers think in graphs, defenders should too.'),
      Q('A chokepoint is...', ['One link that, once cut, breaks many attack paths', 'A slow network switch', 'A locked door'], 0, 'Fix the chokepoint, not each path.'),
      Q('Why is a help desk group with admin rights on servers dangerous?', ['Compromising one low-level support account becomes a road to the top', 'Support staff are untrustworthy', 'It slows tickets'], 0, 'Least privilege applies to groups too.'),
      Q('Domain Admin means...', ['Control over the whole Active Directory domain', 'A local user on one laptop', 'A read-only account'], 0, 'It is the crown jewel.'),
      Q('What do defenders gain from running these graph tools themselves?', ['They find and cut attack paths first', 'Faster logins', 'Cheaper licenses'], 0, 'Same data, opposite goal.'),
    ],
    cloud: [
      Q('Under shared responsibility, who secures account configuration (buckets, IAM, firewall rules)?', ['The customer', 'The cloud provider', 'Nobody'], 0, 'The provider secures the platform, you secure how you use it.'),
      Q('A bucket full of customer exports is set to public read. Fix:', ['Make it private', 'Rename it', 'Add more files'], 0, 'Public by mistake is the #1 cloud leak.'),
      Q('A role with Action * on Resource * is...', ['Dangerously over-permissive', 'Best practice', 'Read-only'], 0, 'Stolen once, everything is lost. Use least privilege.'),
      Q('Which security group rule is wrong for a database?', ['Port 3306 open to 0.0.0.0/0', 'Port 3306 open only to the app subnet', 'No rule at all'], 0, 'Databases should never face the whole internet.'),
      Q('Why close port 443 to the world on your public website?', ['You should NOT, it is public on purpose', 'To save money', 'To hide the server'], 0, 'Audit with intent. Locking everything blindly takes the site down.'),
    ],
    strings: [
      C('List readable text inside the file sample.bin using the strings command.', ['^strings\\s+sample\\.bin$'], 'strings sample.bin', 'It prints text hiding inside binary files.'),
      Q('What is an IOC?', ['An indicator of compromise, a clue like a bad IP or file hash', 'An internal operating cost', 'A type of virus'], 0, 'IOCs let you hunt the same malware on other machines.'),
      Q('Static analysis means...', ['Examining a file without running it', 'Running it in production', 'Deleting it'], 0, 'Safer than running unknown code.'),
      Q('A suspicious file contains a URL and a Run registry key. That suggests...', ['It phones home and wants to survive reboots', 'It is a game', 'It is a font'], 0, 'Callbacks and persistence are classic malware traits.'),
      Q('Where should you analyze unknown files?', ['In an isolated lab or sandbox', 'On your work laptop', 'On the production server'], 0, 'Assume it bites.'),
    ],
    crackme: [
      Q('What is a crackme?', ['A small puzzle program built to practice reverse engineering', 'A virus', 'A password list'], 0, 'Legal, safe and designed to be broken.'),
      P('Convert the hex value 48 to its letter using chr and int(x, 16).', 'H', 'print(chr(int("48", 16)))', 'int(text, 16) reads hexadecimal, chr turns a number into a character.'),
      Q('In assembly, CMP followed by JNE means...', ['Compare two values, jump if they are not equal', 'Copy memory, jump now, end', 'Close the program'], 0, 'That is how a password check is built.'),
      Q('Hex 0x48 equals which number?', ['72', '48', '84'], 0, '4 times 16 plus 8 is 72, which is the letter H.'),
      Q('Reverse engineering for defenders helps to...', ['Understand what malware or a protection does', 'Break any software for free', 'Make code faster'], 0, 'Know the enemy tools to catch them.'),
    ],
    detect: [
      P('Given log = ["FAILED", "OK", "FAILED"], print how many entries equal "FAILED".', '2', 'log = ["FAILED", "OK", "FAILED"]\nprint(log.count("FAILED"))', 'Counting is the heart of detection.'),
      Q('To count failed logins per IP in Python you would use...', ['A dictionary with the IP as key and a counter as value', 'A single number', 'Only a string'], 0, 'counts[ip] = counts.get(ip, 0) + 1'),
      Q('You print BLOCK for every IP with more than 3 failures. That number is a...', ['Threshold', 'Password', 'Port'], 0, 'Tune it too low and you block real users.'),
      Q('Why automate detection with a script?', ['Machines read a million lines, humans cannot', 'Scripts are cooler', 'Logs are encrypted'], 0, 'Let the code find the needle.'),
      Q('What do you do with the block list?', ['Feed it to the firewall after checking it for real users', 'Email it to everyone', 'Delete it'], 0, 'Verify before you block.'),
    ],
    wevents: [
      Q('Windows event 4625 means...', ['A failed logon', 'A successful logon', 'A user was created'], 0, '4624 is success, 4625 is failure.'),
      Q('Five 4625s then a 4624 from the same IP in seconds suggests...', ['A guessed password', 'A software update', 'Printer trouble'], 0, 'Failures then success is the brute-force signature.'),
      Q('Which event ID means the security log was cleared?', ['1102', '4688', '4672'], 0, 'Attackers clear logs to hide. Alert on it.'),
      Q('4720 followed by 4732 means...', ['A new account was created and added to a group (maybe Administrators)', 'A reboot', 'A file was deleted'], 0, 'Classic persistence after a break-in.'),
      Q('What is the best FIRST response after confirming the break-in?', ['Isolate the host, block the source, preserve evidence', 'Reinstall immediately', 'Delete the new account silently'], 0, 'Contain and preserve, then investigate.'),
    ],
    ids: [
      Q('What does an IDS rule do?', ['Alerts when traffic matches a pattern', 'Blocks all traffic', 'Encrypts packets'], 0, 'Suricata and Snort read rules like alert tcp ... (content:"...").'),
      Q('A rule that alerts on every GET request causes...', ['Lots of false positives', 'No alerts', 'Faster pages'], 0, 'Too broad and analysts drown in noise.'),
      Q('A false negative is...', ['A real attack the rule missed', 'A noisy alert', 'A blocked user'], 0, 'Too narrow and attackers slip by.'),
      Q('Which content would make a good path traversal rule?', ['../', 'GET', 'hello'], 0, 'A pattern specific to the attack beats a generic one.'),
      Q('Detection engineering is mostly about...', ['Balancing catching attacks and avoiding false alarms', 'Writing as many rules as possible', 'Disabling alerts'], 0, 'Aim for all attacks caught and no false alarms.'),
    ],
    dnstun: [
      Q('DNS tunneling hides data...', ['Inside the names of DNS queries', 'In emails', 'In printer queues'], 0, 'DNS is usually allowed through firewalls, so it is a favorite escape route.'),
      Q('Which query looks like a tunnel?', ['kj29dkd8f7s6a5d4f3g2h1j0k9.t.evil-lab.example', 'www.acme-lab.example', 'mail.acme-lab.example'], 0, 'Long random subdomains on one odd domain.'),
      Q('What do you do after spotting the tunnel?', ['Block the domain at the resolver and investigate the host', 'Turn DNS off everywhere', 'Ignore it'], 0, 'Cut the channel without breaking the business.'),
      Q('Which tool name is a famous DNS tunnel?', ['DNScat2', 'Wireshark', 'Nikto'], 0, 'Know it so you can recognize its traffic.'),
      Q('Which signal is suspicious in DNS logs?', ['One host sending hundreds of queries to an unknown domain', 'A single lookup of a known site', 'A normal TTL'], 0, 'Volume plus oddity.'),
    ],
    forensics: [
      Q('Timestomping is...', ['Faking file timestamps to hide malicious files', 'Counting seconds', 'Encrypting a disk'], 0, 'It makes new malware look old and boring.'),
      Q('How can you often catch a timestomped file?', ['Modified date is earlier than created date', 'It is very large', 'It has a long name'], 0, 'A file cannot be edited before it exists.'),
      C('Show all timestamps of the file svch0st.exe.', ['^stat\\s+svch0st\\.exe$'], 'stat svch0st.exe', 'stat shows modify, change and birth times.'),
      Q('A SHA-256 hash is...', ['A fingerprint of a file', 'A password', 'A virus scanner'], 0, 'Change one byte and the hash changes completely.'),
      Q('What do you do before analyzing a seized file?', ['Hash the original and work on a copy', 'Run it', 'Rename it'], 0, 'Keep the original pristine and write down every step (chain of custody).'),
    ],
    report: [
      Q('Which part of a finding tells the reader how bad it is?', ['Severity', 'Date', 'Title font'], 0, 'Critical, high, medium or low, with a reason.'),
      Q('Evidence in a report should be...', ['Minimal and sanitized, enough to reproduce but no real secrets', 'Every customer record you found', 'Left out'], 0, 'Prove it without leaking it.'),
      Q('The most important section for the people who must act is...', ['The fix (remediation)', 'Your tool list', 'The title page'], 0, 'A finding without a fix is a complaint.'),
      Q('The executive summary should be...', ['Short, plain English, about business risk', 'A list of commands', 'Full of jargon'], 0, 'Managers decide budgets, so speak their language.'),
      Q('Who can you share a pentest report with?', ['Only the people the client authorizes', 'Anyone on social media', 'Other clients as examples'], 0, 'It is confidential.'),
    ],
    arcade: [
      C('Show hidden files in the current folder, which is how the first flag is found.', ['^ls\\s+-[a-zA-Z]*a[a-zA-Z]*$'], 'ls -a', 'Dotfiles hide from a plain ls.'),
      C('Find lines containing FLAG in server.log.', ['^grep\\s+"?FLAG"?\\s+server\\.log$'], 'grep FLAG server.log', 'grep finds the needle.'),
      Q('ROT13 shifts every letter by...', ['13 places', '3 places', '26 places'], 0, 'Do it twice and you get the original back.'),
      Q('A CTF is...', ['A legal hacking contest with hidden flags', 'A real attack', 'A coding bootcamp'], 0, 'Everyone involved agreed to it.'),
      P('Print the letter for ASCII code 65 using chr.', 'A', 'print(chr(65))', 'ord goes letter to number, chr goes back.'),
    ],
    ctf: [
      P('Shift the letter "H" back by 7 places in the alphabet using ord/chr (A is 65). Print the result.', 'A', 'print(chr((ord("H") - 65 - 7) % 26 + 65))', 'The % 26 wraps the alphabet around.'),
      Q('A Caesar cipher works by...', ['Shifting every letter by a fixed amount', 'Hashing the text', 'Reversing the text'], 0, 'Easy to break because there are only 25 shifts.'),
      Q('Why try every shift when you see a Caesar cipher?', ['There are only 25 possibilities', 'It is required by law', 'It is faster than thinking'], 0, 'Brute force is fine when the key space is tiny.'),
      Q('What is the flag in a CTF?', ['A secret string that proves you solved the puzzle', 'A virus', 'A firewall rule'], 0, 'Usually looks like FLAG{...}.'),
      Q('You finished the last mission. What matters most going forward?', ['Authorization, ethics and practice in legal labs', 'Hacking real sites to test your skills', 'Skipping the report'], 0, 'TryHackMe, HackTheBox and PortSwigger are your next legal playgrounds.'),
    ],
  })
})()
