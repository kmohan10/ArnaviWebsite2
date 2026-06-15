import json, os, sys
sys.stdout.reconfigure(encoding='utf-8')

db = json.load(open('project_management/machines.json', encoding='utf-8'))
print(f'Total machines: {len(db)}')
print()

for mid, m in db.items():
    brand_folder = 'CASADEI_INDUSTRIA' if m['brand'] == 'CASADEI-INDUSTRIA' else m['brand']
    img_path = os.path.join('Manufacturer', brand_folder, m['img'])
    img_ok = 'OK  ' if os.path.exists(img_path) else 'MISS'
    gallery_count = len(m.get('gallery', []))
    specs_count = len(m.get('specs', []))
    features_count = len(m.get('features', []))
    has_overview = 'Y' if m.get('overview') else 'N'
    print(f"{mid:25s} | {m['brand']:20s} | img={img_ok} | gal={gallery_count:2d} | specs={specs_count:2d} | ft={features_count} | ov={has_overview} | {m['name']}")
