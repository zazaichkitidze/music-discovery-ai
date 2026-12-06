/*!
 * GreenWave AI — extras v2
 * 1) მთავარი ტექსტის ჩარჩოში ლამაზად ჩასმა
 * 2) პროფესიონალური ლოგო (ჰედერი + favicon)
 * 3) განწყობის ბარათების ახალი ხატულები
 * 4) ხმოვანი შეყვანა (Web Speech API)
 * 5) ყურსასმენიანი გიდი გოგონა, რომელიც ყველა გვერდზე გვიმეორებს და მიგვითითებს
 *
 * ფაილი თვითკმარია: მხოლოდ index.html-ის ბოლოს უნდა იყოს ჩართული:
 *   <script src="greenwave-extras.js" defer></script>
 */
(function () {
  'use strict';
  if (window.__gwExtrasV2) return;
  window.__gwExtrasV2 = true;

  /* ------------------------------------------------------------------ *
   *  პარამეტრები — აქ შეგიძლია სწრაფად შეცვალო
   * ------------------------------------------------------------------ */
  var CFG = {
    speechLang: 'ka-GE',      // ხმის ამოცნობის ენა (ka-GE ან en-US)
    autoSubmit: true,         // ხმის დასრულების შემდეგ ავტომატურად გაიგზავნოს
    autoSubmitDelay: 1000,    // რამდენი ms-ის შემდეგ
    mascot: true,             // გოგონას ჩართვა/გამორთვა
    mascotAutoHideMs: 16000   // რჩევის ბუშტი რამდენ ხანს დარჩეს
  };

  /* ------------------------------------------------------------------ *
   *  დამხმარე ფუნქციები
   * ------------------------------------------------------------------ */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function norm(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  function ownText(el) {
    var t = '';
    for (var i = 0; i < el.childNodes.length; i++) {
      if (el.childNodes[i].nodeType === 3) t += el.childNodes[i].nodeValue;
    }
    return norm(t);
  }
  function visible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    var cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
  }
  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { return null; }
    return null;
  }
  function debounce(fn, ms) {
    var t;
    return function () { clearTimeout(t); t = setTimeout(fn, ms); };
  }
  /* ყველაზე შიდა ელემენტი, რომლის ტექსტი ემთხვევა */
  function findLeaf(re, sel) {
    var list = $$(sel || 'button,a,[role="button"],h1,h2,h3,h4,h5,label,span,p,div,li').filter(function (el) {
      var t = norm(el.textContent);
      return t.length < 90 && re.test(t) && visible(el);
    });
    return list.filter(function (el) {
      return !list.some(function (o) { return o !== el && el.contains(o); });
    })[0] || null;
  }
  function clickable(el) {
    return el ? (el.closest('button,a,[role="button"]') || el) : null;
  }

  /* ------------------------------------------------------------------ *
   *  SVG-ები
   * ------------------------------------------------------------------ */
  var LOGO_SVG =
    '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<defs><linearGradient id="gwLg" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#3bf7b8"/><stop offset="1" stop-color="#0d9dc0"/></linearGradient></defs>' +
    '<rect width="48" height="48" rx="14" fill="url(#gwLg)"/>' +
    '<path d="M11.5 27v-3.5a12.5 12.5 0 0 1 25 0V27" fill="none" stroke="#04140f" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="8" y="25.5" width="7" height="12" rx="3.5" fill="#04140f"/>' +
    '<rect x="33" y="25.5" width="7" height="12" rx="3.5" fill="#04140f"/>' +
    '<g stroke="#04140f" stroke-width="3" stroke-linecap="round">' +
    '<path d="M19.5 29v4"/><path d="M24 22.5v15"/><path d="M28.5 26.5v7"/></g></svg>';

  var ICONS = {
    focus:
      '<svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">' +
      '<circle cx="14" cy="14" r="11" stroke="#0f9d6e" stroke-width="2" opacity=".35"/>' +
      '<circle cx="14" cy="14" r="7.2" stroke="#0f9d6e" stroke-width="2" opacity=".65"/>' +
      '<circle cx="14" cy="14" r="3.2" fill="#0f9d6e"/>' +
      '<path d="M14 2.5v3M14 22.5v3M2.5 14h3M22.5 14h3" stroke="#0f9d6e" stroke-width="2" stroke-linecap="round"/></svg>',
    energetic:
      '<svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">' +
      '<path d="M16.5 2.5 6 16h6.2L10.6 25.5 22 11.3h-6.4z" fill="#12a76f" stroke="#0b7a52" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M4 8 6.5 9.5M3 13h2.5M23 6l-2 2M24.5 18l-2.3-.8" stroke="#0b7a52" stroke-width="1.8" stroke-linecap="round"/></svg>',
    calm:
      '<svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">' +
      '<path d="M22.5 17.2A10 10 0 1 1 10.8 5.5a8.2 8.2 0 0 0 11.7 11.7z" fill="#3b82f6" stroke="#1e56c4" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M20.5 4v4M18.5 6h4" stroke="#1e56c4" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M3 23c2-1.7 3.9-1.7 5.9 0s3.9 1.7 5.9 0" stroke="#1e56c4" stroke-width="1.8" stroke-linecap="round" opacity=".6"/></svg>',
    nostalgic:
      '<svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">' +
      '<circle cx="13" cy="15" r="10.5" fill="#d97706" stroke="#92400e" stroke-width="1.4"/>' +
      '<circle cx="13" cy="15" r="7.4" stroke="#fde68a" stroke-width="1" opacity=".55"/>' +
      '<circle cx="13" cy="15" r="4.2" stroke="#fde68a" stroke-width="1" opacity=".55"/>' +
      '<circle cx="13" cy="15" r="2.6" fill="#fde68a"/><circle cx="13" cy="15" r=".9" fill="#92400e"/>' +
      '<path d="M22.5 2.5v5M20 5h5" stroke="#d97706" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  var MIC_SVG =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';

  var MASCOT_SVG =
    '<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<g class="gw-m-body">' +
      '<path d="M52 226c0-44 14-70 48-70s48 26 48 70z" fill="#2f9e92" stroke="#3a2a4a" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="80" y="142" width="40" height="20" rx="10" fill="#2b8a80" stroke="#3a2a4a" stroke-width="3"/>' +
      '<path d="M100 178l4.2 8.6 9.4 1.3-6.8 6.6 1.7 9.4-8.5-4.5-8.5 4.5 1.7-9.4-6.8-6.6 9.4-1.3z" fill="#f5b841" stroke="#c98a14" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<circle cx="84" cy="214" r="9" fill="#fcdcb8" stroke="#3a2a4a" stroke-width="3"/>' +
      '<circle cx="116" cy="214" r="9" fill="#fcdcb8" stroke="#3a2a4a" stroke-width="3"/>' +
    '</g>' +
    '<g class="gw-m-head">' +
      '<path d="M36 104c-4 38 6 70 22 82h84c16-12 26-44 22-82 0-46-30-72-64-72s-60 26-64 72z" fill="#5a1f3a" stroke="#3a1f33" stroke-width="3"/>' +
      '<ellipse cx="100" cy="102" rx="45" ry="43" fill="#fcdcb8" stroke="#3a1f33" stroke-width="3"/>' +
      '<path d="M54 96c6-34 38-50 76-36 14 6 20 20 16 36-12-22-36-28-60-20-12 4-22 12-32 20z" fill="#7a2e4d" stroke="#3a1f33" stroke-width="3" stroke-linejoin="round"/>' +
      '<g class="gw-m-eyes">' +
        '<ellipse cx="82" cy="108" rx="7.5" ry="9" fill="#4a1f3a"/><circle cx="84.5" cy="104" r="2.6" fill="#fff"/>' +
        '<ellipse cx="118" cy="108" rx="7.5" ry="9" fill="#4a1f3a"/><circle cx="120.5" cy="104" r="2.6" fill="#fff"/>' +
      '</g>' +
      '<ellipse cx="68" cy="124" rx="8" ry="5.5" fill="#f08a8a" opacity=".85"/>' +
      '<ellipse cx="132" cy="124" rx="8" ry="5.5" fill="#f08a8a" opacity=".85"/>' +
      '<path class="gw-m-mouth" d="M91 126q9 8 18 0" fill="none" stroke="#a23b52" stroke-width="3" stroke-linecap="round"/>' +
      '<g class="gw-m-phones">' +
        '<path d="M46 102C42 34 158 34 154 102" fill="none" stroke="#3a2a4a" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M46 102C42 34 158 34 154 102" fill="none" stroke="#3aa99f" stroke-width="4.5" stroke-linecap="round"/>' +
        '<rect x="34" y="90" width="22" height="40" rx="11" fill="#3aa99f" stroke="#3a2a4a" stroke-width="3"/>' +
        '<rect x="34" y="101" width="22" height="14" fill="#f59e0b"/>' +
        '<rect x="144" y="90" width="22" height="40" rx="11" fill="#3aa99f" stroke="#3a2a4a" stroke-width="3"/>' +
        '<rect x="144" y="101" width="22" height="14" fill="#f59e0b"/>' +
      '</g>' +
    '</g>' +
    '<g class="gw-m-note gw-n1" fill="#3bf7b8"><path d="M170 62v-16l12-3v14" stroke="#3bf7b8" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="167" cy="63" r="4"/><circle cx="179" cy="57" r="4"/></g>' +
    '<g class="gw-m-note gw-n2" fill="#fcd34d"><path d="M22 70V56l10-2v11" stroke="#fcd34d" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="19.5" cy="71" r="3.6"/><circle cx="29.5" cy="66" r="3.6"/></g>' +
    '</svg>';

  /* ------------------------------------------------------------------ *
   *  CSS
   * ------------------------------------------------------------------ */
  var CSS = [
    /* ჰიროს ჩარჩო */
    '.gw-hero-card{display:flex!important;flex-direction:column!important;justify-content:center!important;align-items:flex-start!important;',
    'box-sizing:border-box!important;padding:clamp(28px,5vw,60px)!important;position:relative!important;overflow:hidden!important;',
    'box-shadow:inset 0 0 0 1px rgba(59,247,184,.22),0 30px 80px -30px rgba(0,0,0,.8)!important;}',
    '.gw-hero-card::before{content:"";position:absolute;inset:10px;border-radius:inherit;border:1px solid rgba(255,255,255,.06);pointer-events:none;}',
    '.gw-hero-body{position:relative!important;inset:auto!important;transform:none!important;margin:0!important;',
    'width:100%!important;max-width:min(560px,68%)!important;display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:18px!important;z-index:2;text-align:left!important;}',
    '.gw-hero-body>*{margin:0!important;}',
    '.gw-hero-body h1{font-size:clamp(30px,4.4vw,54px)!important;line-height:1.16!important;letter-spacing:-.01em;overflow-wrap:anywhere;}',
    '.gw-hero-body p{max-width:46ch;line-height:1.6;}',
    '@media(max-width:720px){.gw-hero-body{max-width:100%!important;}}',

    /* ლოგო */
    '.gw-logo{display:inline-flex;width:36px;height:36px;flex:0 0 auto;filter:drop-shadow(0 4px 14px rgba(59,247,184,.35));}',
    '.gw-logo svg{width:100%;height:100%;display:block;}',

    /* განწყობის ხატულები */
    '[data-gw-icon]{display:inline-flex!important;align-items:center;justify-content:center;}',

    /* ხმის ღილაკი */
    '#gwVoiceBtn{display:inline-flex;align-items:center;gap:8px;cursor:pointer;font:inherit;font-weight:600;font-size:13px;',
    'padding:0 16px;margin-left:10px;color:#dffdf3;background:rgba(255,255,255,.05);border:1px solid rgba(59,247,184,.45);',
    'transition:background .2s,transform .15s,box-shadow .2s;white-space:nowrap;position:relative;}',
    '#gwVoiceBtn:hover{background:rgba(59,247,184,.14);}',
    '#gwVoiceBtn:active{transform:scale(.97);}',
    '#gwVoiceBtn:focus-visible,#gwLangBtn:focus-visible{outline:2px solid #3bf7b8;outline-offset:2px;}',
    '#gwVoiceBtn.gw-live{background:rgba(255,92,110,.16);border-color:#ff5c6e;color:#ffd9de;animation:gwRec 1.3s ease-out infinite;}',
    '#gwVoiceBtn .gw-bars{display:none;gap:2px;align-items:center;height:16px;}',
    '#gwVoiceBtn.gw-live .gw-bars{display:inline-flex;}',
    '#gwVoiceBtn.gw-live .gw-mic{display:none;}',
    '.gw-bars i{width:3px;height:6px;border-radius:2px;background:#ff8794;animation:gwBar .8s ease-in-out infinite;}',
    '.gw-bars i:nth-child(2){animation-delay:.12s}.gw-bars i:nth-child(3){animation-delay:.24s}.gw-bars i:nth-child(4){animation-delay:.36s}',
    '#gwLangBtn{margin-left:6px;cursor:pointer;font:inherit;font-size:12px;font-weight:700;padding:6px 10px;border-radius:999px;',
    'color:#9fb8ae;background:transparent;border:1px solid rgba(255,255,255,.16);}',
    '#gwLangBtn:hover{color:#fff;border-color:rgba(255,255,255,.4);}',
    '#gwVoiceStatus{min-height:20px;margin-top:10px;font-size:13px;color:#9fb8ae;transition:color .2s;}',
    '#gwVoiceStatus.gw-live{color:#ffb3bc;}#gwVoiceStatus.gw-ok{color:#3bf7b8;}#gwVoiceStatus.gw-err{color:#ffb86b;}',
    '@keyframes gwRec{0%{box-shadow:0 0 0 0 rgba(255,92,110,.5)}100%{box-shadow:0 0 0 14px rgba(255,92,110,0)}}',
    '@keyframes gwBar{0%,100%{height:5px}50%{height:16px}}',

    /* გოგონა */
    '#gwRoot{position:fixed;left:14px;bottom:10px;z-index:9990;display:flex;align-items:flex-end;gap:6px;pointer-events:none;font-family:inherit;}',
    '#gwRoot>*{pointer-events:auto;}',
    '.gw-mascot{width:118px;height:136px;cursor:pointer;border:0;background:none;padding:0;position:relative;',
    'filter:drop-shadow(0 10px 18px rgba(0,0,0,.55));animation:gwFloat 4.2s ease-in-out infinite;}',
    '.gw-mascot svg{width:100%;height:100%;overflow:visible;}',
    '.gw-mascot:focus-visible{outline:2px solid #3bf7b8;outline-offset:4px;border-radius:16px;}',
    '.gw-m-head{transform-origin:100px 160px;animation:gwSway 5s ease-in-out infinite;}',
    '.gw-m-eyes{transform-box:fill-box;transform-origin:center;animation:gwBlink 4.6s infinite;}',
    '.gw-m-phones{transform-box:fill-box;transform-origin:center;animation:gwBeat .9s ease-in-out infinite;}',
    '.gw-m-mouth{transform-box:fill-box;transform-origin:center;}',
    '.gw-talking .gw-m-mouth{animation:gwTalk .28s ease-in-out infinite;}',
    '.gw-listen .gw-m-phones{animation-duration:.45s;filter:drop-shadow(0 0 8px #3bf7b8);}',
    '.gw-m-note{opacity:0;animation:gwNote 3.6s ease-out infinite;}',
    '.gw-n2{animation-delay:1.8s;}',
    '.gw-bubble{position:relative;max-width:min(290px,calc(100vw - 160px));margin-bottom:60px;padding:14px 16px 12px;border-radius:18px 18px 18px 4px;',
    'background:#0f1a16;color:#e8fff7;border:1px solid rgba(59,247,184,.5);box-shadow:0 18px 40px -12px rgba(0,0,0,.8),0 0 0 4px rgba(59,247,184,.06);',
    'font-size:13.5px;line-height:1.55;transform-origin:left bottom;animation:gwPop .28s cubic-bezier(.2,1.3,.4,1);}',
    '.gw-bubble[hidden]{display:none;}',
    '.gw-b-text{min-height:21px;}',
    '.gw-b-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;}',
    '.gw-b-dots{display:flex;gap:5px;}',
    '.gw-b-dots i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.22);}',
    '.gw-b-dots i.on{background:#3bf7b8;}',
    '.gw-b-btn{cursor:pointer;font:inherit;font-size:12px;font-weight:700;padding:5px 11px;border-radius:999px;border:1px solid rgba(59,247,184,.5);',
    'background:rgba(59,247,184,.12);color:#3bf7b8;}',
    '.gw-b-btn:hover{background:rgba(59,247,184,.24);}',
    '.gw-b-btn:focus-visible,.gw-b-x:focus-visible{outline:2px solid #3bf7b8;outline-offset:2px;}',
    '.gw-b-x{position:absolute;top:6px;right:8px;width:22px;height:22px;border:0;border-radius:50%;cursor:pointer;background:transparent;color:#7e968c;font-size:16px;line-height:1;}',
    '.gw-b-x:hover{color:#fff;background:rgba(255,255,255,.08);}',
    '.gw-fab{display:none;width:48px;height:48px;border-radius:50%;border:1px solid rgba(59,247,184,.5);background:#0f1a16;cursor:pointer;padding:6px;',
    'box-shadow:0 10px 24px -8px rgba(0,0,0,.8);pointer-events:auto;}',
    '.gw-fab svg{width:100%;height:100%;display:block;}',
    '#gwRoot.gw-min .gw-mascot,#gwRoot.gw-min .gw-bubble,#gwRoot.gw-min .gw-minbtn{display:none;}',
    '#gwRoot.gw-min .gw-fab{display:block;}',
    '.gw-minbtn{align-self:flex-start;margin-top:6px;margin-left:-10px;width:22px;height:22px;border-radius:50%;border:0;cursor:pointer;',
    'background:rgba(15,26,22,.85);color:#9fb8ae;font-size:14px;line-height:1;opacity:.55;}',
    '.gw-minbtn:hover{opacity:1;color:#fff;}',

    /* მითითება (spotlight) */
    '.gw-spot{position:fixed;z-index:9980;pointer-events:none;border-radius:14px;border:2px solid #3bf7b8;',
    'box-shadow:0 0 0 4px rgba(59,247,184,.18),0 0 28px rgba(59,247,184,.45);animation:gwSpot 1.4s ease-in-out infinite;transition:top .25s,left .25s,width .25s,height .25s;}',
    '.gw-spot-label{position:absolute;left:50%;top:-30px;transform:translateX(-50%);white-space:nowrap;font-size:12px;font-weight:700;',
    'padding:4px 10px;border-radius:999px;background:#3bf7b8;color:#04140f;}',
    '.gw-spot-label::after{content:"";position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-top-color:#3bf7b8;border-bottom:0;}',

    '@keyframes gwFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}',
    '@keyframes gwSway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}',
    '@keyframes gwBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}',
    '@keyframes gwBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}',
    '@keyframes gwTalk{0%,100%{transform:scaleY(1)}50%{transform:scale(1.15,1.9)}}',
    '@keyframes gwNote{0%{opacity:0;transform:translate(0,12px)}20%{opacity:1}100%{opacity:0;transform:translate(10px,-34px)}}',
    '@keyframes gwPop{0%{opacity:0;transform:scale(.7)}100%{opacity:1;transform:scale(1)}}',
    '@keyframes gwSpot{0%,100%{box-shadow:0 0 0 4px rgba(59,247,184,.18),0 0 22px rgba(59,247,184,.35)}50%{box-shadow:0 0 0 9px rgba(59,247,184,.08),0 0 36px rgba(59,247,184,.6)}}',

    '@media(max-width:640px){.gw-mascot{width:84px;height:97px}#gwRoot{left:6px;bottom:6px}.gw-bubble{margin-bottom:40px;font-size:13px}#gwVoiceBtn{margin-left:0;margin-top:8px}}',
    '@media(prefers-reduced-motion:reduce){.gw-mascot,.gw-m-head,.gw-m-eyes,.gw-m-phones,.gw-m-note,.gw-spot,.gw-bubble,#gwVoiceBtn.gw-live,.gw-bars i{animation:none!important}.gw-m-note{opacity:0}}'
  ].join('');

  function injectCSS() {
    if ($('#gwExtrasCss')) return;
    var st = document.createElement('style');
    st.id = 'gwExtrasCss';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ------------------------------------------------------------------ *
   *  1) ჰიროს ტექსტი ჩარჩოში
   * ------------------------------------------------------------------ */
  function frameHero() {
    var h1 = $$('h1').filter(function (h) { return /იპოვე\s+მუსიკა/.test(h.textContent); })[0];
    if (!h1 || h1.dataset.gwHero) return;
    var body = h1.parentElement;
    var card = null;
    for (var el = body; el && el !== document.body; el = el.parentElement) {
      var cs = getComputedStyle(el);
      var r = el.getBoundingClientRect();
      if (parseFloat(cs.borderTopLeftRadius) >= 16 && r.width > 300 && r.height > 250) { card = el; break; }
    }
    if (!card) { card = body.parentElement || body; }
    /* body = card-ის პირდაპირი შვილი, რომელიც ტექსტს შეიცავს */
    var wrap = h1;
    while (wrap.parentElement && wrap.parentElement !== card) wrap = wrap.parentElement;
    h1.dataset.gwHero = '1';
    card.classList.add('gw-hero-card');
    wrap.classList.add('gw-hero-body');
  }

  /* ------------------------------------------------------------------ *
   *  2) ლოგო + favicon
   * ------------------------------------------------------------------ */
  function mountLogo() {
    $$('header *, nav *, [class*="header"] *, [class*="nav"] *').forEach(function (b) {
      if (ownText(b) !== 'GreenWave AI') return;
      var wrap = b.parentElement;
      if (!wrap || wrap.dataset.gwLogo) return;
      var span = document.createElement('span');
      span.className = 'gw-logo';
      span.innerHTML = LOGO_SVG;
      var icon = Array.prototype.slice.call(wrap.children).filter(function (c) {
        return c !== b && (c.tagName.toLowerCase() === 'svg' || c.querySelector('svg') ||
          c.getBoundingClientRect().width <= 64);
      })[0];
      if (icon) icon.replaceWith(span);
      else wrap.insertBefore(span, b);
      wrap.dataset.gwLogo = '1';
    });
    if (!$('#gwFavicon')) {
      var link = document.createElement('link');
      link.id = 'gwFavicon';
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      link.href = 'data:image/svg+xml,' + encodeURIComponent(LOGO_SVG);
      $$('link[rel~="icon"]').forEach(function (l) { l.remove(); });
      document.head.appendChild(link);
    }
  }

  /* ------------------------------------------------------------------ *
   *  3) განწყობის ხატულები
   * ------------------------------------------------------------------ */
  var MOODS = [
    { re: /^Focus\s*&\s*Calm$/i, key: 'focus' },
    { re: /^Energetic\s*\/\s*Rock$/i, key: 'energetic' },
    { re: /^Calm\s*\/\s*Reflective$/i, key: 'calm' },
    { re: /^Nostalgic\s*\/\s*Pop$/i, key: 'nostalgic' }
  ];
  function mountMoodIcons() {
    var cands = $$('h1,h2,h3,h4,h5,h6,span,p,div,strong,b');
    MOODS.forEach(function (m) {
      var title = cands.filter(function (el) { return el.children.length === 0 && m.re.test(norm(el.textContent)); })[0];
      if (!title) return;
      var card = title.parentElement;
      for (var i = 0; i < 4 && card; i++) {
        if (card.querySelector('svg,i,[class*="icon"]')) break;
        card = card.parentElement;
      }
      if (!card) return;
      var svg = card.querySelector('svg');
      var box = null;
      if (svg && !svg.hasAttribute('data-gw-svg')) {
        box = svg.parentElement;
        if (box === card || box.contains(title)) { box = null; }
      }
      if (!box) {
        box = Array.prototype.slice.call(card.querySelectorAll('*')).filter(function (e) {
          if (e.contains(title) || title.contains(e)) return false;
          var r = e.getBoundingClientRect();
          return r.width >= 24 && r.width <= 64 && r.height >= 24 && r.height <= 64;
        })[0] || null;
      }
      if (!box || box.getAttribute('data-gw-icon') === m.key) return;
      box.setAttribute('data-gw-icon', m.key);
      box.innerHTML = ICONS[m.key];
    });
  }

  /* ------------------------------------------------------------------ *
   *  4) ხმოვანი შეყვანა
   * ------------------------------------------------------------------ */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var rec = null;
  var listening = false;
  var voiceLang = store('gwLang') || CFG.speechLang;
  var finalText = '';
  var errCode = '';

  function moodInput() {
    var all = $$('input[type="text"],input[type="search"],input:not([type]),textarea').filter(visible);
    var label = findLeaf(/განწყობა ან კონტექსტი/i);
    if (label) {
      var after = all.filter(function (i) {
        return label.compareDocumentPosition(i) & Node.DOCUMENT_POSITION_FOLLOWING;
      })[0];
      if (after) return after;
    }
    return all[0] || null;
  }
  function submitBtn() {
    return clickable(findLeaf(/სიმღერის\s+შერჩევა/, 'button,a,[role="button"]'));
  }
  function setInput(v) {
    var el = moodInput();
    if (!el) return;
    var proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }
  function status(text, kind) {
    var s = $('#gwVoiceStatus');
    if (!s) return;
    s.textContent = text || '';
    s.className = kind ? 'gw-' + kind : '';
  }
  function setVoiceUI(on) {
    var b = $('#gwVoiceBtn');
    if (!b) return;
    b.classList.toggle('gw-live', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    var lab = b.querySelector('.gw-lab');
    if (lab) lab.textContent = on ? 'გაჩერება და გაგზავნა' : 'ხმით თქმა';
    if (window.__gwMascot) window.__gwMascot.listen(on);
  }
  function startVoice() {
    if (!SR) {
      status('ამ ბრაუზერში ხმის ამოცნობა არ არის. გამოიყენე Chrome ან Edge.', 'err');
      return;
    }
    if (listening) { try { rec.stop(); } catch (e) {} return; }
    rec = new SR();
    rec.lang = voiceLang;
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    finalText = '';
    errCode = '';
    rec.onstart = function () {
      listening = true;
      setVoiceUI(true);
      status('გისმენ... თქვი, როგორი განწყობა გაქვს.', 'live');
    };
    rec.onresult = function (e) {
      var interim = '';
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript + ' ';
        else interim += r[0].transcript;
      }
      var shown = norm(finalText + interim);
      if (shown) { setInput(shown); status('„' + shown + '“', 'live'); }
    };
    rec.onerror = function (e) {
      errCode = e.error || 'error';
      var msg = {
        'not-allowed': 'მიკროფონზე წვდომა დაბლოკილია. ბრაუზერის მისამართის გვერდით ჩართე ნებართვა.',
        'service-not-allowed': 'მიკროფონზე წვდომა დაბლოკილია. ბრაუზერის მისამართის გვერდით ჩართე ნებართვა.',
        'no-speech': 'ხმა ვერ გავიგე. სცადე თავიდან და ცოტა ახლოდან თქვი.',
        'audio-capture': 'მიკროფონი ვერ ვიპოვე. შეამოწმე, რომ ჩართულია.',
        'language-not-supported': 'ამ ენას ბრაუზერი ვერ ცნობს. სცადე EN.',
        'network': 'ხმის ამოცნობას ინტერნეტი სჭირდება. შეამოწმე კავშირი.'
      }[errCode] || 'ხმის ჩაწერა ვერ მოხერხდა. სცადე თავიდან.';
      status(msg, 'err');
    };
    rec.onend = function () {
      listening = false;
      setVoiceUI(false);
      var txt = norm(finalText);
      if (txt) {
        setInput(txt);
        status('გაგზავნა: „' + txt + '“', 'ok');
        if (CFG.autoSubmit) {
          setTimeout(function () { var sb = submitBtn(); if (sb) sb.click(); }, CFG.autoSubmitDelay);
        }
      } else if (!errCode) {
        status('ხმა ვერ გავიგე. სცადე თავიდან.', 'err');
      }
    };
    try { rec.start(); } catch (e) { status('ჩაწერა ვერ დაიწყო. სცადე თავიდან.', 'err'); }
  }

  function mountVoice() {
    var sb = submitBtn();
    if (!sb || !visible(sb)) return;
    if (document.body.contains($('#gwVoiceBtn')) && $('#gwVoiceBtn').previousElementSibling === sb) return;
    $$('#gwVoiceBtn,#gwLangBtn,#gwVoiceStatus').forEach(function (n) { n.remove(); });

    var cs = getComputedStyle(sb);
    var vb = document.createElement('button');
    vb.type = 'button';
    vb.id = 'gwVoiceBtn';
    vb.setAttribute('aria-pressed', 'false');
    vb.setAttribute('aria-label', 'განწყობის ხმით ჩაწერა');
    vb.style.borderRadius = cs.borderRadius;
    vb.style.minHeight = sb.offsetHeight + 'px';
    vb.innerHTML = '<span class="gw-mic">' + MIC_SVG + '</span>' +
      '<span class="gw-bars"><i></i><i></i><i></i><i></i></span><span class="gw-lab">ხმით თქმა</span>';
    vb.addEventListener('click', startVoice);

    var lb = document.createElement('button');
    lb.type = 'button';
    lb.id = 'gwLangBtn';
    lb.title = 'ხმის ამოცნობის ენა';
    function langLabel() { lb.textContent = voiceLang.indexOf('ka') === 0 ? 'KA' : 'EN'; }
    langLabel();
    lb.addEventListener('click', function () {
      voiceLang = voiceLang.indexOf('ka') === 0 ? 'en-US' : 'ka-GE';
      store('gwLang', voiceLang);
      langLabel();
      status(voiceLang.indexOf('ka') === 0 ? 'ენა: ქართული' : 'Language: English', 'ok');
    });

    var st = document.createElement('div');
    st.id = 'gwVoiceStatus';
    st.setAttribute('aria-live', 'polite');

    sb.after(vb);
    vb.after(lb);
    (sb.parentElement || sb).insertAdjacentElement('afterend', st);
    if (!SR) status('ხმის ჩაწერისთვის გამოიყენე Chrome ან Edge.', 'err');
  }

  /* ------------------------------------------------------------------ *
   *  5) გიდი გოგონა
   * ------------------------------------------------------------------ */
  function activeStep() {
    var pills = $$('button,a,span,div,li').filter(function (el) {
      var t = norm(el.textContent);
      return el.children.length <= 1 && t.length < 40 && /^[123]\.\s?\S/.test(t) && visible(el);
    });
    if (pills.length < 2) return 0;
    var act = pills.filter(function (p) {
      var c = (p.className && p.className.baseVal === undefined ? p.className : '') + '';
      if (/active|current|selected/i.test(c)) return true;
      if (p.getAttribute('aria-current') || p.getAttribute('aria-selected') === 'true') return true;
      var m = getComputedStyle(p).backgroundColor.match(/\d+/g);
      return m && +m[1] > 150 && +m[0] < 110 && (m[3] === undefined || +m[3] !== 0);
    })[0];
    return act ? parseInt(norm(act.textContent), 10) : 1;
  }

  function detectContext() {
    if (listening) return 'listening';
    var hero = $$('h1').filter(function (h) { return /იპოვე\s+მუსიკა/.test(h.textContent); })[0];
    if (hero && visible(hero)) {
      var r = hero.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) return 'home';
    }
    var s = activeStep();
    if (s) return 'step' + s;
    var heads = $$('h1,h2').filter(visible).map(function (h) { return norm(h.textContent); }).join(' | ');
    if (/profile/i.test(location.hash + location.pathname) || /პროფილ/.test(heads)) return 'profile';
    return 'default';
  }

  var T = {
    home: [
      { t: 'გამარჯობა! მე გიდი ვარ. დააჭირე „დაწყებას“ და ერთად ვიპოვით მუსიკას შენს განწყობაზე.', f: function () { return clickable(findLeaf(/^დაწყება/, 'button,a,[role="button"]')); }, l: 'აქ დააჭირე' },
      { t: 'ზემოთ „პროფილში“ შენი შენახული სიმღერები და შეფასებები დაგხვდება.', f: function () { return clickable(findLeaf(/^პროფილი$/, 'header button,header a,nav button,nav a,button,a')); }, l: 'პროფილი' }
    ],
    step1: [
      { t: 'ჯერ აირჩიე განწყობა. რომელი ბარათი უფრო ჰგავს შენს ახლანდელ ხასიათს?', f: function () { var e = findLeaf(/^(Focus\s*&\s*Calm|Energetic\s*\/\s*Rock)$/i); return e && (e.closest('button,label,[role="button"],div[class]') || e).parentElement; }, l: 'აირჩიე განწყობა' },
      { t: 'ან თავად ჩაწერე, რას გრძნობ ან სად უსმენ: მაგალითად „საღამოს სირბილი“.', f: function () { return moodInput(); }, l: 'ჩაწერე აქ' },
      { t: 'არ გინდა წერა? დააჭირე „ხმით თქმას“ და უბრალოდ მითხარი.', f: function () { return $('#gwVoiceBtn'); }, l: 'ხმით თქმა' },
      { t: 'მზად ხარ? „სიმღერის შერჩევა“ მოგიძებნის შესაფერის ტრეკს.', f: function () { return submitBtn(); }, l: 'შერჩევა' }
    ],
    step2: [
      { t: 'მოუსმინე ტრეკს და შეაფასე. რაც უფრო გულწრფელად შეაფასებ, მით უკეთესი რეკომენდაცია მოვა.', f: function () { return clickable(findLeaf(/შეაფას|rate|★|⭐/i, 'button,[role="button"],h2,h3,label,span')); }, l: 'შეაფასე' }
    ],
    step3: [
      { t: 'მოგეწონა? შეინახე სიმღერა პროფილზე, რომ მერე სწრაფად იპოვო.', f: function () { return clickable(findLeaf(/პროფილზე|შეინახ|შენახვა/i, 'button,[role="button"]')); }, l: 'შენახვა' }
    ],
    profile: [
      { t: 'აქ შენი შენახული სიმღერებია. თუ გინდა ახალი მუსიკა, დაბრუნდი მთავარზე და სხვა განწყობა აირჩიე.', f: function () { return null; } }
    ],
    listening: [
      { t: 'გისმენ! თქვი განწყობა ან სიტუაცია. დასრულებისას თავად გავაგზავნი.', f: function () { return $('#gwVoiceBtn'); }, l: 'ჩაწერა მიდის' }
    ],
    'default': [
      { t: 'მე აქ ვარ! თუ დაიბნევი, დამაჭირე და გეტყვი, რა გააკეთო შემდეგ.', f: function () { return null; } }
    ]
  };

  var M = { root: null, bubble: null, text: null, dots: null, nextBtn: null, spot: null,
            ctx: '', idx: 0, timer: 0, hideTimer: 0, target: null, userDismissed: false, typing: 0 };

  function buildMascot() {
    if (!CFG.mascot || $('#gwRoot')) return;
    var root = document.createElement('div');
    root.id = 'gwRoot';
    root.setAttribute('role', 'complementary');
    root.setAttribute('aria-label', 'GreenWave გიდი');

    var m = document.createElement('button');
    m.type = 'button';
    m.className = 'gw-mascot';
    m.setAttribute('aria-label', 'გიდი: დააჭირე რჩევისთვის');
    m.innerHTML = MASCOT_SVG;
    m.addEventListener('click', function () { nextTip(true); });

    var min = document.createElement('button');
    min.type = 'button';
    min.className = 'gw-minbtn';
    min.setAttribute('aria-label', 'გიდის დამალვა');
    min.textContent = '–';
    min.addEventListener('click', function () { root.classList.add('gw-min'); hideBubble(); store('gwMascotMin', '1'); });

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'gw-fab';
    fab.setAttribute('aria-label', 'გიდის გამოჩენა');
    fab.innerHTML = LOGO_SVG;
    fab.addEventListener('click', function () { root.classList.remove('gw-min'); store('gwMascotMin', '0'); M.userDismissed = false; showTip(M.ctx || detectContext(), 0, true); });

    var b = document.createElement('div');
    b.className = 'gw-bubble';
    b.hidden = true;
    b.setAttribute('role', 'status');
    b.innerHTML = '<button type="button" class="gw-b-x" aria-label="დახურვა">×</button>' +
      '<div class="gw-b-text"></div><div class="gw-b-row"><div class="gw-b-dots"></div>' +
      '<button type="button" class="gw-b-btn">შემდეგი</button></div>';
    b.querySelector('.gw-b-x').addEventListener('click', function () { M.userDismissed = true; hideBubble(); });
    b.querySelector('.gw-b-btn').addEventListener('click', function () { nextTip(true); });
    b.addEventListener('mouseenter', function () { clearTimeout(M.hideTimer); });

    root.appendChild(m);
    root.appendChild(b);
    root.appendChild(min);
    root.appendChild(fab);
    document.body.appendChild(root);

    var spot = document.createElement('div');
    spot.className = 'gw-spot';
    spot.hidden = true;
    spot.innerHTML = '<span class="gw-spot-label"></span>';
    document.body.appendChild(spot);

    M.root = root; M.mascot = m; M.bubble = b;
    M.text = b.querySelector('.gw-b-text');
    M.dots = b.querySelector('.gw-b-dots');
    M.nextBtn = b.querySelector('.gw-b-btn');
    M.spot = spot;

    if (store('gwMascotMin') === '1') root.classList.add('gw-min');

    window.__gwMascot = {
      listen: function (on) { root.classList.toggle('gw-listen', on); if (on) { M.userDismissed = false; } check(); }
    };
    window.addEventListener('scroll', placeSpot, { passive: true });
    window.addEventListener('resize', placeSpot);
  }

  function placeSpot() {
    if (!M.spot || M.spot.hidden || !M.target) return;
    if (!document.body.contains(M.target) || !visible(M.target)) { M.spot.hidden = true; return; }
    var r = M.target.getBoundingClientRect();
    var pad = 6;
    M.spot.style.top = (r.top - pad) + 'px';
    M.spot.style.left = (r.left - pad) + 'px';
    M.spot.style.width = (r.width + pad * 2) + 'px';
    M.spot.style.height = (r.height + pad * 2) + 'px';
    var lab = M.spot.firstChild;
    lab.style.top = r.top < 44 ? 'auto' : '-30px';
    lab.style.bottom = r.top < 44 ? '-30px' : 'auto';
  }

  function hideBubble() {
    if (!M.bubble) return;
    M.bubble.hidden = true;
    M.spot.hidden = true;
    M.target = null;
    clearTimeout(M.hideTimer);
    clearInterval(M.typing);
    M.mascot.classList.remove('gw-talking');
  }

  function showTip(ctx, idx, user) {
    if (!M.root || M.root.classList.contains('gw-min')) return;
    var list = T[ctx] || T['default'];
    idx = ((idx % list.length) + list.length) % list.length;
    M.ctx = ctx; M.idx = idx;
    var tip = list[idx];

    M.bubble.hidden = false;
    M.nextBtn.style.display = list.length > 1 ? '' : 'none';
    M.dots.innerHTML = list.map(function (_, i) { return '<i class="' + (i === idx ? 'on' : '') + '"></i>'; }).join('');
    M.dots.style.display = list.length > 1 ? '' : 'none';

    /* ბეჭდვის ეფექტი + ტუჩების მოძრაობა */
    clearInterval(M.typing);
    var full = tip.t, n = 0;
    M.text.textContent = '';
    M.mascot.classList.add('gw-talking');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { M.text.textContent = full; M.mascot.classList.remove('gw-talking'); }
    else {
      M.typing = setInterval(function () {
        n += 2;
        M.text.textContent = full.slice(0, n);
        if (n >= full.length) { clearInterval(M.typing); M.mascot.classList.remove('gw-talking'); }
      }, 22);
    }

    /* მითითება ელემენტზე */
    var target = null;
    try { target = tip.f ? tip.f() : null; } catch (e) { target = null; }
    if (target && visible(target)) {
      M.target = target;
      M.spot.hidden = false;
      M.spot.firstChild.textContent = tip.l || '';
      M.spot.firstChild.style.display = tip.l ? '' : 'none';
      if (user) {
        var r = target.getBoundingClientRect();
        if (r.top < 60 || r.bottom > innerHeight - 60) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
      placeSpot();
      setTimeout(placeSpot, 350);
    } else {
      M.spot.hidden = true;
      M.target = null;
    }

    clearTimeout(M.hideTimer);
    if (ctx !== 'listening') M.hideTimer = setTimeout(hideBubble, CFG.mascotAutoHideMs);
  }

  function nextTip(user) {
    if (M.root && M.root.classList.contains('gw-min')) return;
    var ctx = detectContext();
    if (M.bubble.hidden || ctx !== M.ctx) showTip(ctx, ctx === M.ctx ? M.idx : 0, user);
    else showTip(ctx, M.idx + 1, user);
    M.userDismissed = false;
  }

  /* კონტექსტის ცვლილებაზე ავტომატური რჩევა */
  function check() {
    if (!M.root) return;
    var ctx = detectContext();
    if (ctx !== M.ctx) {
      M.ctx = ctx;
      M.idx = 0;
      if (!M.userDismissed || ctx === 'listening') showTip(ctx, 0, false);
    } else {
      placeSpot();
    }
  }

  /* ------------------------------------------------------------------ *
   *  გაშვება
   * ------------------------------------------------------------------ */
  function mountAll() {
    try { frameHero(); } catch (e) {}
    try { mountLogo(); } catch (e) {}
    try { mountMoodIcons(); } catch (e) {}
    try { mountVoice(); } catch (e) {}
    try { check(); } catch (e) {}
  }

  function init() {
    injectCSS();
    buildMascot();
    mountAll();

    var run = debounce(mountAll, 250);
    new MutationObserver(function (muts) {
      var outside = muts.some(function (m) {
        var n = m.target.nodeType === 1 ? m.target : m.target.parentElement;
        return n && !n.closest('#gwRoot,.gw-spot,#gwVoiceStatus');
      });
      if (outside) run();
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'style', 'aria-selected', 'aria-current'] });

    window.addEventListener('hashchange', run);
    window.addEventListener('popstate', run);
    document.addEventListener('click', function () { setTimeout(run, 120); }, true);

    /* პირველი მისალმება */
    setTimeout(function () {
      if (M.root && M.bubble && M.bubble.hidden && store('gwMascotMin') !== '1') showTip(detectContext(), 0, false);
    }, 1400);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
