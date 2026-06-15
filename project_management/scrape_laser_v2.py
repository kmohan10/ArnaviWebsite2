"""
scrape_laser_v2.py
==================
Targeted scraper for Kimla Fiber Laser Cutter page.
- Downloads hero image + FlashCut 1530 and PowerCut 2040 configuration images
- Downloads a curated selection of gallery photos
- Updates machines.json with proper data
"""

import os
import sys
import json
import re
import urllib.request
from dotenv import load_dotenv

# Force UTF-8 output
sys.stdout.reconfigure(encoding='utf-8')

# Load environment variables
load_dotenv(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), '.env'))

GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY') or os.getenv('GEMINI_API_KEY')
WORKSPACE_DIR = 'D:/Krishna/Arnavi Machines'
MASTER_DB_PATH = os.path.join(WORKSPACE_DIR, 'project_management/machines.json')
OUT_IMG_DIR = os.path.join(WORKSPACE_DIR, 'Manufacturer/KIMLA/img')
os.makedirs(OUT_IMG_DIR, exist_ok=True)

BASE_URL = 'https://www.kimla.pl'

# ---- Key images to download ----

# Hero image for the machine listing page
HERO_IMAGE = '/uploads/machine_offers/p/17-laser-fiber-1530.jpg'

# Configuration thumbnail images (per-article)
CONFIGURATION_IMAGES = [
    {
        'thumb': '/uploads/conf/17/thumb/1-laser-1530big.jpg',
        'large': '/uploads/conf/17/1-laser-1530big.jpg',
        'local_name': 'kimla_laser_flashcut_1530.jpg',
        'title': 'FlashCut 1530',
        'is_pilot': True,  # pilot machine
    },
    {
        'thumb': '/uploads/conf/17/thumb/2-laser-2040big.jpg',
        'large': '/uploads/conf/17/2-laser-2040big.jpg',
        'local_name': 'kimla_laser_powercut_2040.jpg',
        'title': 'PowerCut 2040',
        'is_pilot': True,  # pilot machine
    },
    {
        'thumb': '/uploads/conf/17/thumb/3-laser-2060big.jpg',
        'large': '/uploads/conf/17/3-laser-2060big.jpg',
        'local_name': 'kimla_laser_powercut_2060.jpg',
        'title': 'PowerCut 2060',
    },
    {
        'thumb': '/uploads/conf/17/thumb/4-prod_206_L.jpg',
        'large': '/uploads/conf/17/4-prod_206_L.jpg',
        'local_name': 'kimla_laser_lf20100.jpg',
        'title': 'Laser Fiber LF20100',
    },
    {
        'thumb': '/uploads/conf/17/thumb/5-LFcompact.png',
        'large': '/uploads/conf/17/5-LFcompact.png',
        'local_name': 'kimla_laser_compact_lf1530.png',
        'title': 'Laser Compact LF1530',
    },
]

# Gallery images (curated selection from /uploads/gallery/28/)
GALLERY_IMAGES = [
    '/uploads/gallery/28/wnetrze-lasera-28-2.jpg',
    '/uploads/gallery/28/ciecie-profili-28-4.jpg',
    '/uploads/gallery/28/glowica-28-20.jpg',
    '/uploads/gallery/28/stol-roboczy-28-14.jpg',
    '/uploads/gallery/28/wycinarka-laserowa-28-9.jpg',
    '/uploads/gallery/28/glowica-laserowa-28-11.jpg',
]

def download_file(url, local_path, skip_if_exists=True):
    """Download a file from URL to local_path."""
    if skip_if_exists and os.path.exists(local_path):
        size = os.path.getsize(local_path)
        if size > 10000:  # > 10KB means it's real
            print(f'  Already exists, skipping: {os.path.basename(local_path)} ({size:,} bytes)')
            return True

    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://kimla.pl/en/machines/laser-fiber-cutter',
        'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
    }
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=30) as resp:
            data = resp.read()
        with open(local_path, 'wb') as f:
            f.write(data)
        print(f'  Downloaded: {os.path.basename(local_path)} ({len(data):,} bytes)')
        return True
    except Exception as e:
        print(f'  FAILED: {url} → {e}')
        return False

def main():
    print('=' * 60)
    print('Kimla Fiber Laser Cutter - Image Download v2')
    print('=' * 60)

    # --- Download hero image ---
    print('\n[1] Downloading hero image...')
    hero_url = BASE_URL + HERO_IMAGE
    hero_local = os.path.join(OUT_IMG_DIR, 'kimla_laser_hero.jpg')
    hero_ok = download_file(hero_url, hero_local)
    hero_db_path = 'img/kimla_laser_hero.jpg' if hero_ok else 'img/kimla_laser_1.png'

    # --- Download configuration images ---
    print('\n[2] Downloading configuration images...')
    config_db_paths = []
    pilot_images = []

    for cfg in CONFIGURATION_IMAGES:
        local_path = os.path.join(OUT_IMG_DIR, cfg['local_name'])
        # Try large image first, fall back to thumb
        ok = download_file(BASE_URL + cfg['large'], local_path)
        if not ok:
            ok = download_file(BASE_URL + cfg['thumb'], local_path)

        if ok:
            db_path = f"img/{cfg['local_name']}"
            config_db_paths.append(db_path)
            if cfg.get('is_pilot'):
                pilot_images.append(db_path)
            print(f"    -> Saved as {db_path}")

    # --- Download gallery images ---
    print('\n[3] Downloading gallery images...')
    gallery_db_paths = []

    for gal_path in GALLERY_IMAGES:
        filename = 'kimla_laser_gal_' + os.path.basename(gal_path)
        local_path = os.path.join(OUT_IMG_DIR, filename)
        ok = download_file(BASE_URL + gal_path, local_path)
        if ok:
            gallery_db_paths.append(f'img/{filename}')

    # Combine all images: hero + configs + gallery
    all_gallery = [hero_db_path] + config_db_paths + gallery_db_paths

    print(f'\n[Summary]')
    print(f'  Hero image: {hero_db_path}')
    print(f'  Config images: {len(config_db_paths)}')
    print(f'  Gallery images: {len(gallery_db_paths)}')
    print(f'  Total gallery entries: {len(all_gallery)}')

    # --- Update machines.json ---
    print(f'\n[4] Updating machines.json...')
    with open(MASTER_DB_PATH, 'r', encoding='utf-8') as f:
        db = json.load(f)

    if 'laser' not in db:
        print("ERROR: 'laser' key not found in machines.json")
        return

    laser = db['laser']

    # Set the main card image to hero
    laser['img'] = hero_db_path

    # Set gallery to all images
    laser['gallery'] = all_gallery

    # Save
    with open(MASTER_DB_PATH, 'w', encoding='utf-8') as f:
        json.dump(db, f, indent=4, ensure_ascii=False)

    print(f'  machines.json updated with:')
    print(f'    img: {laser["img"]}')
    print(f'    gallery: {len(laser["gallery"])} images')

    print('\n[5] Rebuilding machines-data.js...')
    import subprocess
    result = subprocess.run(
        ['python', 'project_management/build_db.py'],
        cwd=WORKSPACE_DIR,
        capture_output=True, text=True, encoding='utf-8'
    )
    if result.returncode == 0:
        print('  build_db.py completed successfully!')
        if result.stdout:
            print(result.stdout)
    else:
        print(f'  build_db.py failed: {result.stderr}')

    print('\nDone! Verify at http://localhost:3000')


if __name__ == '__main__':
    main()
