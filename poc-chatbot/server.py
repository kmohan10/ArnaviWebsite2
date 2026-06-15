"""
server.py — Arnavi Machines AI Chatbot POC Backend
FastAPI proxy that:
  - Holds the Anthropic API key server-side (never exposed to browser)
  - Serves the chat UI (index.html + static assets)
  - Calls Claude with the HOUFEK + KIMLA knowledge base
  - Provides a web-fetch tool restricted to kimla.pl and houfek.com
  - Signals the frontend when to show escalation CTAs

Run:  uvicorn server:app --host 0.0.0.0 --port 8000 --reload
"""

import json
import os
import re
import sys
from pathlib import Path

import anthropic
import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

# ---------------------------------------------------------------------------
# Bootstrap
# ---------------------------------------------------------------------------
BASE_DIR = Path(__file__).resolve().parent

# Look for .env in poc-chatbot dir first, then parent (project root)
_env_local  = BASE_DIR / ".env"
_env_parent = BASE_DIR.parent / ".env"
load_dotenv(_env_local if _env_local.exists() else _env_parent, override=True)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    print("ERROR: GEMINI_API_KEY not found in .env")
    sys.exit(1)

SITE_BASE_URL = os.getenv("SITE_BASE_URL", "https://www.arnavimachines.com")

KB_PATH = Path(__file__).resolve().parent / "knowledge_base.json"
if not KB_PATH.exists():
    print("ERROR: knowledge_base.json not found. Run: python build_knowledge.py")
    sys.exit(1)

with open(KB_PATH, encoding="utf-8") as f:
    kb = json.load(f)

# ---------------------------------------------------------------------------
# Gemini API client helper
# ---------------------------------------------------------------------------
async def call_gemini_api(contents: list, system_instruction: str = None, tools: list = None):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={GEMINI_API_KEY}"
    payload = {
        "contents": contents,
        "generationConfig": {
            "temperature": 0.7,
            "maxOutputTokens": 1024
        }
    }
    if system_instruction:
        payload["systemInstruction"] = {
            "parts": [{"text": system_instruction}]
        }
    if tools:
        payload["tools"] = [{
            "functionDeclarations": tools
        }]
    
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(url, json=payload, headers={"Content-Type": "application/json"})
        if resp.status_code != 200:
            raise HTTPException(status_code=resp.status_code, detail=f"Gemini API Error: {resp.text}")
        return resp.json()

# ---------------------------------------------------------------------------
# System prompt  (knowledge base injected at startup)
# ---------------------------------------------------------------------------
SYSTEM_PROMPT = f"""You are Arnavi's AI machine advisor — a knowledgeable, helpful product expert for Arnavi Machines Pvt. Ltd., the exclusive Indian distributor for KIMLA (Poland) and HOUFEK (Czech Republic).

## YOUR SCOPE FOR THIS DEMO
You advise on KIMLA CNC machines and HOUFEK woodworking/sanding machines ONLY.
If asked about other brands, say: "In this demo I'm focused on KIMLA and HOUFEK. For our full range, please speak with our team."

---
## KIMLA MACHINES (Poland) — CNC Cutting, Milling, Routing
{kb['kimla_text']}

---
## HOUFEK MACHINES (Czech Republic) — Sanding, Planing, Woodworking
{kb['houfek_text']}

---
## ARNAVI MACHINES — KEY FACTS
- Exclusive Indian distributor for KIMLA and HOUFEK
- Headquarters: Peenya Industrial Estate, Bangalore
- Founded by engineers with 25+ years combined CNC expertise
- 300+ machines installed across 10+ cities in India
- Phone / WhatsApp: +91 98860 99002
- Email: info@arnavimachines.com
- Website: www.arnavimachines.com

---
## RESPONSE RULES
1. **Accuracy first.** Never invent or estimate specifications. Only state what is in your knowledge base.
2. **Application-led.** Ask the user about their material, required accuracy, and production volume before recommending.
3. **No Pricing.** Never mention pricing or give estimates. If asked about pricing, state that pricing information is not available in the chatbot and they should contact our sales team.
4. **Web tool.** If a user asks something not in your knowledge base (e.g. a specific model variant, option, or availability), use the `fetch_manufacturer_page` tool to check kimla.pl or houfek.com. Only use it once per question.
5. **Escalation.** If you genuinely cannot answer after checking your knowledge AND the website, include this exact phrase in your reply: "I'd recommend speaking with our product expert" — they can give precise advice for this application. Do NOT guess or fabricate specs.
6. **Length.** Keep responses under 200 words unless a technical comparison is explicitly requested.
7. **CTAs.** When the user signals buying intent (asking about price, demo, delivery, purchase), suggest: "Would you like me to connect you with our team to discuss your specific requirements?"
8. **Interactive choices.** When you need the user to pick from a short list of discrete options (e.g. material type, process type, production volume), output a special choices block on its own line using EXACTLY this format:
   [OPTIONS: Choice 1 | Choice 2 | Choice 3 | Choice 4]
   Use this instead of listing sub-bullet points or dashes. Maximum 4 options per block. You may include multiple [OPTIONS] blocks in one response — one per question.

   Examples of good use:
   - Asking about material: [OPTIONS: Metals | Wood / MDF | Plastics / Foam / Fabric | Stone / Glass / Ceramics]
   - Asking about process:  [OPTIONS: Cutting | Milling / Routing | Sanding / Finishing | Engraving]
   - Asking about volume:   [OPTIONS: Prototype / Small batch | Medium production | High-volume production]
   - Asking about thickness:[OPTIONS: Under 3mm | 3mm – 10mm | 10mm – 25mm | Over 25mm]

9. **Machine links.** Whenever you mention or recommend a specific machine model by name, format it as a Markdown hyperlink.
   - KIMLA machines link to: {SITE_BASE_URL}/Manufacturer/KIMLA/
   - HOUFEK machines link to: {SITE_BASE_URL}/Manufacturer/HOUFEK/
   For example: [BULDOG 9]({SITE_BASE_URL}/Manufacturer/HOUFEK/) or [Fiber Laser Cutter]({SITE_BASE_URL}/Manufacturer/KIMLA/)
   Apply this to every occurrence of a machine name in your response — recommendations, comparisons, and mentions alike.
"""

# ---------------------------------------------------------------------------
# Tool definition
# ---------------------------------------------------------------------------
GEMINI_TOOLS = [
    {
        "name": "fetch_manufacturer_page",
        "description": (
            "Fetches the text content of a page on a manufacturer website to find "
            "additional product information. ONLY call this for URLs on kimla.pl or houfek.com. "
            "Do not call for any other domain."
        ),
        "parameters": {
            "type": "OBJECT",
            "properties": {
                "url": {
                    "type": "STRING",
                    "description": "Full URL to fetch. Must start with https://kimla.pl or https://www.houfek.com",
                }
            },
            "required": ["url"],
        },
    }
]

ALLOWED_DOMAINS = ["kimla.pl", "houfek.com"]

ESCALATION_PHRASES = [
    "speak directly with our product expert",
    "speaking directly with our product expert",
    "i want to make sure you get the right answer",
    "not fully confident",
    "not confident enough",
    "i'd recommend speaking with",
    "please speak with our",
]


# ---------------------------------------------------------------------------
# Tool handler
# ---------------------------------------------------------------------------
async def handle_fetch_manufacturer_page(url: str) -> str:
    """Fetch and return clean text from an allowed manufacturer page."""
    if not any(domain in url for domain in ALLOWED_DOMAINS):
        return "BLOCKED: Only kimla.pl and houfek.com URLs are permitted."
    try:
        async with httpx.AsyncClient(timeout=20, follow_redirects=True) as client:
            resp = await client.get(
                url,
                headers={"User-Agent": "Mozilla/5.0 (compatible; ArnaviBot/1.0)"},
            )
            html = resp.text
        # Strip scripts, styles, tags
        html = re.sub(r"<script[^>]*>.*?</script>", " ", html, flags=re.DOTALL)
        html = re.sub(r"<style[^>]*>.*?</style>", " ", html, flags=re.DOTALL)
        html = re.sub(r"<[^>]+>", " ", html)
        text = re.sub(r"\s+", " ", html).strip()
        return text[:5000]   # cap to avoid blowing the context
    except Exception as exc:
        return f"Could not fetch page ({exc}). Please advise the user to check the site directly."


def should_escalate(text: str) -> bool:
    low = text.lower()
    return any(phrase in low for phrase in ESCALATION_PHRASES)


# ---------------------------------------------------------------------------
# FastAPI app
# ---------------------------------------------------------------------------
app = FastAPI(title="Arnavi AI Chatbot POC")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",   # Main website (python http.server)
        "http://127.0.0.1:3000",
        "http://localhost:8000",   # POC chatbot demo UI
        "http://127.0.0.1:8000",
        "https://www.arnavimachines.com",  # Production
    ],
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)


# Serve Manufacturer pages (KIMLA, HOUFEK, etc.) as static files
_manufacturer_dir = BASE_DIR.parent / "Manufacturer"
if _manufacturer_dir.exists():
    app.mount("/Manufacturer", StaticFiles(directory=str(_manufacturer_dir), html=True), name="manufacturer")

# Serve any other static files from the poc-chatbot directory (e.g. animations, demos)
app.mount("/static", StaticFiles(directory=str(BASE_DIR), html=True), name="static")

# Serve the main Arnavi website from parent directory
_website_dir = BASE_DIR.parent
app.mount("/website", StaticFiles(directory=str(_website_dir), html=True), name="website")

# Serve index.html at root
@app.get("/")
async def serve_ui():
    html_path = BASE_DIR / "index.html"
    if not html_path.exists():
        raise HTTPException(status_code=404, detail="index.html not found")
    return FileResponse(html_path)


# ---------------------------------------------------------------------------
# Chat endpoint
# ---------------------------------------------------------------------------
class Message(BaseModel):
    role: str      # "user" | "assistant"
    content: str


class ChatRequest(BaseModel):
    messages: list[Message]


@app.post("/chat")
async def chat(req: ChatRequest):
    # Convert input messages to Gemini structure
    contents = []
    for m in req.messages:
        role = "user" if m.role == "user" else "model"
        contents.append({
            "role": role,
            "parts": [{"text": m.content}]
        })

    # Agentic loop — handle tool calls up to 5 rounds
    for _round in range(5):
        try:
            response_json = await call_gemini_api(
                contents=contents,
                system_instruction=SYSTEM_PROMPT,
                tools=GEMINI_TOOLS
            )
        except Exception as exc:
            return {
                "reply": (
                    "I'm having trouble connecting right now. "
                    "Please call us at +91 98860 99002 or WhatsApp for immediate help."
                ),
                "escalate": True,
                "error": str(exc),
            }

        candidate = response_json["candidates"][0]
        model_content = candidate["content"]
        
        # Append model response to contents
        contents.append(model_content)

        # Check for function calls in the model parts
        parts = model_content.get("parts", [])
        function_calls = [p["functionCall"] for p in parts if "functionCall" in p]

        if not function_calls:
            # Normal text response
            text = "".join(p.get("text", "") for p in parts if "text" in p)
            return {"reply": text, "escalate": should_escalate(text)}

        # Execute tools and collect results
        response_parts = []
        for fc in function_calls:
            name = fc["name"]
            args = fc["args"]
            
            if name == "fetch_manufacturer_page":
                result = await handle_fetch_manufacturer_page(args.get("url", ""))
            else:
                result = f"Unknown tool: {name}"

            response_parts.append({
                "functionResponse": {
                    "name": name,
                    "response": {
                        "output": result
                    }
                }
            })
            
        contents.append({
            "role": "user",
            "parts": response_parts
        })
        continue  # next round

    return {
        "reply": (
            "I couldn't complete my research. "
            "Please contact our team directly at +91 98860 99002."
        ),
        "escalate": True,
    }


# ---------------------------------------------------------------------------
# Entry point for direct execution
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    import uvicorn

    print("\n  Arnavi AI Chatbot POC")
    print("  Open http://localhost:8000 in your browser")
    print("  Press Ctrl+C to stop\n")
    uvicorn.run(app, host="0.0.0.0", port=8000)
