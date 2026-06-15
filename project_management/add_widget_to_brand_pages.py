"""Add chatbot-widget.js script tag to all 7 manufacturer brand pages."""
import os, glob

WORKSPACE = 'd:/Krishna/Arnavi Machines'
pages = glob.glob(f'{WORKSPACE}/Manufacturer/*/index.html')

WIDGET_TAG = '    <script src="../../js/chatbot-widget.js"></script>\n'

for page in sorted(pages):
    with open(page, encoding='utf-8') as f:
        content = f.read()

    brand = os.path.basename(os.path.dirname(page))

    if 'chatbot-widget.js' in content:
        print(f'{brand}: already has widget')
        continue

    # Insert before </body>
    if '</body>' in content:
        content = content.replace('</body>', WIDGET_TAG + '</body>')
        with open(page, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f'{brand}: widget added OK')
    else:
        print(f'{brand}: WARNING - no </body> found')

print('\nAll manufacturer pages processed.')
