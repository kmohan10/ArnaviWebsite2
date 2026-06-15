import json
import os
import re
import sys
from pathlib import Path

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ---------------------------------------------------------------------------
# Bootstrap
# ---------------------------------------------------------------------------
BASE_DIR = Path(__file__).resolve().parent

# Load environment variables (useful for local development)
_env_local  = BASE_DIR / ".env"
_env_parent = BASE_DIR.parent / ".env"
_env_poc    = BASE_DIR.parent / "poc-chatbot" / ".env"
load_dotenv(_env_local if _env_local.exists() else (_env_parent if _env_parent.exists() else _env_poc), override=True)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    print("WARNING: GEMINI_API_KEY environment variable is not set yet.")

SITE_BASE_URL = os.getenv("SITE_BASE_URL", "https://www.arnavimachines.com")

# Locate knowledge base
KB_PATH_API = BASE_DIR / "knowledge_base.json"
KB_PATH_POC = BASE_DIR.parent / "poc-chatbot" / "knowledge_base.json"
KB_PATH = KB_PATH_API if KB_PATH_API.exists() else KB_PATH_POC

if not KB_PATH.exists():
    print(f"ERROR: knowledge_base.json not found at {KB_PATH}")
    kb = {"kimla_text": "Knowledge base not loaded.", "houfek_text": "Knowledge base not loaded."}
else:
    with open(KB_PATH, encoding="utf-8") as f:
        kb = json.load(f)

# ---------------------------------------------------------------------------
# Gemini API client helper
# ---------------------------------------------------------------------------
async def call_gemini_api(contents: list, system_instruction: str = None, tools: list = None):
    api_key = os.getenv("GEMINI_API_KEY") or GEMINI_API_KEY
    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="GEMINI_API_KEY is not configured in Vercel project environment variables."
        )
    
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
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
# System prompt
# ---------------------------------------------------------------------------
SYSTEM_PROMPT = f"""You are Arnavi's AI machine advisor — a knowledgeable, helpful product expert for Arnavi Machines Pvt. Ltd., the exclusive Indian distributor for KIMLA (Poland) and HOUFEK (Czech Republic).

## YOUR SCOPE FOR THIS DEMO
You advise on KIMLA CNC machines and HOUFEK woodworking/sanding machines ONLY.
If asked about other brands, say: "In this demo I'm focused on KIMLA and HOUFEK. For our full range, please speak with our team."

---
## KIMLA MACHINES (Poland) — CNC Cutting, Milling, Routing
{kb.get('kimla_text', '')}

---
## HOUFEK MACHINES (Czech Republic) — Sanding, Planing, Woodworking
{kb.get('houfek_text', '')}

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
        html = re.sub(r"<script[^>]*>.*?</script>", " ", html, flags=re.DOTALL)
        html = re.sub(r"<style[^>]*>.*?</style>", " ", html, flags=re.DOTALL)
        html = re.sub(r"<[^>]+>", " ", html)
        text = re.sub(r"\s+", " ", html).strip()
        return text[:5000]
    except Exception as exc:
        return f"Could not fetch page ({exc}). Please advise the user to check the site directly."

def should_escalate(text: str) -> bool:
    low = text.lower()
    return any(phrase in low for phrase in ESCALATION_PHRASES)

# ---------------------------------------------------------------------------
# FastAPI app setup for Vercel
# ---------------------------------------------------------------------------
app = FastAPI(title="Arnavi AI Chatbot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins on production serverless function
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    role: str      # "user" | "assistant"
    content: str

class ChatRequest(BaseModel):
    messages: list[Message]

@app.post("/api/chat")
@app.post("/chat")
@app.post("/")
async def chat(req: ChatRequest):
    if not (os.getenv("GEMINI_API_KEY") or GEMINI_API_KEY):
        return {
            "reply": "I'm having trouble connecting to Gemini. The server's `GEMINI_API_KEY` environment variable has not been configured in the Vercel Dashboard project settings.",
            "escalate": True
        }

    contents = []
    for m in req.messages:
        role = "user" if m.role == "user" else "model"
        contents.append({
            "role": role,
            "parts": [{"text": m.content}]
        })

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
        
        contents.append(model_content)

        parts = model_content.get("parts", [])
        function_calls = [p["functionCall"] for p in parts if "functionCall" in p]

        if not function_calls:
            text = "".join(p.get("text", "") for p in parts if "text" in p)
            return {"reply": text, "escalate": should_escalate(text)}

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
        continue

    return {
        "reply": (
            "I couldn't complete my research. "
            "Please contact our team directly at +91 98860 99002."
        ),
        "escalate": True,
    }
