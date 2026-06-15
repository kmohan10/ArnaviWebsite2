"""
clean_chatbot.py — Surgically remove dummy chatbot code from index.html.
Removes three blocks:
  1. CSS block: /* --- AI CHATBOT --- */ ... end of chatbot @media block
  2. HTML block: <!-- AI CHAT BUTTON --> ... </div> (chat-window close)
  3. JS block:   // --- AI CHAT --- ... showToast function start
"""
import re, shutil, os

src = 'd:/Krishna/Arnavi Machines/index.html'
bak = src + '.bak'

with open(src, encoding='utf-8') as f:
    html = f.read()

print(f'Original size: {len(html):,} bytes')

# ── 1. Remove CSS block ───────────────────────────────────────────────────
# Starts at the broken "/* --- FOOTER --- */" comment (which replaced the chatbot header)
# and runs through the chatbot @media rule that ends just before the real footer
# Find: the garbled "/* --- FOOTER --- */\n            position: fixed;" ... through "#chat-window {"
# We'll find by markers

# The CSS block starts at '/* ─── FOOTER ─── */\r\n            position: fixed;'
# and ends just before '        /* ─── FOOTER ─── */\r\n        footer {'
# But since the comment got duplicated, find more precisely:

# Strategy: find lines between the broken comment and the real footer comment
css_start = '        /* \u2500\u2500\u2500 FOOTER \u2500\u2500\u2500 */\r\n            position: fixed;'
css_end   = '\r\n\r\n        /* \u2500\u2500\u2500 FOOTER \u2500\u2500\u2500 */\r\n        footer {'

# Find what's between them
idx_start = html.find(css_start)
idx_end   = html.find(css_end)
print(f'CSS block: chars {idx_start} to {idx_end}')

if idx_start == -1 or idx_end == -1:
    print('ERROR: CSS markers not found')
    # Print nearby content for debugging
    for marker, name in [(css_start[:40], 'start'), (css_end[:40], 'end')]:
        idx = html.find(marker)
        print(f'  {name}: found={idx != -1} at {idx}')
else:
    # Remove from css_start up to (not including) the real footer comment
    html = html[:idx_start] + '\r\n' + html[idx_end + 2:]  # +2 skips the leading \r\n
    print(f'CSS block removed. New size: {len(html):,} bytes')

# ── 2. Remove HTML block ──────────────────────────────────────────────────
html_start = '    <!-- AI CHAT BUTTON -->'
html_end   = '    <!-- PRODUCT MODAL -->'

idx_s = html.find(html_start)
idx_e = html.find(html_end)
print(f'HTML block: chars {idx_s} to {idx_e}')

if idx_s != -1 and idx_e != -1:
    html = html[:idx_s] + '\r\n    ' + html[idx_e:]
    print(f'HTML block removed. New size: {len(html):,} bytes')
else:
    print(f'ERROR: HTML markers not found (start={idx_s}, end={idx_e})')

# ── 3. Remove JS block ────────────────────────────────────────────────────
js_start = '        // \u2500\u2500\u2500 AI CHAT \u2500\u2500\u2500'
js_end   = '        // \u2500\u2500\u2500 TOAST \u2500\u2500\u2500'

idx_s = html.find(js_start)
idx_e = html.find(js_end)
print(f'JS block: chars {idx_s} to {idx_e}')

if idx_s != -1 and idx_e != -1:
    html = html[:idx_s] + '\r\n        ' + html[idx_e:]
    print(f'JS block removed. New size: {len(html):,} bytes')
else:
    print(f'ERROR: JS markers not found (start={idx_s}, end={idx_e})')

# ── 4. Add widget script tag before </body> ───────────────────────────────
widget_tag = '    <script src="js/chatbot-widget.js"></script>\r\n'
if 'chatbot-widget.js' not in html:
    # Insert before the floating WhatsApp link
    whatsapp_anchor = '    <!-- FLOATING WHATSAPP -->'
    idx = html.find(whatsapp_anchor)
    if idx != -1:
        html = html[:idx] + widget_tag + '\r\n    ' + html[idx:]
        print('Widget script tag added.')
    else:
        # Fallback: before </body>
        html = html.replace('</body>', widget_tag + '</body>')
        print('Widget script tag added before </body>.')
else:
    print('Widget script tag already present.')

# ── Save ──────────────────────────────────────────────────────────────────
shutil.copy(src, bak)
with open(src, 'w', encoding='utf-8') as f:
    f.write(html)

print(f'\nDone. Saved to {src}')
print(f'Backup at: {bak}')
print(f'Final size: {len(html):,} bytes')

# Verify no dummy chatbot remains
checks = ['toggleChat', 'getAIReply', 'ARNAVI_SYSTEM_PROMPT', 'chat-badge', '#chat-window']
print('\nVerification:')
for c in checks:
    found = c in html
    print(f'  {c}: {"FOUND (issue!)" if found else "removed OK"}')

print(f'  chatbot-widget.js: {"present OK" if "chatbot-widget.js" in html else "MISSING"}')
