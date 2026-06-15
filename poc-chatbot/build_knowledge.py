"""
build_knowledge.py
Extracts and structures the knowledge base for the Arnavi POC chatbot.

Sources:
  - HOUFEK: ../Manufacturer/HOUFEK/Houfek Catalogue 2025 English.pdf
  - KIMLA:  ../project_management/machines.json  (scraped from kimla.pl)

Output: knowledge_base.json
"""

import json
import os
import sys

# ---------------------------------------------------------------------------
# Paths (relative to this script's directory)
# ---------------------------------------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
HOUFEK_PDF = os.path.join(BASE_DIR, "..", "Manufacturer", "HOUFEK", "Houfek Catalogue 2025 English.pdf")
MACHINES_JSON = os.path.join(BASE_DIR, "..", "project_management", "machines.json")
OUTPUT_PATH = os.path.join(BASE_DIR, "knowledge_base.json")


def extract_houfek_text() -> str:
    """Extract all readable text from the Houfek catalogue PDF."""
    try:
        import fitz  # PyMuPDF
    except ImportError:
        print("ERROR: PyMuPDF not installed. Run: pip install PyMuPDF")
        sys.exit(1)

    if not os.path.exists(HOUFEK_PDF):
        print(f"ERROR: Houfek PDF not found at {HOUFEK_PDF}")
        sys.exit(1)

    doc = fitz.open(HOUFEK_PDF)
    sections = []

    # Pages 1-3 are image-only (cover/intro) — skip them
    for i in range(len(doc)):
        text = doc[i].get_text().strip()
        if len(text) > 30:          # skip near-empty pages
            sections.append(text)

    raw = "\n\n".join(sections)

    # Clean up encoding artefacts from the PDF
    raw = raw.replace("�", "-").replace("–", "-").replace("—", "-")

    return raw.strip()


def extract_kimla_text() -> str:
    """Build structured text from KIMLA entries in machines.json."""
    if not os.path.exists(MACHINES_JSON):
        print(f"ERROR: machines.json not found at {MACHINES_JSON}")
        sys.exit(1)

    with open(MACHINES_JSON, encoding="utf-8") as f:
        db = json.load(f)

    kimla = {k: v for k, v in db.items() if v.get("brand") == "KIMLA"}
    lines = []

    for machine_id, m in kimla.items():
        lines.append(f"\n### {m.get('label', machine_id)}")

        if m.get("subtitle"):
            lines.append(f"*{m['subtitle']}*")

        if m.get("overview"):
            lines.append(m["overview"])

        if m.get("specs"):
            lines.append("**Key Specifications:**")
            for spec in m["specs"]:
                if len(spec) >= 2 and spec[0] and spec[1]:
                    lines.append(f"- {spec[0]}: {spec[1]}")

        if m.get("features"):
            feature_titles = [f.get("title", "") for f in m["features"] if f.get("title")]
            if feature_titles:
                lines.append(f"**Features:** {', '.join(feature_titles)}")

        if m.get("tags"):
            lines.append(f"**Applications:** {', '.join(m['tags'])}")

    return "\n".join(lines).strip()


def main():
    print("=" * 55)
    print("  Arnavi POC — Knowledge Base Builder")
    print("=" * 55)

    print("\n[1/2] Extracting HOUFEK catalogue (PDF)...")
    houfek_text = extract_houfek_text()
    print(f"      OK  {len(houfek_text):,} characters extracted")

    print("\n[2/2] Extracting KIMLA machine data (machines.json)...")
    kimla_text = extract_kimla_text()
    print(f"      OK  {len(kimla_text):,} characters extracted")

    kb = {
        "kimla_text": kimla_text,
        "houfek_text": houfek_text,
    }

    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(kb, f, ensure_ascii=False, indent=2)

    print(f"\nDONE  Knowledge base saved -> {OUTPUT_PATH}")
    print(f"    Total size: {(len(kimla_text) + len(houfek_text)):,} characters\n")


if __name__ == "__main__":
    main()
