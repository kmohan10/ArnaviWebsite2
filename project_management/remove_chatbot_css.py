"""Remove remaining dummy chatbot CSS from index.html (lines 2062-2400)."""
src = 'd:/Krishna/Arnavi Machines/index.html'

with open(src, encoding='utf-8') as f:
    lines = f.readlines()

print(f'Total lines before: {len(lines)}')

# The chatbot CSS starts at the broken comment on line 2062 (0-indexed: 2061)
# and ends at line 2400 (0-indexed: 2399) which is a blank line before the real footer comment

# Markers (0-indexed line content)
start_marker = '        /* \u2500\u2500\u2500 FOOTER \u2500\u2500\u2500 */\r\n'   # line 2062 (idx 2061) - broken
end_marker   = '        /* \u2500\u2500\u2500 FOOTER \u2500\u2500\u2500 */\r\n'   # line 2401 (idx 2400) - real footer

# Find first and second occurrence of the footer comment
occurrences = [i for i, ln in enumerate(lines) if '/* \u2500\u2500\u2500 FOOTER \u2500\u2500\u2500 */' in ln]
print(f'Footer comment occurrences at lines: {[i+1 for i in occurrences]}')

if len(occurrences) >= 2:
    first = occurrences[0]   # broken one (2062 -> idx 2061)
    second = occurrences[1]  # real one   (2401 -> idx 2400)
    # Remove lines from first up to (not including) second
    new_lines = lines[:first] + ['\r\n'] + lines[second:]
    print(f'Removing lines {first+1} to {second} ({second-first} lines removed)')
    with open(src, 'w', encoding='utf-8') as f:
        f.writelines(new_lines)
    print(f'Total lines after: {len(new_lines)}')
    # Verify
    checks = ['#chat-window', '#chat-btn', 'chat-bubble', 'chat-header', 'chat-quick-btn']
    remaining = sum(1 for ln in new_lines if any(c in ln for c in checks))
    print(f'Remaining dummy chatbot CSS lines: {remaining}')
    print('Done.' if remaining == 0 else 'WARNING: Some chatbot CSS still present')
else:
    print(f'ERROR: Expected 2 footer comments, found {len(occurrences)}')
    for i in occurrences:
        print(f'  Line {i+1}: {lines[i].strip()[:60]}')
