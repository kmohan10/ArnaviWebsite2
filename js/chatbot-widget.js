/**
 * chatbot-widget.js — Arnavi Machines AI Advisor Widget
 * Drop-in widget: adds floating chat button + "Have a Question?" pop-up to any page.
 * Requires poc-chatbot/server.py running on port 8000.
 *
 * Configuration (optional, set before this script):
 *   window.ARNAVI_CHAT_URL = 'http://localhost:8000/chat';  // default
 */
(function () {
  'use strict';

  const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  const CHAT_URL = window.ARNAVI_CHAT_URL || (isLocal ? 'http://localhost:8000/chat' : '/api/chat');
  const WA_URL   = 'https://wa.me/919886099002?text=Hi%2C%20I%20need%20help%20selecting%20a%20machine.';
  const EMAIL_URL = 'mailto:info@arnavimachines.com?subject=Machine%20Enquiry';

  // ── State ─────────────────────────────────────────────────────────────────
  let chatHistory   = [];
  let leadCaptured  = false;
  let leadData      = {};
  let firstMessage  = true;
  let pendingMsg    = '';
  const _optionState = {};

  // ── Inject CSS ────────────────────────────────────────────────────────────
  const css = `
    /* ── Widget root vars ── */
    #arnavi-chat-btn {
      position: fixed; bottom: 28px; right: 28px; z-index: 9999;
      width: 58px; height: 58px; border-radius: 50%;
      background: linear-gradient(135deg, #0D47A1 0%, #1565C0 100%);
      border: none;
      display: flex; align-items: center; justify-content: center;
      font-size: 24px; cursor: pointer;
      box-shadow: 0 4px 20px rgba(13,71,161,0.45), 0 1px 4px rgba(0,0,0,0.2);
      transition: transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.22s;
    }
    #arnavi-chat-btn:hover {
      transform: scale(1.1);
      box-shadow: 0 8px 32px rgba(13,71,161,0.55), 0 2px 8px rgba(0,0,0,0.2);
    }
    #arnavi-chat-btn .ac-badge {
      position: absolute; top: -3px; right: -3px;
      background: #FFC107; color: #0a0a0a;
      font-size: 9px; font-weight: 800; padding: 2px 5px;
      border-radius: 10px; letter-spacing: 0.4px;
      font-family: 'Inter', system-ui, sans-serif;
      box-shadow: 0 1px 4px rgba(0,0,0,0.25);
    }

    /* ── Pop-up Greeting ── */
    #arnavi-popup {
      position: fixed; bottom: 100px; right: 28px; z-index: 9998;
      width: 310px; background: #fff; border-radius: 18px;
      box-shadow: 0 12px 48px rgba(13,71,161,0.16), 0 2px 8px rgba(0,0,0,0.08);
      border: 1px solid rgba(13,71,161,0.1);
      transform: translateY(20px) scale(0.97); opacity: 0;
      transition: transform 0.4s cubic-bezier(0.16,1,0.3,1), opacity 0.35s ease;
      pointer-events: none;
      font-family: 'Inter', system-ui, sans-serif;
    }
    #arnavi-popup.ac-visible { transform: translateY(0) scale(1); opacity: 1; pointer-events: all; }
    #arnavi-popup .ac-popup-hdr {
      background: linear-gradient(135deg, #0D47A1 0%, #1565C0 100%);
      color: #fff; padding: 14px 16px 12px;
      border-radius: 18px 18px 0 0;
      display: flex; align-items: center; gap: 11px;
    }
    #arnavi-popup .ac-popup-hdr .ac-avatar {
      width: 36px; height: 36px; border-radius: 50%;
      background: rgba(255,255,255,0.15);
      border: 1.5px solid rgba(255,255,255,0.25);
      display: flex; align-items: center;
      justify-content: center; font-size: 18px; flex-shrink: 0;
    }
    #arnavi-popup .ac-popup-hdr .ac-title { flex: 1; }
    #arnavi-popup .ac-popup-hdr .ac-title strong {
      display: block; font-size: 13.5px; font-weight: 700; line-height: 1.3;
    }
    #arnavi-popup .ac-popup-hdr .ac-title span {
      font-size: 11px; opacity: 0.7; font-weight: 400;
    }
    #arnavi-popup .ac-popup-hdr button {
      background: rgba(255,255,255,0.15); border: none; color: rgba(255,255,255,0.8);
      font-size: 13px; cursor: pointer; line-height: 1; padding: 4px 6px;
      border-radius: 6px; transition: background 0.15s;
    }
    #arnavi-popup .ac-popup-hdr button:hover { background: rgba(255,255,255,0.25); color: #fff; }
    #arnavi-popup .ac-popup-body { padding: 14px 14px 16px; }
    #arnavi-popup .ac-popup-input {
      width: 100%; border: 1.5px solid #e2e8f0; border-radius: 12px;
      padding: 11px 14px; font-size: 13px; font-family: inherit;
      color: #1e293b; outline: none; transition: border-color 0.2s, box-shadow 0.2s;
      background: #f8fafc; box-sizing: border-box;
    }
    #arnavi-popup .ac-popup-input:focus {
      border-color: #1976D2; background: #fff;
      box-shadow: 0 0 0 3px rgba(25,118,210,0.1);
    }
    #arnavi-popup .ac-popup-foot { display: flex; gap: 8px; margin-top: 10px; }
    #arnavi-popup .ac-popup-ask {
      flex: 1; background: linear-gradient(135deg, #0D47A1, #1565C0); color: #fff; border: none;
      border-radius: 10px; padding: 10px 14px;
      font-size: 13px; font-weight: 600; cursor: pointer;
      font-family: inherit; transition: opacity 0.18s, transform 0.15s;
      letter-spacing: 0.2px;
    }
    #arnavi-popup .ac-popup-ask:hover { opacity: 0.9; transform: translateY(-1px); }
    #arnavi-popup .ac-popup-skip {
      background: none; border: 1.5px solid #e2e8f0; border-radius: 10px;
      color: #94a3b8; font-size: 12px; padding: 10px 12px;
      cursor: pointer; font-family: inherit; transition: all 0.18s; white-space: nowrap;
    }
    #arnavi-popup .ac-popup-skip:hover { border-color: #cbd5e1; color: #64748b; }

    /* ── Chat Window ── */
    #arnavi-chat-win {
      position: fixed; bottom: 100px; right: 28px; z-index: 9997;
      width: 400px; max-height: 620px;
      background: #fff; border-radius: 20px;
      box-shadow: 0 16px 64px rgba(13,71,161,0.18), 0 4px 16px rgba(0,0,0,0.08);
      border: 1px solid rgba(13,71,161,0.08);
      display: none; flex-direction: column; overflow: hidden;
      font-family: 'Inter', system-ui, sans-serif;
    }
    #arnavi-chat-win.ac-open { display: flex; animation: acSlideUp 0.3s cubic-bezier(0.16,1,0.3,1); }
    @keyframes acSlideUp {
      from { opacity: 0; transform: translateY(16px) scale(0.98); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Header */
    .ac-win-hdr {
      background: linear-gradient(135deg, #081521 0%, #0f2942 100%);
      padding: 16px 18px; flex-shrink: 0;
      display: flex; align-items: center; gap: 12px;
    }
    .ac-win-hdr .ac-hdr-avatar {
      width: 40px; height: 40px; border-radius: 50%;
      background: rgba(255,193,7,0.15);
      border: 2px solid rgba(255,193,7,0.4);
      display: flex; align-items: center;
      justify-content: center; font-size: 20px; flex-shrink: 0;
    }
    .ac-win-hdr .ac-hdr-info { flex: 1; }
    .ac-win-hdr .ac-hdr-info strong {
      color: #fff; font-size: 15px; font-weight: 700;
      font-family: 'Montserrat', 'Inter', system-ui, sans-serif; display: block;
      letter-spacing: -0.2px;
    }
    .ac-win-hdr .ac-hdr-info span {
      color: rgba(255,255,255,0.5); font-size: 11.5px; display: flex; align-items: center; gap: 5px;
    }
    .ac-win-hdr .ac-hdr-dot {
      width: 7px; height: 7px; border-radius: 50%; background: #22c55e;
      flex-shrink: 0; animation: acPulse 2.5s infinite;
    }
    @keyframes acPulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.5;transform:scale(0.8)} }
    .ac-win-hdr .ac-hdr-close {
      width: 30px; height: 30px; border-radius: 8px;
      background: rgba(255,255,255,0.1); border: none;
      color: rgba(255,255,255,0.7); font-size: 15px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.15s, color 0.15s; flex-shrink: 0;
    }
    .ac-win-hdr .ac-hdr-close:hover { background: rgba(255,255,255,0.2); color: #fff; }

    /* Messages area */
    .ac-messages {
      flex: 1; overflow-y: auto; padding: 20px 16px 12px;
      display: flex; flex-direction: column; gap: 16px; min-height: 0;
      background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
    }
    .ac-messages::-webkit-scrollbar { width: 4px; }
    .ac-messages::-webkit-scrollbar-track { background: transparent; }
    .ac-messages::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
    .ac-messages::-webkit-scrollbar-thumb:hover { background: #94a3b8; }

    .ac-msg-row { display: flex; align-items: flex-start; gap: 10px; animation: acFadeUp 0.25s ease; }
    .ac-msg-row.ac-user { flex-direction: row-reverse; }
    @keyframes acFadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }

    .ac-msg-avatar {
      width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      font-size: 15px; margin-top: 1px;
    }
    .ac-msg-row.ac-bot  .ac-msg-avatar { background: linear-gradient(135deg,#0D47A1,#1565C0); }
    .ac-msg-row.ac-user .ac-msg-avatar { background: linear-gradient(135deg,#FFC107,#FFB300); }

    .ac-bubble {
      max-width: 80%; padding: 12px 15px; border-radius: 16px;
      font-size: 13.5px; line-height: 1.7; word-break: break-word;
    }
    .ac-msg-row.ac-bot .ac-bubble {
      background: #fff; color: #1e293b;
      border: 1px solid #e8edf2; border-top-left-radius: 4px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
    }
    .ac-msg-row.ac-user .ac-bubble {
      background: linear-gradient(135deg, #0D47A1 0%, #1565C0 100%);
      color: #fff; border-bottom-right-radius: 4px;
      box-shadow: 0 2px 8px rgba(13,71,161,0.3);
    }

    /* Markdown inside bubbles */
    .ac-bubble strong { font-weight: 600; }
    .ac-bubble em { font-style: italic; opacity: 0.85; }
    .ac-bubble ul, .ac-bubble ol { padding-left: 18px; margin: 4px 0; }
    .ac-bubble li { margin-bottom: 1px; }
    .ac-bubble p { margin-bottom: 6px; }
    .ac-bubble p:last-child { margin-bottom: 0; }
    .ac-bubble a { color: #1976D2; text-decoration: none; border-bottom: 1px solid rgba(25,118,210,0.3); }
    .ac-bubble a:hover { border-bottom-color: #1976D2; }
    .ac-msg-row.ac-user .ac-bubble a { color: rgba(255,255,255,0.85); border-bottom-color: rgba(255,255,255,0.4); }
    .ac-bubble h3 { font-size: 14.5px; font-weight: 700; margin: 12px 0 4px; color: #0D47A1; }
    .ac-bubble h4 { font-size: 13.5px; font-weight: 700; margin: 10px 0 4px; color: #334155; }
    .ac-bubble hr { border: 0; border-top: 1px solid #e2e8f0; margin: 8px 0; }
    .ac-bubble table { border-collapse:collapse; width:100%; font-size:12px; margin:6px 0; border-radius:8px; overflow:hidden; }
    .ac-bubble th { background: linear-gradient(135deg,#0D47A1,#1565C0); color:#fff; padding:6px 8px; text-align:left; font-weight:600; }
    .ac-bubble td { padding:5px 8px; border-bottom:1px solid #f1f5f9; vertical-align:top; }
    .ac-bubble tr:last-child td { border-bottom: none; }
    .ac-bubble tr:nth-child(even) td { background:#f8fafc; }
    .ac-bubble code { background:#f1f5f9; padding:1px 5px; border-radius:4px; font-size:12px; color:#334155; }

    /* ── Option buttons — pill style ── */
    .ac-option-btns { display:flex; flex-wrap:wrap; gap:6px; margin:8px 0 2px; }
    .ac-option-btn {
      flex: 1 1 calc(50% - 6px);
      background: #fff;
      border: 1.5px solid #BFDBFE;
      color: #1D4ED8;
      padding: 6px 10px;
      border-radius: 999px;
      font-size: 11.5px; font-weight: 500;
      cursor: pointer; font-family: inherit;
      transition: all 0.18s cubic-bezier(0.4,0,0.2,1);
      line-height: 1.2; text-align: center;
      box-shadow: 0 1px 3px rgba(13,71,161,0.06);
    }
    .ac-option-btn:hover {
      background: linear-gradient(135deg,#EFF6FF,#DBEAFE);
      border-color: #93C5FD; color: #1E40AF;
      transform: translateY(-1px);
      box-shadow: 0 3px 10px rgba(13,71,161,0.12);
    }
    .ac-option-btn.ac-sel {
      background: linear-gradient(135deg,#0D47A1,#1565C0);
      color: #fff; border-color: transparent;
      box-shadow: 0 3px 10px rgba(13,71,161,0.3);
    }
    .ac-option-btn:disabled { opacity: 0.55; cursor: default; transform: none; box-shadow: none; }
    .ac-option-btn.ac-sel:disabled { opacity: 1; }

    /* ── Quick chips ── */
    .ac-chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:10px; }
    .ac-chip {
      background: #EFF6FF; border: 1px solid #BFDBFE; color: #1D4ED8;
      padding: 5px 13px; border-radius: 999px; font-size: 12px; font-weight: 500;
      cursor: pointer; transition: all 0.18s; font-family: inherit; white-space: nowrap;
    }
    .ac-chip:hover { background: #DBEAFE; border-color: #93C5FD; color: #1E40AF; transform: translateY(-1px); }

    /* ── Team CTA — subtle, below message ── */
    .ac-team-cta {
      font-size: 11px; color: #94a3b8; line-height: 1.4;
      margin-top: 4px; padding: 0 2px;
      display: flex; align-items: center; gap: 5px;
    }
    .ac-team-cta::before { content:''; display:block; width:16px; height:1px; background:#e2e8f0; flex-shrink:0; }
    .ac-team-cta a { color: #64748b; font-weight: 500; text-decoration: none; }
    .ac-team-cta a:hover { color: #0D47A1; }

    /* ── Escalation card ── */
    .ac-esc-card {
      background: #F0F9FF; border: 1px solid #BAE6FD;
      border-radius: 12px; padding: 13px 14px; margin-top: 8px;
    }
    .ac-esc-card p { font-size: 12.5px; color: #0c4a6e; margin-bottom: 10px; line-height: 1.5; }
    .ac-esc-btns { display:flex; gap:8px; flex-wrap:wrap; }
    .ac-esc-btn {
      flex:1; min-width:120px; padding:9px 12px; border-radius:10px;
      font-size:12.5px; font-weight:600; font-family:inherit;
      cursor:pointer; text-decoration:none; border:none;
      display:flex; align-items:center; justify-content:center; gap:6px;
      transition:all 0.18s; letter-spacing: 0.2px;
    }
    .ac-esc-btn.ac-email { background:#0D47A1; color:#fff; box-shadow:0 2px 8px rgba(13,71,161,0.25); }
    .ac-esc-btn.ac-wa    { background:#25D366; color:#fff; box-shadow:0 2px 8px rgba(37,211,102,0.25); }
    .ac-esc-btn:hover    { transform: translateY(-1px); filter: brightness(1.08); }

    /* ── Typing indicator ── */
    .ac-typing-row { display:flex; align-items:flex-start; gap:10px; }
    .ac-typing-bbl {
      background:#fff; border:1px solid #e8edf2; border-radius:16px;
      border-top-left-radius:4px; padding:13px 16px;
      display:flex; gap:5px; align-items:center;
      box-shadow:0 2px 8px rgba(0,0,0,0.06);
    }
    .ac-typing-dot {
      width:6px; height:6px; border-radius:50%;
      background: linear-gradient(135deg,#42A5F5,#1976D2);
      animation:acTyping 1.4s ease-in-out infinite;
    }
    .ac-typing-dot:nth-child(2){animation-delay:0.22s}
    .ac-typing-dot:nth-child(3){animation-delay:0.44s}
    @keyframes acTyping { 0%,80%,100%{transform:scale(0.7);opacity:0.4} 40%{transform:scale(1.1);opacity:1} }
    #ac-typing { display:none; padding:0 16px 8px; }
    #ac-typing.ac-show { display:flex; }

    /* ── Input area ── */
    .ac-input-area {
      padding: 12px 14px 10px; flex-shrink: 0;
      background: #fff; border-top: 1px solid #f1f5f9;
      display: flex; align-items: flex-end; gap: 8px;
    }
    .ac-textarea {
      flex: 1; border: 1.5px solid #e2e8f0; border-radius: 12px;
      padding: 10px 14px; font-family: inherit; font-size: 13.5px;
      color: #1e293b; background: #f8fafc; resize: none;
      min-height: 44px; max-height: 110px; outline: none;
      transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
      line-height: 1.5; overflow-y: auto;
    }
    .ac-textarea:focus {
      border-color: #1976D2; background: #fff;
      box-shadow: 0 0 0 3px rgba(25,118,210,0.1);
    }
    .ac-textarea::placeholder { color: #b0bec5; }
    .ac-send-btn {
      width: 44px; height: 44px;
      background: linear-gradient(135deg, #0D47A1 0%, #1565C0 100%);
      border: none; border-radius: 12px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: transform 0.18s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.18s;
      flex-shrink: 0; box-shadow: 0 2px 8px rgba(13,71,161,0.35);
    }
    .ac-send-btn:hover { transform: scale(1.08); box-shadow: 0 4px 14px rgba(13,71,161,0.45); }
    .ac-send-btn:active { transform: scale(0.95); }
    .ac-send-btn svg { width: 17px; height: 17px; fill: #fff; margin-left: 1px; }
    .ac-send-btn:disabled { background: #e2e8f0; cursor: not-allowed; box-shadow: none; transform: none; }
    .ac-disclaimer {
      text-align: center; font-size: 10.5px; color: #b0bec5;
      padding: 2px 0 8px; font-family: inherit; letter-spacing: 0.1px;
    }

    /* ── Lead capture overlay ── */
    #ac-lead-overlay {
      position:absolute; inset:0;
      background: rgba(8,21,33,0.65);
      backdrop-filter: blur(8px) saturate(120%);
      -webkit-backdrop-filter: blur(8px) saturate(120%);
      z-index: 10; display:flex; align-items:center; justify-content:center; padding:20px;
    }
    #ac-lead-overlay.ac-hidden { display:none; }
    .ac-lead-card {
      background:#fff; border-radius:18px; padding:26px 24px;
      width:100%; box-shadow: 0 8px 32px rgba(13,71,161,0.15);
    }
    .ac-lead-card .ac-lead-icon {
      width:48px; height:48px; border-radius:14px;
      background: linear-gradient(135deg,#0D47A1,#1565C0);
      display:flex; align-items:center; justify-content:center;
      font-size:22px; margin-bottom:14px;
    }
    .ac-lead-card h3 {
      font-family:'Montserrat','Inter',system-ui,sans-serif; font-size:17px; font-weight:800;
      color:#0f172a; margin-bottom:5px; letter-spacing:-0.3px;
    }
    .ac-lead-card p { font-size:12.5px; color:#64748b; margin-bottom:18px; line-height:1.55; }
    .ac-lead-field { margin-bottom:12px; }
    .ac-lead-field label {
      display:block; font-size:11px; font-weight:600; color:#64748b;
      margin-bottom:5px; text-transform:uppercase; letter-spacing:0.7px;
    }
    .ac-lead-field input {
      width:100%; border:1.5px solid #e2e8f0; border-radius:10px;
      padding:10px 13px; font-family:inherit; font-size:13px;
      color:#1e293b; outline:none;
      transition:border-color 0.2s, box-shadow 0.2s; background:#f8fafc; box-sizing:border-box;
    }
    .ac-lead-field input:focus {
      border-color:#1976D2; background:#fff;
      box-shadow: 0 0 0 3px rgba(25,118,210,0.1);
    }
    .ac-lead-submit {
      width:100%; background: linear-gradient(135deg,#0D47A1,#1565C0); color:#fff; border:none;
      border-radius:10px; padding:12px; font-family:'Montserrat','Inter',system-ui,sans-serif;
      font-size:13.5px; font-weight:700; cursor:pointer; margin-top:4px;
      transition:opacity 0.18s, transform 0.15s;
      box-shadow: 0 3px 12px rgba(13,71,161,0.3); letter-spacing: 0.2px;
    }
    .ac-lead-submit:hover { opacity: 0.92; transform: translateY(-1px); }
    .ac-lead-skip {
      width:100%; background:none; border:none; color:#94a3b8;
      font-size:12px; margin-top:10px; cursor:pointer;
      font-family:inherit; transition: color 0.18s;
    }
    .ac-lead-skip:hover { color:#64748b; }

    /* ── Mobile ── */
    @media(max-width:480px){
      #arnavi-chat-win { width:calc(100vw - 20px); right:10px; bottom:84px; border-radius:16px; }
      #arnavi-popup    { width:calc(100vw - 20px); right:10px; bottom:84px; }
      #arnavi-chat-btn { bottom:20px; right:16px; }
    }
  `;

  const styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  // ── Build DOM ──────────────────────────────────────────────────────────────
  document.body.insertAdjacentHTML('beforeend', `
    <!-- Arnavi AI Chat Button -->
    <div id="arnavi-chat-btn" title="Chat with our AI advisor" onclick="ArnaviChat.toggle()">
      🤖<span class="ac-badge">AI</span>
    </div>

    <!-- Pop-up Greeting -->
    <div id="arnavi-popup">
      <div class="ac-popup-hdr">
        <div class="ac-avatar">🤖</div>
        <div class="ac-title">
          <strong>Have a Question? Ask me!</strong>
          <span>Arnavi AI Machine Advisor</span>
        </div>
        <button onclick="ArnaviChat.dismissPopup()" title="Dismiss">✕</button>
      </div>
      <div class="ac-popup-body">
        <input id="ac-popup-input" class="ac-popup-input"
          placeholder="Ask about machines, specs, pricing…"
          onkeydown="if(event.key==='Enter'){event.preventDefault();ArnaviChat.popupAsk()}"
        />
        <div class="ac-popup-foot">
          <button class="ac-popup-ask" onclick="ArnaviChat.popupAsk()">Ask Now →</button>
          <button class="ac-popup-skip" onclick="ArnaviChat.dismissPopup()">✕ Dismiss</button>
        </div>
      </div>
    </div>

    <!-- Chat Window -->
    <div id="arnavi-chat-win">
      <!-- Lead capture overlay (inside window) -->
      <div id="ac-lead-overlay" class="ac-hidden">
        <div class="ac-lead-card">
          <div class="ac-lead-icon">🤖</div>
          <h3>Before we continue…</h3>
          <p>Share your details so our team can follow up if needed. Takes 10 seconds.</p>
          <div class="ac-lead-field">
            <label>Your Name *</label>
            <input type="text" id="ac-lc-name" placeholder="Ramesh Kumar" />
          </div>
          <div class="ac-lead-field">
            <label>WhatsApp Number *</label>
            <input type="tel" id="ac-lc-phone" placeholder="+91 98765 43210" />
          </div>
          <div class="ac-lead-field">
            <label>Email Address</label>
            <input type="email" id="ac-lc-email" placeholder="ramesh@company.com" />
          </div>
          <button class="ac-lead-submit" onclick="ArnaviChat.submitLead()">Continue to Chat →</button>
          <button class="ac-lead-skip" onclick="ArnaviChat.skipLead()">Skip for now</button>
        </div>
      </div>

      <!-- Header -->
      <div class="ac-win-hdr">
        <div class="ac-hdr-avatar">🤖</div>
        <div class="ac-hdr-info">
          <strong>Arnavi AI Advisor</strong>
          <span><span class="ac-hdr-dot"></span>KIMLA · HOUFEK Specialist</span>
        </div>
        <button class="ac-hdr-close" onclick="ArnaviChat.toggle()" title="Close">✕</button>
      </div>

      <!-- Messages -->
      <div class="ac-messages" id="ac-messages"></div>

      <!-- Typing indicator -->
      <div id="ac-typing" class="ac-typing-row">
        <div class="ac-msg-avatar" style="background:#0D47A1;font-size:14px">🤖</div>
        <div class="ac-typing-bbl">
          <div class="ac-typing-dot"></div>
          <div class="ac-typing-dot"></div>
          <div class="ac-typing-dot"></div>
        </div>
      </div>

      <!-- Input -->
      <div class="ac-input-area">
        <textarea id="ac-input" class="ac-textarea" rows="1"
          placeholder="Ask about machines, specs, applications…"
          onkeydown="ArnaviChat.handleKey(event)"
          oninput="ArnaviChat.resize(this)">
        </textarea>
        <button class="ac-send-btn" id="ac-send-btn" onclick="ArnaviChat.send()" title="Send">
          <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
      </div>
      <div class="ac-disclaimer">Powered by Claude AI · Arnavi Machines</div>
    </div>
  `);

  // ── Markdown renderer (ported from poc-chatbot) ───────────────────────────
  function renderMd(text, msgId) {
    if (!text) return '';
    text = text.replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Tables
    text = text.replace(/((?:\|.+\|[ \t]*\n?)+)/g, block => {
      const rows = block.trim().split('\n').filter(r => r.trim());
      const data = rows.filter(r => !/^\|[\s\-:]+\|/.test(r));
      if (data.length < 2) return block;
      const cells = (tag, row) =>
        '<tr>' + row.split('|').slice(1,-1).map(c=>`<${tag}>${c.trim()}</${tag}>`).join('') + '</tr>';
      return `\n\n<table><thead>${cells('th',data[0])}</thead><tbody>${data.slice(1).map(r=>cells('td',r)).join('')}</tbody></table>\n\n`;
    });
    // Options
    const totalGroups = (text.match(/\[OPTIONS:/g)||[]).length;
    if (totalGroups > 0) _optionState[msgId] = { totalGroups, selections:{} };
    let gi = 0;
    text = text.replace(/\[OPTIONS:\s*([^\]]+)\]/g, (_, opts) => {
      const idx = gi++;
      const btns = opts.split('|').map(o=>o.trim()).filter(Boolean).map(o =>
        `<button class="ac-option-btn" onclick="ArnaviChat.selectOpt(this,${msgId},${idx},'${o.replace(/'/g,"\\'")}')">${esc(o)}</button>`
      ).join('');
      return `<div class="ac-option-btns" id="ac-og-${msgId}-${idx}">${btns}</div>`;
    });

    // Headings and HR (force empty lines around them for block isolation)
    text = text.replace(/^### (.+)$/gm,'\n\n<h4>$1</h4>\n\n');
    text = text.replace(/^## (.+)$/gm, '\n\n<h3>$1</h3>\n\n');
    text = text.replace(/^\*\*([^*]+)\*\*$/gm, '\n\n<h4>$1</h4>\n\n'); // Standalone bold to heading
    text = text.replace(/^---$/gm, '\n\n<hr>\n\n');
    text = text.replace(/\n{3,}/g, '\n\n');

    // Inline
    text = text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>');
    text = text.replace(/\*(.*?)\*/g,   '<em>$1</em>');
    text = text.replace(/`(.*?)`/g,     '<code>$1</code>');
    text = text.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank">$1</a>');

    // Lists (build as single line to avoid internal <br>)
    const lines = text.split('\n'), out = [];
    let inUl=false, inOl=false, listHtml='';
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i];
      if (/^[-*] /.test(ln)) { 
        if(inOl){out.push(listHtml+'</ol>'); out.push(''); inOl=false; listHtml=''} 
        if(!inUl){out.push(''); inUl=true; listHtml='<ul>'} 
        listHtml += `<li>${ln.replace(/^[-*] /,'')}</li>`; 
      }
      else if (/^\d+\. /.test(ln)) { 
        if(inUl){out.push(listHtml+'</ul>'); out.push(''); inUl=false; listHtml=''} 
        if(!inOl){out.push(''); inOl=true; listHtml='<ol>'} 
        listHtml += `<li>${ln.replace(/^\d+\. /,'')}</li>`; 
      }
      else if (!ln.trim() && (inUl || inOl)) {
         let nextIsList = false;
         for (let j = i + 1; j < lines.length; j++) {
            if (lines[j].trim()) { nextIsList = /^\s*([-*] |\d+\. )/.test(lines[j]); break; }
         }
         if (nextIsList) continue;
         if(inUl){out.push(listHtml+'</ul>'); out.push(''); inUl=false; listHtml=''}
         if(inOl){out.push(listHtml+'</ol>'); out.push(''); inOl=false; listHtml=''}
         out.push(ln);
      }
      else if ((inUl || inOl) && ln.trim()) {
         listHtml = listHtml.replace(/<\/li>$/, '<br>' + ln.replace(/^\s+/, '') + '</li>');
      }
      else { 
        if(inUl){out.push(listHtml+'</ul>'); out.push(''); inUl=false; listHtml=''} 
        if(inOl){out.push(listHtml+'</ol>'); out.push(''); inOl=false; listHtml=''} 
        out.push(ln); 
      }
    }
    if(inUl) out.push(listHtml+'</ul>'); if(inOl) out.push(listHtml+'</ol>');
    text = out.join('\n');

    // Paragraphs
    const paras = text.split(/\n{2,}/);
    text = paras.map(p => {
        p = p.trim();
        if (!p) return '';
        // If it's a block element, do NOT wrap in <p> and do NOT convert internal \n to <br>
        if (/^<(ul|ol|table|h3|h4|hr|div)/i.test(p)) return p;
        return `<p>${p.replace(/\n/g,'<br>')}</p>`;
    }).join('');

    return text;
  }

  function esc(s) {
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // ── Message helpers ────────────────────────────────────────────────────────
  function addBotMsg(html, chips=[], escalate=false) {
    const msgId = Date.now();
    const box   = document.getElementById('ac-messages');
    const row   = document.createElement('div');
    row.className = 'ac-msg-row ac-bot';

    const chipsHtml = chips.length
      ? `<div class="ac-chips">${chips.map(c=>`<button class="ac-chip" onclick="ArnaviChat.quickSend('${c.replace(/'/g,"\\'")}')">${esc(c)}</button>`).join('')}</div>`
      : '';

    const escHtml = escalate ? `
      <div class="ac-esc-card">
        <p>I'd recommend speaking with our product expert for precise advice tailored to your needs.</p>
        <div class="ac-esc-btns">
          <a class="ac-esc-btn ac-email" href="${EMAIL_URL}">✉ Email Us</a>
          <a class="ac-esc-btn ac-wa"    href="${WA_URL}" target="_blank">💬 WhatsApp</a>
        </div>
      </div>` : '';

    row.innerHTML = `
      <div class="ac-msg-avatar">🤖</div>
      <div>
        <div class="ac-bubble">${renderMd(html, msgId)}${chipsHtml}</div>
        <div class="ac-team-cta">Our team is happy to help — <a href="${WA_URL}" target="_blank" rel="noopener">reach us on WhatsApp →</a></div>
        ${escHtml}
      </div>`;
    box.appendChild(row);
    
    // Smart scroll: if message is taller than the view, scroll to its top, else bottom
    setTimeout(() => {
      if (row.offsetHeight > box.clientHeight - 20) {
        row.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        box.scrollTop = box.scrollHeight;
      }
    }, 50);
  }

  function addUserMsg(text) {
    const box = document.getElementById('ac-messages');
    const row = document.createElement('div');
    row.className = 'ac-msg-row ac-user';
    row.innerHTML = `<div class="ac-msg-avatar">👤</div><div class="ac-bubble">${esc(text)}</div>`;
    box.appendChild(row);
    box.scrollTop = box.scrollHeight;
  }

  function setTyping(show) {
    const el = document.getElementById('ac-typing');
    el.classList.toggle('ac-show', show);
    if (show) document.getElementById('ac-messages').scrollTop = 9999;
  }

  function setSendEnabled(on) {
    document.getElementById('ac-send-btn').disabled = !on;
  }

  // ── Lead capture ───────────────────────────────────────────────────────────
  function showLeadOverlay(msg) {
    pendingMsg = msg;
    document.getElementById('ac-lead-overlay').classList.remove('ac-hidden');
    document.getElementById('ac-lc-name').focus();
  }

  // ── API call ───────────────────────────────────────────────────────────────
  async function callAPI(text) {
    setSendEnabled(false);
    setTyping(true);
    chatHistory.push({ role:'user', content:text });
    try {
      const res = await fetch(CHAT_URL, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ messages: chatHistory })
      });
      if (!res.ok) throw new Error(`Server ${res.status}`);
      const data = await res.json();
      setTyping(false);
      chatHistory.push({ role:'assistant', content: data.reply });
      addBotMsg(data.reply, [], data.escalate === true);
    } catch (err) {
      setTyping(false);
      console.error('[ArnaviChat] ACTUAL ERROR:', err, err.stack);
      addBotMsg(
        `I'm having trouble connecting to the AI server. Please ensure \`poc-chatbot/server.py\` is running. Error: ${err.message}`,
        [], true
      );
      console.warn('[ArnaviChat] API error:', err);
    }
    setSendEnabled(true);
    document.getElementById('ac-input').focus();
  }

  // ── Public API (window.ArnaviChat) ────────────────────────────────────────
  window.ArnaviChat = {

    toggle() {
      const win = document.getElementById('arnavi-chat-win');
      win.classList.toggle('ac-open');
      // Hide popup when window opens
      if (win.classList.contains('ac-open')) {
        document.getElementById('arnavi-popup').classList.remove('ac-visible');
        document.getElementById('ac-input').focus();
      }
    },

    dismissPopup() {
      document.getElementById('arnavi-popup').classList.remove('ac-visible');
      sessionStorage.setItem('arnaviPopupSeen', '1');
    },

    popupAsk() {
      const val = document.getElementById('ac-popup-input').value.trim();
      this.dismissPopup();
      const win = document.getElementById('arnavi-chat-win');
      win.classList.add('ac-open');
      if (val) {
        const input = document.getElementById('ac-input');
        input.value = val;
        this.send();
      } else {
        document.getElementById('ac-input').focus();
      }
    },

    handleKey(e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.send(); }
    },

    resize(el) {
      el.style.height = 'auto';
      el.style.height = Math.min(el.scrollHeight, 110) + 'px';
    },

    quickSend(text) {
      document.getElementById('ac-input').value = text;
      this.send();
    },

    selectOpt(btn, msgId, gIdx, value) {
      const grp = document.getElementById(`ac-og-${msgId}-${gIdx}`);
      grp.querySelectorAll('.ac-option-btn').forEach(b => { b.classList.remove('ac-sel'); b.disabled = true; });
      btn.classList.add('ac-sel');
      const state = _optionState[msgId];
      if (!state) { this._submitText(value); return; }
      state.selections[gIdx] = value;
      if (state.totalGroups === 1) { delete _optionState[msgId]; this._submitText(value); return; }
      if (Object.keys(state.selections).length >= state.totalGroups) {
        const combined = Object.entries(state.selections)
          .sort(([a],[b])=>Number(a)-Number(b)).map(([,v])=>v).join(', ');
        delete _optionState[msgId];
        this._submitText(combined);
      }
    },

    _submitText(text) {
      addUserMsg(text);
      callAPI(text);
    },

    send() {
      const input = document.getElementById('ac-input');
      const text  = input.value.trim();
      if (!text) return;
      input.value = '';
      input.style.height = 'auto';
      addUserMsg(text);
      if (firstMessage) {
        firstMessage = false;
        if (!leadCaptured) { showLeadOverlay(text); return; }
      }
      callAPI(text);
    },

    submitLead() {
      const name  = document.getElementById('ac-lc-name').value.trim();
      const phone = document.getElementById('ac-lc-phone').value.trim();
      const email = document.getElementById('ac-lc-email').value.trim();
      const nameEl  = document.getElementById('ac-lc-name');
      const phoneEl = document.getElementById('ac-lc-phone');
      if (!name)  { nameEl.style.borderColor  = '#dc2626'; nameEl.focus();  return; }
      if (!phone) { phoneEl.style.borderColor = '#dc2626'; phoneEl.focus(); return; }
      leadData = { name, phone, email };
      leadCaptured = true;
      chatHistory.push({ role:'user',      content:`[User: ${name}, WhatsApp: ${phone}${email?', Email:'+email:''}]` });
      chatHistory.push({ role:'assistant', content:`Thanks ${name.split(' ')[0]}! I have your details. Let me answer your question now.` });
      document.getElementById('ac-lead-overlay').classList.add('ac-hidden');
      if (pendingMsg) callAPI(pendingMsg);
    },

    skipLead() {
      leadCaptured = true;
      document.getElementById('ac-lead-overlay').classList.add('ac-hidden');
      if (pendingMsg) callAPI(pendingMsg);
    }
  };

  // ── Init ──────────────────────────────────────────────────────────────────
  // Welcome message
  addBotMsg(
    "Hi! I'm Arnavi's AI machine advisor. I can help you find the right **KIMLA** or **HOUFEK** machine for your application, compare specs, or explain technical details.",
    ['What KIMLA machines do you offer?', 'I need a sanding machine', 'Help me choose the right machine']
  );

  // Pop-up: show after 2s unless already seen this session
  if (!sessionStorage.getItem('arnaviPopupSeen')) {
    setTimeout(() => {
      document.getElementById('arnavi-popup').classList.add('ac-visible');
      // Auto-hide after 8s
      setTimeout(() => {
        const popup = document.getElementById('arnavi-popup');
        if (popup.classList.contains('ac-visible')) {
          popup.classList.remove('ac-visible');
        }
      }, 8000);
    }, 2000);
  }

})();
