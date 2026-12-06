/* GreenWave AI — დიზაინის ზედა ფენა.
   არსებულ HTML/JS ლოგიკას არ ცვლის: მხოლოდ სტილს და ახალ ტექსტურ სექციებს ამატებს. */
try { (function () {
  var css = `
body{font-family:"Noto Sans Georgian",-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:16px}
header{box-shadow:0 6px 24px rgba(5,150,105,.07)}
main{max-width:1040px}
.card{border-radius:26px}
.hero-card{background:linear-gradient(135deg,#fff 0%,#f0fdf7 55%,#d1fae5 135%);border-radius:30px;padding:56px 48px;position:relative;overflow:hidden}
.hero-card::after{content:"";position:absolute;right:-70px;top:-70px;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,rgba(16,185,129,.2),transparent 70%);pointer-events:none}
.hero-card>*{position:relative;z-index:1}
.hero-title{font-size:clamp(2rem,4.4vw,3.1rem);font-weight:800;line-height:1.15}
.hero-desc{font-size:1.08rem;max-width:34em}
.hero-art{box-shadow:0 18px 40px rgba(5,150,105,.14)}
.mood-card:hover{box-shadow:0 10px 24px rgba(16,185,129,.14)}
.gw-chips{display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:20px;color:var(--muted);font-size:.88rem;font-weight:600}
.gw-chips span::before{content:"✓ ";color:var(--mint-600);font-weight:800}
.gw-sec{margin-top:72px}
.gw-sec h2{text-align:center;font-size:clamp(1.5rem,3vw,2rem);letter-spacing:-.01em;margin-bottom:8px}
.gw-lead{text-align:center;color:var(--muted);max-width:36em;margin:0 auto 30px}
.gw-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:28px}
.gw-stat{background:#fff;border:1px solid var(--border);border-radius:18px;padding:20px 12px;text-align:center}
.gw-stat b{display:block;font-size:2rem;line-height:1.1;color:var(--mint-600)}
.gw-stat span{color:var(--muted);font-size:.88rem}
.gw-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.gw-item{background:#fff;border:1px solid var(--border);border-radius:20px;padding:24px;box-shadow:var(--shadow)}
.gw-ico{width:46px;height:46px;border-radius:14px;background:var(--mint-100);color:var(--mint-700);display:grid;place-items:center;font-size:1.25rem;font-weight:800;margin-bottom:14px}
.gw-item h3{font-size:1.05rem;margin-bottom:6px}
.gw-item p{color:var(--muted);font-size:.93rem}
.gw-split{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.gw-feat{background:var(--bg-soft);border:1px solid var(--border);border-radius:20px;padding:26px}
.gw-feat h3{font-size:1.12rem;margin-bottom:8px;color:var(--mint-700)}
.gw-feat p{color:var(--muted);font-size:.95rem}
.gw-faq{max-width:720px;margin:0 auto;display:grid;gap:10px}
.gw-faq details{background:#fff;border:1px solid var(--border);border-radius:16px;padding:16px 20px}
.gw-faq details[open]{border-color:var(--mint-500)}
.gw-faq summary{cursor:pointer;font-weight:700;list-style:none;display:flex;justify-content:space-between;gap:12px}
.gw-faq summary::-webkit-details-marker{display:none}
.gw-faq summary::after{content:"+";color:var(--mint-600);font-size:1.3rem;line-height:1}
.gw-faq details[open] summary::after{content:"–"}
.gw-faq p{margin-top:10px;color:var(--muted);font-size:.94rem}
.gw-cta{margin-top:72px;border-radius:28px;padding:52px 28px;text-align:center;color:#fff;background:linear-gradient(135deg,var(--mint-600),var(--mint-700))}
.gw-cta h2{font-size:clamp(1.5rem,3vw,2rem);margin-bottom:10px}
.gw-cta p{color:#d1fae5;max-width:34em;margin:0 auto 24px}
.gw-cta .btn{background:#fff;color:var(--mint-700)}
.gw-cta .btn:hover{background:var(--mint-50)}
footer.gw-foot{position:relative;z-index:1;background:#064e3b;color:#d1fae5;padding:44px 20px 26px}
.gw-foot-in{max-width:1040px;margin:0 auto;display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:28px}
.gw-foot h4{color:#fff;margin-bottom:10px;font-size:.98rem}
.gw-foot p{font-size:.9rem;color:#a7f3d0}
.gw-foot button{display:block;background:none;border:0;color:#d1fae5;font:inherit;font-size:.92rem;padding:4px 0;cursor:pointer;text-align:left}
.gw-foot button:hover{color:#fff;text-decoration:underline}
.gw-copy{max-width:1040px;margin:28px auto 0;padding-top:18px;border-top:1px solid rgba(167,243,208,.25);font-size:.82rem;color:#a7f3d0}
.gw-foot a{color:#d1fae5}
:focus-visible{outline:3px solid rgba(16,185,129,.55);outline-offset:2px}
@media(max-width:780px){.gw-stats{grid-template-columns:1fr}.gw-split,.gw-foot-in{grid-template-columns:1fr}.hero-card{padding:30px 24px}.gw-sec{margin-top:52px}}
`;

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;600;700;800&display=swap";
  document.head.appendChild(font);

  var home = document.getElementById("viewHome");
  var startBtn = document.getElementById("startJourneyBtn");
  if (!home || !startBtn) return;

  startBtn.insertAdjacentHTML("afterend",
    '<div class="gw-chips"><span>უფასოა</span><span>AI რეკომენდაცია</span><span>პირადი პროფილი</span></div>');

  var html = ''
    + '<div class="gw-stats">'
    + '<div class="gw-stat"><b>1000+</b><span>ტრეკი კატალოგში</span></div>'
    + '<div class="gw-stat"><b>3</b><span>ნაბიჯი შედეგამდე</span></div>'
    + '<div class="gw-stat"><b>უფასო</b><span>გამოყენება და რეგისტრაცია</span></div>'
    + '</div>'

    + '<section class="gw-sec"><h2>როგორ მუშაობს</h2>'
    + '<p class="gw-lead">სამი მარტივი ნაბიჯი და შენი განწყობისთვის შერჩეული სიმღერა უკვე შენს პროფილზეა.</p>'
    + '<div class="gw-grid">'
    + '<div class="gw-item"><div class="gw-ico">1</div><h3>აირჩიე განწყობა</h3><p>აირჩიე მზა ბარათი ან საკუთარი სიტყვებით ჩაწერე, რა სიტუაციისთვის გჭირდება მუსიკა: სამუშაოდ, ვარჯიშისთვის თუ საღამოს მოსასვენებლად.</p></div>'
    + '<div class="gw-item"><div class="gw-ico">2</div><h3>მიიღე რეკომენდაცია</h3><p>AI კატალოგიდან ირჩევს ყველაზე შესაფერის ტრეკს, განმარტავს არჩევანს და გვიჩვენებს მსგავს და განსხვავებულ ვარიანტებს.</p></div>'
    + '<div class="gw-item"><div class="gw-ico">3</div><h3>შეაფასე და შეინახე</h3><p>შეაფასე, რამდენად დაემთხვა სიმღერა განწყობას. სიმღერა ავტომატურად შეინახება შენს პირად კოლექციაში.</p></div>'
    + '</div></section>'

    + '<section class="gw-sec"><h2>რატომ GreenWave AI</h2>'
    + '<p class="gw-lead">მუსიკის ძებნა ხშირად ხანგრძლივია. აქ საწყისი წერტილი შენი განწყობაა და არა ჟანრის სახელი.</p>'
    + '<div class="gw-split">'
    + '<div class="gw-feat"><h3>განწყობით ძებნა</h3><p>ტრეკის სახელი ან არტისტი წინასწარ არ გჭირდება. საკმარისია აღწერო, როგორ გრძნობ თავს ან რას აკეთებ.</p></div>'
    + '<div class="gw-feat"><h3>გასაგები ახსნა</h3><p>თითოეულ რეკომენდაციას თან ახლავს მოკლე განმარტება, რომ ნახო, რატომ შეირჩა სწორედ ეს სიმღერა.</p></div>'
    + '<div class="gw-feat"><h3>ახალი სტილების აღმოჩენა</h3><p>მსგავსი ტრეკების გვერდით განსხვავებული სტილის შეთავაზებებიც გამოჩნდება, რომ ახალი მიმართულებები აღმოაჩინო.</p></div>'
    + '<div class="gw-feat"><h3>შენი პირადი კოლექცია</h3><p>შენახული სიმღერები, განწყობა და შეფასება ერთ პროფილზე გროვდება და ნებისმიერ დროს შეგიძლია დაუბრუნდე.</p></div>'
    + '</div></section>'

    + '<section class="gw-sec"><h2>ხშირად დასმული კითხვები</h2>'
    + '<p class="gw-lead">მოკლე პასუხები იმაზე, რაც ახალ მომხმარებლებს ყველაზე ხშირად აინტერესებთ.</p>'
    + '<div class="gw-faq">'
    + '<details><summary>როგორ ირჩევს AI სიმღერას?</summary><p>სერვისი შენს განწყობას ადარებს კატალოგის ტრეკებს. თუ AI პასუხი დაგვიანდა, საიტი ავტომატურად იყენებს ჩაშენებულ კატალოგს, ამიტომ რეკომენდაციას მაინც მიიღებ.</p></details>'
    + '<details><summary>რატომ მჭირდება რეგისტრაცია?</summary><p>რეგისტრაცია საჭიროა იმისთვის, რომ შეფასებები და შენახული სიმღერები პირადად შენს პროფილზე ინახებოდეს.</p></details>'
    + '<details><summary>რას ნიშნავს შეფასება და ვისთვის არის საჭირო?</summary><p>შეფასება ჩაიწერება ბაზაში და გვიჩვენებს, რამდენად ზუსტი იყო რეკომენდაცია და რამდენად გასაგები იყო ახსნა.</p></details>'
    + '<details><summary>სად მოვუსმინო შერჩეულ ტრეკს?</summary><p>თითოეულ ტრეკზე გვაქვს ბმული, რომელიც Free Music Archive-ზე შესაბამის გვერდს ხსნის ახალ ტაბში.</p></details>'
    + '</div></section>'

    + '<section class="gw-cta"><h2>მზად ხარ შენი სიმღერის საპოვნელად?</h2>'
    + '<p>აირჩიე განწყობა და რამდენიმე წამში მიიღებ პერსონალურ რეკომენდაციას.</p>'
    + '<button type="button" class="btn btn-lg" data-gw-go="startJourneyBtn">დაწყება</button></section>';

  home.insertAdjacentHTML("beforeend", html);

  var main = document.querySelector("main");
  var foot = document.createElement("footer");
  foot.className = "gw-foot";
  foot.innerHTML = ''
    + '<div class="gw-foot-in">'
    + '<div><h4>GreenWave AI</h4><p>მუსიკის აღმოჩენა განწყობით. MVP ვერსია, რომელიც ეხმარება მომხმარებელს სწრაფად იპოვოს შესაფერისი სიმღერა და შეინახოს პირად პროფილზე.</p></div>'
    + '<div><h4>ნავიგაცია</h4><button type="button" data-gw-go="brandHomeBtn">მთავარი</button><button type="button" data-gw-go="startJourneyBtn">სიმღერის შერჩევა</button><button type="button" data-gw-go="openProfileBtn">ჩემი პროფილი</button></div>'
    + '<div><h4>მუსიკის წყარო</h4><p>ტრეკები უკავშირდება <a href="https://freemusicarchive.org/" target="_blank" rel="noopener noreferrer">Free Music Archive</a>-ის გვერდებს.</p></div>'
    + '</div>'
    + '<div class="gw-copy">© ' + new Date().getFullYear() + ' GreenWave AI. ყველა უფლება დაცულია.</div>';
  main.insertAdjacentElement("afterend", foot);

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-gw-go]");
    if (!t) return;
    var target = document.getElementById(t.getAttribute("data-gw-go"));
    if (target) target.click();
  });
})(); } catch (e) { console.error('GreenWave block error', e); }

/* ჭკვიანი ლოკალური რეკომენდაცია: მუშაობს AI კრედიტების გარეშე.
   ცვლის მხოლოდ სარეზერვო ფუნქციას, რომელსაც საიტი თავისით იძახებს, როცა AI აგენტი მიუწვდომელია. */
try { (function () {
  if (typeof LOCAL_TRACK_CATALOG === "undefined") return;

  /* ყდების ხელით ჩასასწორებელი ადგილი.
     ჩაწერე ტრეკის ნომრის გასწვრივ სურათის პირდაპირი ბმული (https://...jpg/png)
     ან ფაილის გზა, თუ სურათი რეპოზიტორიაში ატვირთე (მაგ: "covers/trk-02.jpg").
     ცარიელი ("") ნიშნავს, რომ ძველი ბმული დარჩება. */
  var COVER_OVERRIDES = {
    "TRK-02": "",
    "TRK-03": "https://freemusicarchive.org/image/?file=image%2F1ecFhqW2D9OEIIkHBAjDiATAs3fFlborGXMNkGYI.jpeg&width=290&height=290&type=album",
    "TRK-08": "https://freemusicarchive.org/image/?file=track_image%2FTT8AMOQHPEHC6RU5JjlE6y94jgXF9PuY973GZJio.png&width=290&height=290&type=track",
    "TRK-10": "https://freemusicarchive.org/image/?file=images%2Falbums%2FAntique_Phonograph_Music_Program_Various_Artists_-_Antique_Phonograph_Music_Program_08252015_-_20150917164128671.jpg&width=290&height=290&type=album",
    "TRK-12": "https://freemusicarchive.org/image/?file=track_image%2FWw2gUJhZnwqlY0MAmhiqtrdsXgRA3n3Bf58aV805.jpg&width=290&height=290&type=track"
  };
  LOCAL_TRACK_CATALOG.forEach(function (t) {
    if (COVER_OVERRIDES[t.trackId]) t.coverUrl = COVER_OVERRIDES[t.trackId];
  });

  var SYN = [
    [["მშვიდ","დაღლ","დასვენ","რელაქს","მოდუნ","calm","relax","chill"], ["calm","atmospheric"]],
    [["ფოკუს","სწავლ","კონცენტრ","მუშაობ","სამუშაო","focus","study","work"], ["focus","focused","instrumental"]],
    [["ენერგ","ვარჯიშ","სპორტ","სირბილ","აქტიურ","გამხნევ","energ","gym","workout"], ["energetic","upbeat","intense"]],
    [["როკ","rock","ბრაზ","მძიმე"], ["rock","rebellious","raw","intense"]],
    [["სევდ","მოწყენ","მელანქოლ","მარტოო","ტკივ","sad","melanchol","lonely"], ["melancholic","reflective","calm"]],
    [["ნოსტალგ","მოგონ","ბავშვობ","ძველ","ვინტაჟ","nostalg","retro","vintage"], ["nostalgic","vintage","historic","warm"]],
    [["ფიქრ","მედიტ","reflect","think"], ["reflective","thoughtful","deep","calm"]],
    [["მხიარ","გართობ","წვეულებ","ბედნიერ","გახალისე","happy","party","fun"], ["playful","upbeat","cheerful","pop"]],
    [["გზა","მანქან","მგზავრ","road","drive","trip"], ["roadtrip","cheerful","country","light"]],
    [["ჯაზ","jazz"], ["jazz","expressive","experimental"]],
    [["რეპ","ჰიპ","hip","rap"], ["hip-hop","rhythmic","bold","urban"]],
    [["კოსმოს","სივრც","ელექტრო","space","electro","ambient"], ["spacey","atmospheric","minimal"]],
    [["ფოლკ","აკუსტ","folk","acoustic"], ["folk","warm","storytelling"]],
    [["კლასიკ","პიანინო","classic","piano"], ["calm","reflective","instrumental"]],
    [["საღამო","ღამე","night","evening"], ["calm","atmospheric","reflective"]],
    [["პოპ","pop"], ["pop","upbeat","nostalgic"]],
    [["ქანთრი","country"], ["country","cheerful"]],
    [["დაიღალ","დავიღალ","დაღალ","დაღლ","გადაღალ","ძილ","დაძინ"], ["calm","atmospheric","reflective"]],
    [["გამოცდ","კითხვ","ლექც","სამსახურ","პროექტ","კოდ"], ["focus","focused","instrumental"]],
    [["წვიმ","ბუნებ","ზღვა","მთა","ტყე"], ["calm","atmospheric","folk"]],
    [["სიყვარულ","რომანტ","მიყვარ"], ["warm","nostalgic","pop"]],
    [["ცეკვ","დისკო","კლუბ"], ["upbeat","playful","pop","energetic"]],
    [["გაბრაზ","აგრეს"], ["rock","intense","rebellious","raw"]]
  ];

  var GE = {
    calm:"მშვიდი", focus:"ფოკუსისთვის შესაფერისი", focused:"კონცენტრირებული", instrumental:"ინსტრუმენტული",
    energetic:"ენერგიული", rock:"როკ", intense:"ინტენსიური", upbeat:"ამაღლებული ტონის", playful:"მხიარული",
    pop:"პოპ", melancholic:"მელანქოლიური", reflective:"ჩაფიქრებული", nostalgic:"ნოსტალგიური", warm:"თბილი",
    spacey:"კოსმოსური", atmospheric:"ატმოსფერული", minimal:"მინიმალისტური", vintage:"ვინტაჟური", historic:"ისტორიული",
    cheerful:"მხიარული", roadtrip:"გზაზე მოსასმენი", country:"ქანთრი", folk:"ფოლკ", jazz:"ჯაზური", "hip-hop":"ჰიპ-ჰოპ",
    rhythmic:"რიტმული", bold:"თამამი", urban:"ურბანული", expressive:"გამომხატველი", experimental:"ექსპერიმენტული",
    deep:"ღრმა", rebellious:"ამბოხებული", raw:"ნედლი", storytelling:"მთხრობელური", thoughtful:"დაფიქრებული",
    curious:"ცნობისმოყვარე", light:"მსუბუქი", crisp:"მკაფიო", intro:"შესავლის ტიპის"
  };

  function toRec(t) {
    return { Track_ID: t.trackId, Title: t.trackTitle, Artist: t.artist, Genre: t.genre, URL: t.url };
  }

  window.buildLocalRecommendation = function (mood) {
    var q = String(mood || "").toLowerCase();
    var presets = Array.prototype.map.call(document.querySelectorAll("#moodCards .mood-card"), function (c) { return (c.dataset.mood || "").toLowerCase(); });
    var typed = q;
    presets.forEach(function (p) { if (p) typed = typed.split(p).join(" "); });
    typed = typed.replace(/[,;.\s]+/g, " ").trim();
    if (typed.length > 1) q = typed;
    var tags = [];
    SYN.forEach(function (r) {
      if (r[0].some(function (k) { return q.indexOf(k) > -1; })) tags = tags.concat(r[1]);
    });

    var scored = LOCAL_TRACK_CATALOG.map(function (t) {
      var g = t.genre.toLowerCase(), s = 0;
      tags.forEach(function (tag) {
        if (t.moods.indexOf(tag) > -1) s += 2;
        else if (g.indexOf(tag) > -1) s += 1;
      });
      t.moods.forEach(function (m) { if (q.indexOf(m) > -1) s += 2; });
      return { t: t, s: s, r: Math.random() };
    }).sort(function (a, b) { return b.s - a.s || b.r - a.r; });

    var main = scored[0].t;
    var matched = scored[0].s > 0;
    var rest = scored.slice(1);
    var similar = rest.filter(function (x) { return x.t.group === main.group; }).slice(0, 2).map(function (x) { return toRec(x.t); });
    var other = rest.filter(function (x) { return x.t.group !== main.group; }).slice(0, 2).map(function (x) { return toRec(x.t); });

    var common = main.moods.filter(function (m) { return tags.indexOf(m) > -1; });
    var words = (common.length ? common : main.moods).slice(0, 3).map(function (m) { return GE[m] || m; }).join(", ");
    var said = typed.length > 1 ? typed : mood;
    var explanation = matched
      ? "შენი აღწერის („" + said + "“) მიხედვით ეს ტრეკი კარგად ერგება განწყობას: მისი ჟღერადობა არის " + words + ", რაც ზუსტად იმას ემთხვევა, რასაც ეძებ."
      : "„" + main.trackTitle + "“ " + words + " ჟღერადობის ტრეკია. შენს აღწერაში ზუსტი დამთხვევა ვერ ვიპოვეთ, ამიტომ გთავაზობთ მას როგორც ახალ აღმოჩენას. უფრო კონკრეტული აღწერა უკეთეს შედეგს მოგცემს.";

    return { ok: true, source: "local-smart", track: toRec(main), explanation: explanation, similarTracks: similar, alternativeTracks: other };
  };

  var isRealCover = function (u) { return !!u && String(u).indexOf("/img/default/") === -1; };
  var hueOf = function (str) {
    var h = 0; str = String(str || "");
    for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360;
    return 130 + (h % 80);
  };
  var fbTile = function (title, small) {
    var t = String(title || "").trim();
    var ch = (t.match(/[A-Za-z0-9\u10A0-\u10FF]/) || ["♪"])[0].toUpperCase();
    var h = hueOf(t);
    var bg = "background:linear-gradient(135deg,hsl(" + h + ",62%,46%),hsl(" + (h + 25) + ",66%,30%))";
    if (small) return '<div class="gw-thumb gw-fb" style="' + bg + '">' + ch + '</div>';
    return '<div class="gw-fb" style="' + bg + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg><span>' + ch + '</span></div>';
  };
  window.__gwFbBig = function (t) { return fbTile(t, false); };

  /* ტრეკს, რომელსაც ფოტო არ აქვს ან არ იტვირთება, ვუყენებთ უკვე არსებულ ალბომის ფოტოს
     (პირველ რიგში იმავე ჟანრიდან). სანდო ფოტოების სია: */
  var SAFE_COVERS = ["TRK-01","TRK-03","TRK-04","TRK-05","TRK-08","TRK-10","TRK-11","TRK-12","TRK-13","TRK-15"];
  var primaryGenre = function (t) { return String(t.genre || "").split(",")[0].trim().toLowerCase().split(/[\s-]+/)[0]; };
  var hashIdx = function (str) { var h = 0; str = String(str || ""); for (var i = 0; i < str.length; i++) h += str.charCodeAt(i); return h; };
  var coverPool = LOCAL_TRACK_CATALOG.filter(function (t) { return SAFE_COVERS.indexOf(t.trackId) > -1 && isRealCover(t.coverUrl); })
    .map(function (t) { return { id: t.trackId, url: t.coverUrl, genre: primaryGenre(t), group: t.group }; });
  var subUrl = function (t) {
    var g = primaryGenre(t);
    var pick = coverPool.filter(function (p) { return p.id !== t.trackId && p.genre === g; });
    if (!pick.length) pick = coverPool.filter(function (p) { return p.id !== t.trackId && p.group === t.group; });
    if (!pick.length) pick = coverPool.filter(function (p) { return p.id !== t.trackId; });
    return pick.length ? pick[hashIdx(t.trackTitle) % pick.length].url : "";
  };
  var subByTitle = function (title) {
    var n = String(title || "").trim().toLowerCase();
    for (var i = 0; i < LOCAL_TRACK_CATALOG.length; i++) {
      if (String(LOCAL_TRACK_CATALOG[i].trackTitle).trim().toLowerCase() === n) return subUrl(LOCAL_TRACK_CATALOG[i]);
    }
    return "";
  };
  LOCAL_TRACK_CATALOG.forEach(function (t) { if (!isRealCover(t.coverUrl)) t.coverUrl = subUrl(t); });
  window.__gwImgFail = function (img) {
    if (!img.getAttribute("data-gw-tried")) {
      img.setAttribute("data-gw-tried", "1");
      var u = subByTitle(img.alt);
      if (u && u !== img.getAttribute("src")) { img.src = u; return; }
    }
    img.outerHTML = fbTile(img.alt, false);
  };

  /* მთავარი გვერდის რეკომენდაციები: შენი შეფასებების მიხედვით */
  var recCss = document.createElement("style");
  recCss.textContent = ".gw-rec-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}"
    + "@media(max-width:900px){.gw-rec-grid{grid-template-columns:repeat(2,1fr)}}"
    + ".album-art{overflow:hidden}.album-art img{width:100%;height:100%;object-fit:cover;display:block}"
    + ".gw-thumb{width:46px;height:46px;border-radius:10px;object-fit:cover;flex:none;background:var(--mint-100)}"
    + ".mini-track-item>div{flex:1;min-width:0}"
    + ".gw-fb{display:grid;align-content:center;justify-items:center;gap:4px;color:#fff;font-weight:800;line-height:1;text-shadow:0 1px 6px rgba(0,0,0,.18)}"
    + ".gw-fb svg{width:42%;height:42%;opacity:.92}.gw-fb span{font-size:1.5rem}"
    + ".gw-rec .gw-fb{width:100%;aspect-ratio:1/1}.album-art .gw-fb{width:100%;height:100%}"
    + ".gw-thumb.gw-fb{display:grid;place-items:center;font-size:1.1rem;border-radius:10px}"
    + ".gw-rec{background:#fff;border:1px solid var(--border);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;text-decoration:none;color:inherit;box-shadow:var(--shadow)}"
    + "a.gw-rec:hover{border-color:var(--mint-500)}"
    + ".gw-rec img{width:100%;aspect-ratio:1/1;object-fit:cover;background:var(--mint-100);display:block}"
    + ".gw-rec-body{padding:14px}.gw-rec b{display:block;font-size:.98rem;line-height:1.3}"
    + ".gw-rec small{display:block;color:var(--muted);font-size:.8rem;margin-top:2px}"
    + ".gw-rec em{display:block;font-style:normal;color:var(--mint-700);font-size:.8rem;font-weight:600;margin-top:8px}"
    + ".gw-rec-empty{background:var(--bg-soft);border:1px solid var(--mint-200);border-radius:20px;padding:24px;text-align:center}"
    + ".gw-rec-empty p{color:var(--muted);margin-bottom:14px}";
  document.head.appendChild(recCss);

  var homeEl = document.getElementById("viewHome");
  var heroEl = homeEl && homeEl.querySelector(".hero-card");
  if (heroEl) {
    heroEl.insertAdjacentHTML("afterend", '<section class="gw-sec" id="gwForYou" hidden></section>');
    var box = document.getElementById("gwForYou");
    var lastSig = null;

    var esc = function (v) {
      return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    };
    var norm = function (v) { return String(v || "").trim().toLowerCase(); };
    var genreParts = function (g) { return norm(g).split(",").map(norm).filter(Boolean); };
    var byTitle = function (t) {
      var n = norm(t);
      for (var i = 0; i < LOCAL_TRACK_CATALOG.length; i++) if (norm(LOCAL_TRACK_CATALOG[i].trackTitle) === n) return LOCAL_TRACK_CATALOG[i];
      return null;
    };
    var feats = function (c) { return c.moods.concat(genreParts(c.genre)); };

    var render = function () {
      var user, saved;
      try { user = currentUser; saved = userSavedTracks; } catch (e) { return; }
      saved = saved || [];
      var sig = (user ? user.email : "") + "|" + saved.map(function (x) { return x.track_title + ":" + x.match_score; }).join(";");
      if (sig === lastSig) return;
      lastSig = sig;
      if (!user) { box.hidden = true; return; }

      var w = {}, seen = {}, rated = 0;
      saved.forEach(function (x) {
        seen[norm(x.track_title)] = 1;
        var r = parseInt(x.match_score, 10);
        if (!r) return;
        var c = byTitle(x.track_title);
        var f = c ? feats(c) : genreParts(x.genre);
        rated++;
        f.forEach(function (k) { w[k] = (w[k] || 0) + (r - 3); });
      });

      if (!rated) {
        box.innerHTML = '<h2>შენთვის შერჩეული</h2><div class="gw-rec-empty"><p>შეაფასე პირველი სიმღერა და აქ გამოჩნდება შენს გემოვნებაზე დაფუძნებული რეკომენდაციები.</p><button type="button" class="btn btn-primary" data-gw-go="startJourneyBtn">სიმღერის შერჩევა</button></div>';
        box.hidden = false;
        return;
      }

      var list = LOCAL_TRACK_CATALOG.filter(function (c) { return !seen[norm(c.trackTitle)]; }).map(function (c) {
        var sc = 0, shared = [];
        feats(c).forEach(function (k) { if (w[k]) { sc += w[k]; if (w[k] > 0) shared.push(k); } });
        return { c: c, s: sc, shared: shared, r: Math.random() };
      }).sort(function (a, b) { return b.s - a.s || b.r - a.r; }).slice(0, 8);
      if (list.length >= 4) list = list.slice(0, list.length - (list.length % 4));

      if (!list.length) { box.hidden = true; return; }

      box.innerHTML = '<h2>შენთვის შერჩეული</h2>'
        + '<p class="gw-lead">შენი შეფასებების მიხედვით, ტრეკები, რომლებიც შენს გემოვნებას ემთხვევა.</p>'
        + '<div class="gw-rec-grid">' + list.map(function (x) {
          var c = x.c;
          var why = x.shared.length ? "რადგან მოგწონს: " + x.shared.slice(0, 2).map(function (k) { return GE[k] || k; }).join(", ") : "ახალი აღმოჩენა შენთვის";
          var inner = (isRealCover(c.coverUrl) ? '<img src="' + esc(c.coverUrl) + '" alt="' + esc(c.trackTitle) + '" loading="lazy" onerror="__gwImgFail(this)">' : fbTile(c.trackTitle, false))
            + '<div class="gw-rec-body"><b>' + esc(c.trackTitle) + '</b><small>' + esc(c.artist) + '</small><em>' + esc(why) + '</em></div>';
          return c.url
            ? '<a class="gw-rec" href="' + esc(c.url) + '" target="_blank" rel="noopener noreferrer">' + inner + '</a>'
            : '<div class="gw-rec">' + inner + '</div>';
        }).join("") + '</div>';
      box.hidden = false;
    };
    render();
    setInterval(render, 1500);
  }

  /* ალბომის ყდები არჩევანის (შეფასების) ეკრანზე */
  var coverFor = function (title) {
    var n = String(title || "").trim().toLowerCase();
    for (var i = 0; i < LOCAL_TRACK_CATALOG.length; i++) {
      if (String(LOCAL_TRACK_CATALOG[i].trackTitle).trim().toLowerCase() === n) return isRealCover(LOCAL_TRACK_CATALOG[i].coverUrl) ? LOCAL_TRACK_CATALOG[i].coverUrl : "";
    }
    return "";
  };
  var attr = function (v) { return String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); };
  var artEl = document.querySelector("#viewEvaluate .album-art");
  var titleEl = document.getElementById("evalTrackTitle");
  if (artEl && titleEl) {
    var discHtml = artEl.innerHTML;
    var paintArt = function () {
      var tt = titleEl.textContent.trim();
      if (!tt || tt === "—") { artEl.innerHTML = discHtml; return; }
      var url = coverFor(tt);
      if (!url) { artEl.innerHTML = fbTile(tt, false); return; }
      artEl.innerHTML = '<img src="' + attr(url) + '" alt="">';
      var im = artEl.firstChild, tried = false;
      im.onerror = function () {
        var u = tried ? "" : subByTitle(tt); tried = true;
        if (u && u !== im.getAttribute("src")) im.src = u; else artEl.innerHTML = fbTile(tt, false);
      };
    };
    new MutationObserver(paintArt).observe(titleEl, { childList: true, characterData: true, subtree: true });
    paintArt();
  }
  ["similarTracksList", "alternativeTracksList"].forEach(function (id) {
    var listEl = document.getElementById(id);
    if (!listEl) return;
    var addThumbs = function () {
      listEl.querySelectorAll(".mini-track-item").forEach(function (item) {
        if (item.querySelector(".gw-thumb")) return;
        var st = item.querySelector("strong");
        if (!st) return;
        var title = st.textContent;
        var url = coverFor(title);
        var mk = function () { var d = document.createElement("div"); d.innerHTML = fbTile(title, true); return d.firstChild; };
        if (!url) { item.insertBefore(mk(), item.firstChild); return; }
        var img = document.createElement("img");
        img.className = "gw-thumb"; img.alt = ""; img.loading = "lazy"; img.src = url;
        var tried = false;
        img.onerror = function () {
          var u = tried ? "" : subByTitle(title); tried = true;
          if (u && u !== img.getAttribute("src")) img.src = u;
          else if (img.parentNode) img.parentNode.replaceChild(mk(), img);
        };
        item.insertBefore(img, item.firstChild);
      });
    };
    new MutationObserver(addThumbs).observe(listEl, { childList: true });
    addThumbs();
  });

  var inp = document.getElementById("moodInput");
  var cards = document.querySelectorAll("#moodCards .mood-card");
  function isPreset(v) { return Array.prototype.some.call(cards, function (c) { return c.dataset.mood === v; }); }
  if (inp) {
    inp.addEventListener("focus", function () { if (isPreset(inp.value)) inp.select(); });
    inp.addEventListener("input", function () {
      if (!isPreset(inp.value)) cards.forEach(function (c) { c.classList.remove("selected"); });
    });
  }
})(); } catch (e) { console.error('GreenWave block error', e); }

/* ===== პრემიუმ მუქი დიზაინი (Askane-ის სტილით): წერტილოვანი ფორმა, მაუსის ბურთი, ეფექტები ===== */
try { (function () {
  /* ფერები: შეცვალე მხოლოდ აქ. მაგ. ნარინჯისფერ-ვარდისფერი: a1 "#ff8a3d", a2 "#ff3d6e", soft "#ffb48a" */
  window.GW_PREMIUM = 1;
  var PAL = { a1: "#34d399", a2: "#10b981", soft: "#6ee7b7" };

  var css = `
:root{--ac1:${PAL.a1};--ac2:${PAL.a2};--bg:#07090b;--bg-soft:#0d1114;--surface:rgba(255,255,255,.045);--text:#f3f6f4;--muted:#98a5a0;--border:rgba(255,255,255,.1);--mint-50:color-mix(in srgb,${PAL.a2} 12%,transparent);--mint-100:color-mix(in srgb,${PAL.a2} 20%,transparent);--mint-200:color-mix(in srgb,${PAL.soft} 30%,transparent);--mint-500:${PAL.a2};--mint-600:${PAL.a2};--mint-700:${PAL.soft};--shadow:0 24px 60px rgba(0,0,0,.5)}
body{background:#07090b;color:var(--text)}
.bg-decor{display:none}
#gwFx{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none}
#gwOrb{position:fixed;left:0;top:0;z-index:0;pointer-events:none;border-radius:50%;opacity:0;transition:opacity .6s;will-change:transform;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.4) 0 5%,rgba(255,255,255,.05) 6% 22%,transparent 40%),radial-gradient(circle at 50% 55%,#1c2125,#040506 72%);border:1px solid color-mix(in srgb,var(--ac1) 55%,transparent);box-shadow:0 0 50px color-mix(in srgb,var(--ac2) 28%,transparent),inset 0 0 24px rgba(0,0,0,.8)}
header{background:rgba(7,9,11,.66);border-bottom:1px solid var(--border)}
.brand{color:#fff}
.hero-card{background:none;border:0;box-shadow:none;min-height:74vh;grid-template-columns:minmax(0,1fr);align-content:center;padding:40px 0}
.hero-card::after,.hero-art{display:none}
.hero-card>div:first-child{max-width:640px}
.hero-title{font-size:clamp(2.4rem,5.6vw,4.6rem);letter-spacing:-.03em;font-weight:800}
.hero-title span{background:linear-gradient(120deg,var(--ac1),var(--ac2) 60%,#22d3ee);-webkit-background-clip:text;background-clip:text;color:transparent}
.btn-primary{background:linear-gradient(135deg,var(--ac1),var(--ac2));color:#04130c;border:0;box-shadow:0 10px 30px color-mix(in srgb,var(--ac2) 40%,transparent)}
.btn-primary:hover{background:linear-gradient(135deg,var(--ac1),var(--ac2));filter:brightness(1.08);transform:translateY(-2px)}
#startJourneyBtn svg{display:none}
#startJourneyBtn::after,.gw-cta .btn::after{content:"↗";margin-left:14px;padding-left:14px;border-left:1px solid rgba(4,19,12,.3);font-weight:800}
.btn-outline{background:rgba(255,255,255,.04);color:#fff;border-color:rgba(255,255,255,.18)}
.btn-outline:hover{background:rgba(255,255,255,.1)}
.card,.gw-stat,.gw-item,.gw-feat,.gw-faq details,.extra-box,.saved-card,.mini-track-item,.mood-card,.gw-rec,.gw-rec-empty,.summary-box{background-color:rgba(255,255,255,.045);border-color:rgba(255,255,255,.1);color:var(--text)}
.card,.gw-item,.gw-feat,.gw-stat,.gw-rec,.mood-card{background-image:radial-gradient(280px circle at var(--mx,50%) var(--my,-60%),color-mix(in srgb,var(--ac1) 16%,transparent),transparent 62%)}
.card,.gw-item{backdrop-filter:blur(14px)}
.mood-card:hover{background-color:rgba(255,255,255,.08)}
.track-showcase{background:color-mix(in srgb,var(--ac2) 8%,transparent);border-color:var(--mint-200)}
.mini-track-item.clickable:hover{background:color-mix(in srgb,var(--ac2) 14%,transparent)}
.tag,.tabs,.tab-btn.active{background:rgba(255,255,255,.07);color:var(--mint-700)}
.tab-btn.active{color:#fff}
input[type="text"],input[type="email"],input[type="password"],select{background:rgba(255,255,255,.05);color:var(--text);border-color:var(--border)}
select option{background:#101417;color:#fff}
.modal{background:#0d1114;border-color:var(--border)}
.gw-ico{width:auto;height:auto;background:none;border-radius:0;font:italic 400 4.2rem/1 "Instrument Serif",Georgia,serif;color:var(--ac1);margin-bottom:8px}
.gw-stat b{font:italic 400 3.2rem/1 "Instrument Serif",Georgia,serif;color:var(--ac1)}
.gw-faq summary{color:var(--text)}
.gw-cta{background:linear-gradient(135deg,color-mix(in srgb,var(--ac2) 24%,transparent),rgba(34,211,238,.1));border:1px solid var(--mint-200);color:var(--text)}
.gw-cta p{color:var(--muted)}
.gw-cta .btn{background:linear-gradient(135deg,var(--ac1),var(--ac2));color:#04130c}
footer.gw-foot{background:#05080a;border-top:1px solid var(--border)}
.gw-rv{opacity:0;transform:translateY(26px);transition:opacity .8s ease,transform .8s ease}
.gw-rv.gw-in{opacity:1;transform:none}
@media(max-width:780px){.hero-card{min-height:62vh}}
`;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  var fl = document.createElement("link"); fl.rel = "stylesheet";
  fl.href = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap";
  document.head.appendChild(fl);

  document.querySelectorAll(".gw-ico").forEach(function (e) {
    var t = e.textContent.trim(); if (/^\d$/.test(t)) e.textContent = "0" + t;
  });

  try {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("gw-in"); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".gw-sec,.gw-stats,.gw-cta").forEach(function (e) { e.classList.add("gw-rv"); io.observe(e); });
  } catch (e) {}

  document.addEventListener("pointermove", function (e) {
    var c = e.target.closest && e.target.closest(".card,.gw-item,.gw-feat,.gw-stat,.gw-rec,.mood-card");
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--mx", (e.clientX - r.left) + "px");
    c.style.setProperty("--my", (e.clientY - r.top) + "px");
  });

  /* ფონი: წერტილებისგან შედგენილი ყურსასმენი, სქროლთან ერთად მოძრაობს; მაუსის ბურთი კვალით */
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var coarse = matchMedia("(pointer: coarse)").matches;
  var cv = document.createElement("canvas"); cv.id = "gwFx";
  document.body.insertBefore(cv, document.body.firstChild);
  var g = cv.getContext("2d"), W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2), orbR = 50;
  var orb = document.createElement("div"); orb.id = "gwOrb"; document.body.insertBefore(orb, cv.nextSibling);
  function resize() {
    W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; g.setTransform(DPR, 0, 0, DPR, 0, 0);
    orbR = Math.max(36, Math.min(62, W * 0.03)); orb.style.width = orb.style.height = orbR * 2 + "px";
  }
  resize(); addEventListener("resize", resize);

  function rgb(h) { var n = parseInt(h.slice(1), 16); return (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255); }
  var AC = rgb(PAL.a1);

  var B = [[], [], []];
  (function () {
    var s = 360, c = document.createElement("canvas"); c.width = c.height = s;
    var q = c.getContext("2d");
    function rr(x, y, w, h, r) { q.beginPath(); q.moveTo(x + r, y); q.arcTo(x + w, y, x + w, y + h, r); q.arcTo(x + w, y + h, x, y + h, r); q.arcTo(x, y + h, x, y, r); q.arcTo(x, y, x + w, y, r); q.closePath(); }
    q.lineCap = "round";
    var gr = q.createLinearGradient(40, 40, 320, 200); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#6b6b6b");
    q.strokeStyle = gr; q.lineWidth = 30; q.beginPath(); q.arc(180, 205, 128, Math.PI * 1.05, Math.PI * 1.95); q.stroke();
    q.strokeStyle = "rgba(255,255,255,.7)"; q.lineWidth = 8; q.beginPath(); q.arc(180, 205, 128, Math.PI * 1.12, Math.PI * 1.55); q.stroke();
    [[22, 0], [274, 1]].forEach(function (p) {
      var lg = q.createLinearGradient(p[0], 0, p[0] + 64, 0);
      lg.addColorStop(p[1] ? 1 : 0, "#fff"); lg.addColorStop(p[1] ? 0 : 1, "#4a4a4a");
      q.fillStyle = lg; rr(p[0], 170, 64, 132, 26); q.fill();
      q.fillStyle = "rgba(0,0,0,.55)"; rr(p[0] + (p[1] ? 4 : 26), 190, 34, 92, 16); q.fill();
    });
    var d = q.getImageData(0, 0, s, s).data;
    for (var y = 0; y < s; y += 2) for (var x = 0; x < s; x += 2) {
      var i = (y * s + x) * 4, a = d[i + 3] / 255; if (a < .1) continue;
      var l = (d[i] + d[i + 1] + d[i + 2]) / 765 * a;
      if (Math.random() < l * 0.95 + 0.05) B[l > .66 ? 0 : l > .33 ? 1 : 2].push([x / s, y / s]);
    }
  })();

  var stars = []; for (var k = 0; k < 450; k++) stars.push([Math.random(), Math.random(), Math.random()]);
  var mx = -999, my = -999, ox = -999, oy = -999, px = -999, py = -999, trail = [], rings = [], fr = 0, started = false;
  addEventListener("pointermove", function (e) {
    if (coarse) return;
    mx = e.clientX; my = e.clientY;
    if (!started) { started = true; ox = px = mx; oy = py = my; orb.style.opacity = 1; }
  });

  function frame() {
    fr++; g.clearRect(0, 0, W, H);
    var sy = window.scrollY, max = Math.max(1, document.documentElement.scrollHeight - H), pr = Math.min(sy / max, 1);
    var hm = document.getElementById("viewHome"), onHome = !hm || hm.classList.contains("active");
    var al = Math.max(.22, 1 - sy / (H * 1.3)) * (onHome ? 1 : .4);
    g.fillStyle = "rgba(255,255,255,.35)";
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i], y = ((s[1] * H - sy * (.04 + s[2] * .08)) % H + H) % H;
      g.fillRect(s[0] * W, y, s[2] > .85 ? 1.7 : 1, s[2] > .85 ? 1.7 : 1);
    }
    if (started) { ox += (mx - ox) * .12; oy += (my - oy) * .12; }
    var sp = Math.hypot(ox - px, oy - py); px = ox; py = oy;
    var mob = W < 780, size = Math.min(H * .95, W * (mob ? .9 : .55));
    var cx = W * (mob ? .5 : .76 - .34 * pr), cy = H * .5 - sy * .05;
    var ang = sy * .00035 - .08, ca = Math.cos(ang), sa = Math.sin(ang), ds = Math.max(1.1, size / 420), R = 150;
    var cols = ["rgba(245,245,240,", "rgba(205,210,205,", "rgba(150,158,152,"], aa = [.95, .75, .55];
    for (var b = 0; b < 3; b++) {
      g.fillStyle = cols[b] + (aa[b] * al) + ")";
      var arr = B[b];
      for (var j = 0; j < arr.length; j++) {
        var lx = (arr[j][0] - .5) * size, ly = (arr[j][1] - .5) * size;
        var x = cx + lx * ca - ly * sa, yy = cy + lx * sa + ly * ca;
        if (started) {
          var dx = x - ox, dy = yy - oy, dd = dx * dx + dy * dy;
          if (dd < R * R && dd > 1) { var r = Math.sqrt(dd), f = (R - r) / R; x += dx / r * f * f * 90; yy += dy / r * f * f * 90; }
        }
        g.fillRect(x, yy, ds, ds);
      }
    }
    if (started) {
      orb.style.transform = "translate(" + (ox - orbR) + "px," + (oy - orbR) + "px)";
      if (sp > .6) for (var n = 0; n < Math.min(4, 1 + (sp | 0)); n++)
        trail.push({ x: ox + (Math.random() - .5) * orbR, y: oy + (Math.random() - .5) * orbR, vx: (Math.random() - .5) * .8, vy: -Math.random() * .9, l: 1, s: 1 + Math.random() * 1.6 });
      if (sp > 5 && fr % 6 === 0) rings.push({ x: ox, y: oy, r: orbR * .7, a: .5 });
    }
    for (var t = trail.length - 1; t >= 0; t--) {
      var p = trail[t]; p.x += p.vx; p.y += p.vy; p.l -= .018;
      if (p.l <= 0) { trail.splice(t, 1); continue; }
      g.fillStyle = "rgba(" + AC + "," + (p.l * .85) + ")"; g.fillRect(p.x, p.y, p.s, p.s);
    }
    g.lineWidth = 1.2;
    for (var u = rings.length - 1; u >= 0; u--) {
      var o = rings[u]; o.r += 2.6; o.a -= .012;
      if (o.a <= 0) { rings.splice(u, 1); continue; }
      g.strokeStyle = "rgba(" + AC + "," + o.a + ")"; g.beginPath(); g.arc(o.x, o.y, o.r, 0, 6.283); g.stroke();
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  if (reduce) { frame(); addEventListener("scroll", frame); } else requestAnimationFrame(frame);
})(); } catch (e) { console.error('GreenWave block error', e); }

/* ===== ლოგო, ემოციების ხატულები, ხმით ჩაწერა და გოგონა-გიდი (v2) =====
   ეს ბლოკი ცვლის წინა ვერსიის ბოლო ბლოკს. ჰიროს ჩარჩო, ახალი ლოგო, ახალი ხატულები,
   ხმით ჩაწერა (ცოცხალი ტექსტით) და ანიმირებული გოგონა-გიდი, რომელიც გვერდის მიხედვით მიგითითებს. */
try { (function () {
  var CFG = { autoSend: true, autoSendDelay: 900 };   /* autoSend:false თუ არ გინდა ავტომატური გაგზავნა */

  var css = `
/* ჰიროს ტექსტი ჩარჩოში */
.hero-card{display:grid;grid-template-columns:minmax(0,1fr);align-content:center;justify-items:start;box-sizing:border-box;min-height:min(72vh,580px);padding:clamp(30px,5.5vw,68px) clamp(24px,6vw,76px);border:1px solid rgba(255,255,255,.12);border-radius:32px;background:linear-gradient(150deg,rgba(255,255,255,.06),rgba(255,255,255,.012) 60%);box-shadow:0 40px 90px -40px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.08)}
.hero-card>div:first-child{width:100%;max-width:min(580px,100%);display:flex;flex-direction:column;align-items:flex-start;gap:20px}
.hero-card>div:first-child>*{margin:0}
.hero-title{font-size:clamp(2.1rem,4.6vw,3.9rem);line-height:1.14;overflow-wrap:anywhere}
.hero-desc{max-width:34em;line-height:1.65}
@media(max-width:780px){.hero-card{min-height:0;border-radius:24px}}

/* ლოგო და ხატულები */
.brand-icon{background:none;box-shadow:none;width:40px;height:40px;border-radius:0;filter:drop-shadow(0 4px 14px color-mix(in srgb,var(--ac2) 45%,transparent))}
.brand-icon svg,.brand-icon img{display:block}
.gw-logo-img{display:block;width:40px;height:40px;border-radius:12px;object-fit:cover}
.gw-fab .gw-logo-img{width:100%;height:100%;border-radius:50%}
.brand .ai{font-style:normal;font-size:.62em;font-weight:800;padding:3px 8px;border-radius:8px;background:linear-gradient(135deg,var(--ac1),var(--ac2));color:#04130c;margin-left:7px}
.mood-illust{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;box-shadow:0 10px 24px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.3)}

/* ხმით ჩაწერა */
.gw-mic{gap:10px;position:relative}
.gw-mic svg{width:18px;height:18px}
.gw-mic .gw-bars{display:none;gap:2px;align-items:center;height:16px}
.gw-mic.rec .gw-bars{display:inline-flex}
.gw-mic.rec>svg{display:none}
.gw-bars i{width:3px;height:5px;border-radius:2px;background:#fff;animation:gwBar .8s ease-in-out infinite}
.gw-bars i:nth-child(2){animation-delay:.12s}.gw-bars i:nth-child(3){animation-delay:.24s}.gw-bars i:nth-child(4){animation-delay:.36s}
@keyframes gwBar{0%,100%{height:5px}50%{height:16px}}
.gw-mic.rec{background:linear-gradient(135deg,#fb7185,#ef4444);color:#fff;border-color:transparent;animation:gwPulse 1.2s infinite}
@keyframes gwPulse{0%{box-shadow:0 0 0 0 rgba(239,68,68,.55)}100%{box-shadow:0 0 0 16px rgba(239,68,68,0)}}
#gwLang{width:auto;padding:10px 12px;border-radius:12px;font-size:.88rem}
.gw-vh{font-size:.9rem;color:var(--muted);min-height:22px;margin-top:10px}.gw-vh b{color:var(--ac1)}

/* გოგონა-გიდი */
#gwBot{position:fixed;left:14px;bottom:8px;z-index:9990;display:flex;align-items:flex-end;gap:4px;pointer-events:none}
#gwBot>*{pointer-events:auto}
.gw-mascot{width:118px;height:136px;padding:0;border:0;background:none;cursor:pointer;filter:drop-shadow(0 12px 20px rgba(0,0,0,.6));animation:gwFloat 4.2s ease-in-out infinite;-webkit-tap-highlight-color:transparent}
.gw-mascot svg{width:100%;height:100%;overflow:visible;display:block}
.gw-mascot:focus-visible,.gw-b-btn:focus-visible,.gw-b-x:focus-visible,.gw-fab:focus-visible,.gw-minbtn:focus-visible{outline:2px solid var(--ac1);outline-offset:3px}
.gw-m-head{transform-origin:100px 160px;animation:gwSway 5s ease-in-out infinite}
.gw-m-eyes{transform-box:fill-box;transform-origin:center;animation:gwBlink 4.6s infinite}
.gw-pu{transition:transform .12s}
.gw-m-phones{transform-box:fill-box;transform-origin:center;animation:gwBeat .9s ease-in-out infinite}
.gw-m-mouth{transform-box:fill-box;transform-origin:center}
.gw-talking .gw-m-mouth{animation:gwTalk .28s ease-in-out infinite}
.gw-listen .gw-m-phones{animation-duration:.45s;filter:drop-shadow(0 0 8px var(--ac1))}
.gw-m-note{opacity:0;animation:gwNote 3.6s ease-out infinite}.gw-n2{animation-delay:1.8s}
#gwBub{position:relative;max-width:min(290px,calc(100vw - 150px));margin-bottom:58px;padding:14px 18px 12px 16px;border-radius:18px 18px 18px 4px;background:rgba(14,19,22,.94);backdrop-filter:blur(14px);color:var(--text);border:1px solid color-mix(in srgb,var(--ac1) 50%,transparent);box-shadow:0 18px 40px rgba(0,0,0,.55);font-size:.9rem;line-height:1.5;transform-origin:left bottom;animation:gwPop .3s cubic-bezier(.2,1.3,.4,1)}
#gwBub[hidden]{display:none}
.gw-b-text{min-height:22px}
.gw-b-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px}
.gw-b-dots{display:flex;gap:5px}.gw-b-dots i{width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.22)}.gw-b-dots i.on{background:var(--ac1)}
.gw-b-btn{cursor:pointer;font:inherit;font-size:.78rem;font-weight:700;padding:5px 12px;border-radius:999px;border:1px solid color-mix(in srgb,var(--ac1) 55%,transparent);background:color-mix(in srgb,var(--ac1) 14%,transparent);color:var(--ac1)}
.gw-b-btn:hover{background:color-mix(in srgb,var(--ac1) 26%,transparent)}
.gw-b-x{position:absolute;top:6px;right:8px;width:22px;height:22px;border:0;border-radius:50%;cursor:pointer;background:transparent;color:#8a9a94;font-size:16px;line-height:1}
.gw-b-x:hover{color:#fff;background:rgba(255,255,255,.08)}
.gw-minbtn{align-self:flex-start;margin-top:6px;margin-left:-10px;width:22px;height:22px;border-radius:50%;border:0;cursor:pointer;background:rgba(14,19,22,.85);color:#9fb0a9;font-size:14px;line-height:1;opacity:.55}
.gw-minbtn:hover{opacity:1;color:#fff}
.gw-fab{display:none;width:48px;height:48px;padding:5px;border-radius:50%;border:1px solid color-mix(in srgb,var(--ac1) 55%,transparent);background:#0d1114;cursor:pointer;box-shadow:0 10px 24px -8px rgba(0,0,0,.8)}
.gw-fab svg{width:100%;height:100%;display:block}
#gwBot.gw-min .gw-mascot,#gwBot.gw-min #gwBub,#gwBot.gw-min .gw-minbtn{display:none}
#gwBot.gw-min .gw-fab{display:block}
#gwRing{position:fixed;z-index:9980;pointer-events:none;border:2px solid var(--ac1);border-radius:16px;animation:gwRing 1.6s ease-out infinite;transition:top .2s,left .2s,width .2s,height .2s}
#gwRing[hidden]{display:none}
.gw-ring-l{position:absolute;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:.74rem;font-weight:700;padding:4px 10px;border-radius:999px;background:var(--ac1);color:#04130c}
@keyframes gwRing{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ac1) 55%,transparent)}100%{box-shadow:0 0 0 18px transparent}}
@keyframes gwFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes gwSway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}
@keyframes gwBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}
@keyframes gwBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.035)}}
@keyframes gwTalk{0%,100%{transform:scaleY(1)}50%{transform:scale(1.15,1.9)}}
@keyframes gwNote{0%{opacity:0;transform:translate(0,12px)}20%{opacity:1}100%{opacity:0;transform:translate(10px,-34px)}}
@keyframes gwPop{from{opacity:0;transform:scale(.7)}to{opacity:1;transform:scale(1)}}
@media(max-width:780px){.gw-mascot{width:84px;height:97px}#gwBot{left:6px;bottom:4px}#gwBub{margin-bottom:38px;font-size:.84rem}}
@media(prefers-reduced-motion:reduce){.gw-mascot,.gw-m-head,.gw-m-eyes,.gw-m-phones,.gw-m-note,#gwRing,#gwBub,.gw-mic.rec,.gw-bars i{animation:none!important}}
`;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var cs = getComputedStyle(document.documentElement);
  var A1 = cs.getPropertyValue("--ac1").trim() || "#34d399", A2 = cs.getPropertyValue("--ac2").trim() || "#10b981";
  var esc = function (v) { return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- ლოგო ---------- */
  var LOGO_DATA = "data:image/png;base64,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";
  function logo() {
    return '<img class="gw-logo-img" src="' + LOGO_DATA + '" width="40" height="40" alt="GreenWave AI logo">';
  }
  var bi = document.querySelector(".brand-icon"); if (bi) bi.innerHTML = logo("gwLgH");
  var bn = document.querySelector(".brand > span:last-child"); if (bn) bn.innerHTML = 'GreenWave<i class="ai">AI</i>';
  var fh = document.querySelector(".gw-foot-in h4");
  if (fh) fh.innerHTML = '<span style="display:inline-flex;align-items:center;gap:10px">' + logo("gwLgF") + '<span>GreenWave<i class="ai">AI</i></span></span>';
  document.querySelectorAll('link[rel~="icon"]').forEach(function (l) { l.remove(); });
  var fav = document.createElement("link"); fav.rel = "icon";
  fav.type = "image/png"; fav.href = LOGO_DATA;
  document.head.appendChild(fav);

  /* ---------- ემოციების ხატულები: ფოკუსი, ენერგია, სიმშვიდე, ნოსტალგია ---------- */
  var ICONS = [
    /* ფოკუსი: მიზნის წრეები */
    '<svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="16" cy="16" r="12" opacity=".4"/><circle cx="16" cy="16" r="7"/><circle cx="16" cy="16" r="2.4" fill="currentColor" stroke="none"/><path d="M16 1.5v3.5M16 27v3.5M1.5 16H5M27 16h3.5"/></svg>',
    /* ენერგია: ელვა */
    '<svg viewBox="0 0 32 32" width="30" height="30" fill="none"><path d="M18.5 2 7 18h7.2l-2 12L25 13.5h-7.6z" fill="currentColor"/><path d="M4 8l3 2M27 22l-3-1.5M26 6l-2.6 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".7"/></svg>',
    /* სიმშვიდე: მთვარე და ვარსკვლავები */
    '<svg viewBox="0 0 32 32" width="30" height="30" fill="none"><path d="M25 21a11 11 0 1 1-11-17 9 9 0 0 0 11 17z" fill="currentColor"/><path d="M24 5v5M21.5 7.5h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="15" r="1.4" fill="currentColor"/></svg>',
    /* ნოსტალგია: ვინილი */
    '<svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2"><circle cx="15" cy="17" r="11.5"/><circle cx="15" cy="17" r="7.6" opacity=".45" stroke-width="1.4"/><circle cx="15" cy="17" r="4.2" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r="1.3" fill="#07090b" stroke="none"/><path d="M26 2.5v5M23.5 5h5" stroke-linecap="round"/></svg>'
  ];
  document.querySelectorAll("#moodCards .mood-illust").forEach(function (el, i) {
    if (!ICONS[i]) return;
    el.style.background = "linear-gradient(150deg,#0e1713,#050807)";
    el.style.color = A1;
    el.style.border = "1px solid color-mix(in srgb," + A1 + " 45%,transparent)";
    el.style.boxShadow = "0 0 22px color-mix(in srgb," + A2 + " 22%,transparent),inset 0 1px 0 rgba(255,255,255,.08)";
    el.innerHTML = ICONS[i];
  });

  var input = $("moodInput"), findBtn = $("findTrackBtn");
  var cards = document.querySelectorAll("#moodCards .mood-card");
  function isPreset(v) { return Array.prototype.some.call(cards, function (c) { return c.dataset.mood === v; }); }

  /* ---------- ხმით ჩაწერა ---------- */
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition, rec = null, listening = false, got = false;
  if (input && findBtn) {
    var MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
    findBtn.insertAdjacentHTML("afterend", '<button type="button" class="btn btn-outline gw-mic" id="gwMicBtn" aria-pressed="false">' + MIC + '<span class="gw-bars"><i></i><i></i><i></i><i></i></span><span class="gw-lab">ხმით ჩაწერა</span></button><select id="gwLang" title="ენა" aria-label="ხმის ამოცნობის ენა"><option value="ka-GE">ქართული</option><option value="en-US">English</option></select>');
    input.insertAdjacentHTML("afterend", '<div class="gw-vh" id="gwVh" aria-live="polite"></div>');
    var mic = $("gwMicBtn"), vh = $("gwVh"), lang = $("gwLang");
    try { var sl = localStorage.getItem("gwLang"); if (sl) lang.value = sl; } catch (e) {}
    lang.addEventListener("change", function () { try { localStorage.setItem("gwLang", lang.value); } catch (e) {} });
    var label = function (t) { mic.querySelector(".gw-lab").textContent = t; };
    var setLive = function (on) {
      listening = on; mic.classList.toggle("rec", on); mic.setAttribute("aria-pressed", on ? "true" : "false");
      label(on ? "გაჩერება და გაგზავნა" : "ხმით ჩაწერა");
      var b = $("gwBot"); if (b) b.classList.toggle("gw-listen", on);
    };
    if (!SR) { vh.textContent = "ხმით ჩაწერა ამ ბრაუზერში მიუწვდომელია. სცადე Chrome ან Edge."; mic.disabled = true; lang.style.display = "none"; }
    mic.addEventListener("click", function () {
      if (!SR) return;
      if (listening) { try { rec.stop(); } catch (e) {} return; }
      got = false; rec = new SR(); rec.lang = lang.value; rec.interimResults = true; rec.continuous = false;
      rec.onstart = function () { setLive(true); vh.innerHTML = "<b>გისმენ...</b> თქვი, როგორი განწყობა გაქვს"; };
      rec.onresult = function (e) {
        var t = Array.prototype.map.call(e.results, function (r) { return r[0].transcript; }).join(" ").trim();
        if (t) { got = true; input.value = t; input.dispatchEvent(new Event("input", { bubbles: true })); vh.innerHTML = "„<b>" + esc(t) + "</b>“"; }
      };
      rec.onerror = function (e) {
        var m = { "not-allowed": "მიკროფონზე წვდომა დაბლოკილია. ბრაუზერის მისამართის ველთან ჩართე ნებართვა.", "service-not-allowed": "მიკროფონზე წვდომა დაბლოკილია. ბრაუზერის მისამართის ველთან ჩართე ნებართვა.", "no-speech": "ხმა ვერ გავიგე, სცადე თავიდან.", "audio-capture": "მიკროფონი ვერ მოიძებნა.", "network": "ხმის ამოცნობას ინტერნეტი სჭირდება.", "language-not-supported": "ამ ენაზე ხმის ამოცნობა არ არის მხარდაჭერილი, სცადე English." };
        vh.textContent = m[e.error] || ("შეცდომა: " + e.error); got = false;
      };
      rec.onend = function () {
        setLive(false);
        var t = input.value.trim();
        if (got && t.length > 1) {
          vh.innerHTML = "გავიგე: „<b>" + esc(t) + "</b>“" + (CFG.autoSend ? ". ვარჩევ სიმღერას..." : ". დააჭირე „სიმღერის შერჩევა“-ს.");
          if (CFG.autoSend) setTimeout(function () { findBtn.click(); }, CFG.autoSendDelay);
        }
      };
      try { rec.start(); } catch (err) {}
    });
  }

  /* ---------- გოგონა-გიდი ---------- */
  var BOT_SVG = '<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<g class="gw-m-body"><path d="M52 226c0-44 14-70 48-70s48 26 48 70z" fill="#2f9e92" stroke="#3a2a4a" stroke-width="3" stroke-linejoin="round"/>'
    + '<rect x="80" y="142" width="40" height="20" rx="10" fill="#2b8a80" stroke="#3a2a4a" stroke-width="3"/>'
    + '<path d="M100 178l4.2 8.6 9.4 1.3-6.8 6.6 1.7 9.4-8.5-4.5-8.5 4.5 1.7-9.4-6.8-6.6 9.4-1.3z" fill="#f5b841" stroke="#c98a14" stroke-width="1.5" stroke-linejoin="round"/>'
    + '<circle cx="84" cy="214" r="9" fill="#fcdcb8" stroke="#3a2a4a" stroke-width="3"/><circle cx="116" cy="214" r="9" fill="#fcdcb8" stroke="#3a2a4a" stroke-width="3"/></g>'
    + '<g class="gw-m-head"><path d="M36 104c-4 38 6 70 22 82h84c16-12 26-44 22-82 0-46-30-72-64-72s-60 26-64 72z" fill="#5a1f3a" stroke="#3a1f33" stroke-width="3"/>'
    + '<ellipse cx="100" cy="102" rx="45" ry="43" fill="#fcdcb8" stroke="#3a1f33" stroke-width="3"/>'
    + '<path d="M54 96c6-34 38-50 76-36 14 6 20 20 16 36-12-22-36-28-60-20-12 4-22 12-32 20z" fill="#7a2e4d" stroke="#3a1f33" stroke-width="3" stroke-linejoin="round"/>'
    + '<g class="gw-m-eyes"><g class="gw-pu"><ellipse cx="82" cy="108" rx="7.5" ry="9" fill="#4a1f3a"/><circle cx="84.5" cy="104" r="2.6" fill="#fff"/><ellipse cx="118" cy="108" rx="7.5" ry="9" fill="#4a1f3a"/><circle cx="120.5" cy="104" r="2.6" fill="#fff"/></g></g>'
    + '<ellipse cx="68" cy="124" rx="8" ry="5.5" fill="#f08a8a" opacity=".85"/><ellipse cx="132" cy="124" rx="8" ry="5.5" fill="#f08a8a" opacity=".85"/>'
    + '<path class="gw-m-mouth" d="M91 126q9 8 18 0" fill="none" stroke="#a23b52" stroke-width="3" stroke-linecap="round"/>'
    + '<g class="gw-m-phones"><path d="M46 102C42 34 158 34 154 102" fill="none" stroke="#3a2a4a" stroke-width="9" stroke-linecap="round"/><path d="M46 102C42 34 158 34 154 102" fill="none" stroke="#3aa99f" stroke-width="4.5" stroke-linecap="round"/>'
    + '<rect x="34" y="90" width="22" height="40" rx="11" fill="#3aa99f" stroke="#3a2a4a" stroke-width="3"/><rect x="34" y="101" width="22" height="14" fill="#f59e0b"/>'
    + '<rect x="144" y="90" width="22" height="40" rx="11" fill="#3aa99f" stroke="#3a2a4a" stroke-width="3"/><rect x="144" y="101" width="22" height="14" fill="#f59e0b"/></g></g>'
    + '<g class="gw-m-note gw-n1" fill="#34d399"><path d="M170 62v-16l12-3v14" stroke="#34d399" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="167" cy="63" r="4"/><circle cx="179" cy="57" r="4"/></g>'
    + '<g class="gw-m-note gw-n2" fill="#fcd34d"><path d="M22 70V56l10-2v11" stroke="#fcd34d" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="19.5" cy="71" r="3.6"/><circle cx="29.5" cy="66" r="3.6"/></g></svg>';

  var bot = document.createElement("div"); bot.id = "gwBot"; bot.setAttribute("role", "complementary"); bot.setAttribute("aria-label", "GreenWave გიდი");
  bot.innerHTML = '<button type="button" class="gw-mascot" aria-label="გიდი: დააჭირე რჩევისთვის">' + BOT_SVG + '</button>'
    + '<div id="gwBub" role="status" hidden><button type="button" class="gw-b-x" aria-label="დახურვა">×</button><div class="gw-b-text"></div><div class="gw-b-row"><div class="gw-b-dots"></div><button type="button" class="gw-b-btn">შემდეგი</button></div></div>'
    + '<button type="button" class="gw-minbtn" aria-label="გიდის დამალვა">–</button>'
    + '<button type="button" class="gw-fab" aria-label="გიდის გამოჩენა">' + logo("gwLgB") + '</button>';
  document.body.appendChild(bot);
  var ring = document.createElement("div"); ring.id = "gwRing"; ring.hidden = true; ring.innerHTML = '<span class="gw-ring-l"></span>'; document.body.appendChild(ring);

  var mascot = bot.querySelector(".gw-mascot"), bub = $("gwBub"), btxt = bub.querySelector(".gw-b-text"),
      bdots = bub.querySelector(".gw-b-dots"), bnext = bub.querySelector(".gw-b-btn"), rlab = ring.firstChild;
  try { if (localStorage.getItem("gwBotMin") === "1") bot.classList.add("gw-min"); } catch (e) {}

  /* გვერდისა და მდგომარეობის მიხედვით რჩევები */
  function ctx() {
    var m = $("authModal");
    if (m && m.classList.contains("open")) return { key: "auth", list: [{ t: "შეავსე მეილი და პაროლი, მერე დააჭირე ღილაკს.", s: "#authSubmitBtn", l: "დააჭირე" }] };
    if (listening) return { key: "listen", list: [{ t: "გისმენ! თქვი, როგორი განწყობა გაქვს. დასრულებისას თავად შევარჩევ სიმღერას.", s: "#gwMicBtn", l: "ჩაწერა მიდის" }] };
    var a = document.querySelector(".view.active"), id = a ? a.id : "";
    if (id === "viewHome") return { key: id, list: [
      { t: "გამარჯობა! მე გიდი ვარ. დააჭირე „დაწყებას“ და მუსიკას შენს განწყობას მოვარგებ.", s: "#startJourneyBtn", l: "აქ დააჭირე" },
      { t: "ზემოთ „პროფილში“ შენი შენახული სიმღერები და შეფასებები დაგხვდება.", s: "#openProfileBtn", l: "პროფილი" }] };
    if (id === "viewMood") {
      var v = input ? input.value.trim() : "";
      if (v && !isPreset(v)) return { key: "moodReady", list: [
        { t: "მზადაა! დააჭირე „სიმღერის შერჩევას“ და მოგიძებნი ტრეკს.", s: "#findTrackBtn", l: "შერჩევა" },
        { t: "გინდა სხვა სიტყვებით? შეგიძლია ტექსტი შეცვალო ან ხმით თქვა.", s: "#gwMicBtn", l: "ხმით თქმა" }] };
      return { key: id, list: [
        { t: "ჯერ აირჩიე განწყობა. რომელი ბარათი უფრო ჰგავს შენს ახლანდელ ხასიათს?", s: "#moodCards", l: "აირჩიე განწყობა" },
        { t: "ან თავად ჩაწერე, რას გრძნობ ან სად უსმენ, მაგალითად „საღამოს სირბილი“.", s: "#moodInput", l: "ჩაწერე აქ" },
        { t: "არ გინდა წერა? დააჭირე „ხმით ჩაწერას“ და უბრალოდ მითხარი.", s: "#gwMicBtn", l: "ხმით ჩაწერა" },
        { t: "მზად ხარ? „სიმღერის შერჩევა“ მოგიძებნის შესაფერის ტრეკს.", s: "#findTrackBtn", l: "შერჩევა" }] };
    }
    if (id === "viewEvaluate") return { key: id, list: [
      { t: "მოუსმინე ტრეკს ბმულზე და შეაფასე, რამდენად ერგება შენს განწყობას.", s: "#evalTrackTitle", l: "შენი ტრეკი" },
      { t: "შეაფასე და შეინახე შენს პროფილზე.", s: "#submitEvalBtn", l: "შენახვა" }] };
    if (id === "viewDone") return { key: id, list: [{ t: "ბრავო! სიმღერა შენს პროფილზეა. ნახე ან აირჩიე ახალი.", s: "#goProfileFromDoneBtn", l: "პროფილი" }] };
    if (id === "viewProfile") return { key: id, list: [{ t: "აქ შენი შენახული სიმღერებია. სცადე ახალი განწყობა!", s: "#profileNewPickBtn", l: "ახალი არჩევანი" }] };
    return { key: "default", list: [{ t: "მე აქ ვარ! დამაჭირე და გეტყვი, რა გააკეთო შემდეგ.", s: "", l: "" }] };
  }

  var S = { key: "", idx: 0, list: [], typing: 0, open: false };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function target() {
    var tip = S.list[S.idx]; if (!tip || !tip.s) return null;
    return document.querySelector(tip.s);
  }
  function placeRing() {
    var el = S.open ? target() : null;
    if (!el) { ring.hidden = true; return; }
    var r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0 || r.bottom < 0 || r.top > innerHeight) { ring.hidden = true; return; }
    ring.hidden = false;
    ring.style.left = (r.left - 6) + "px"; ring.style.top = (r.top - 6) + "px";
    ring.style.width = (r.width + 12) + "px"; ring.style.height = (r.height + 12) + "px";
    var tip = S.list[S.idx];
    rlab.textContent = tip.l || ""; rlab.style.display = tip.l ? "" : "none";
    var below = r.top < 44; rlab.style.top = below ? "auto" : "-30px"; rlab.style.bottom = below ? "-30px" : "auto";
  }
  function showTip(user) {
    if (bot.classList.contains("gw-min")) return;
    var tip = S.list[S.idx]; if (!tip) return;
    S.open = true; bub.hidden = false;
    bnext.style.display = bdots.style.display = S.list.length > 1 ? "" : "none";
    bdots.innerHTML = S.list.map(function (_, i) { return '<i class="' + (i === S.idx ? "on" : "") + '"></i>'; }).join("");
    clearInterval(S.typing);
    if (reduce) { btxt.textContent = tip.t; mascot.classList.remove("gw-talking"); }
    else {
      var n = 0; btxt.textContent = ""; mascot.classList.add("gw-talking");
      S.typing = setInterval(function () {
        n += 2; btxt.textContent = tip.t.slice(0, n);
        if (n >= tip.t.length) { clearInterval(S.typing); mascot.classList.remove("gw-talking"); }
      }, 22);
    }
    if (user) { var el = target(); if (el) { var r = el.getBoundingClientRect(); if (r.top < 60 || r.bottom > innerHeight - 60) el.scrollIntoView({ block: "center", behavior: "smooth" }); } }
    placeRing(); setTimeout(placeRing, 350);
  }
  function hideTip() { S.open = false; bub.hidden = true; ring.hidden = true; clearInterval(S.typing); mascot.classList.remove("gw-talking"); }

  mascot.addEventListener("click", function () {
    if (!S.open) showTip(true); else { S.idx = (S.idx + 1) % S.list.length; showTip(true); }
  });
  bnext.addEventListener("click", function () { S.idx = (S.idx + 1) % S.list.length; showTip(true); });
  bub.querySelector(".gw-b-x").addEventListener("click", hideTip);
  bot.querySelector(".gw-minbtn").addEventListener("click", function () { hideTip(); bot.classList.add("gw-min"); try { localStorage.setItem("gwBotMin", "1"); } catch (e) {} });
  bot.querySelector(".gw-fab").addEventListener("click", function () { bot.classList.remove("gw-min"); try { localStorage.setItem("gwBotMin", "0"); } catch (e) {} showTip(false); });

  /* თვალები კურსორს მიჰყვება */
  var pu = bot.querySelector(".gw-pu");
  addEventListener("pointermove", function (e) {
    var r = bot.getBoundingClientRect(), dx = e.clientX - (r.left + 60), dy = e.clientY - (r.top + r.height * .45), d = Math.hypot(dx, dy) || 1, k = Math.min(3.4, d / 60);
    if (pu) pu.style.transform = "translate(" + (dx / d * k) + "px," + (dy / d * k) + "px)";
  });
  addEventListener("scroll", placeRing, { passive: true });
  addEventListener("resize", placeRing);

  function poll() {
    var c = ctx();
    if (c.key !== S.key) { S.key = c.key; S.list = c.list; S.idx = 0; showTip(false); }
    else { S.list = c.list; if (S.idx >= S.list.length) S.idx = 0; placeRing(); }
  }
  setTimeout(function () { poll(); setInterval(poll, 400); }, 1200);
})(); } catch (e) { console.error('GreenWave block error', e); }

/* ===== პროფილზე შენახული სიმღერების ალბომის ყდები ===== */
try { (function () {
  if (typeof LOCAL_TRACK_CATALOG === "undefined") return;

  var st = document.createElement("style");
  st.textContent = ""
    + ".gw-sv-row{display:flex!important;align-items:center;gap:16px}"
    + ".gw-sv-cover{flex:0 0 auto;width:76px;height:76px;border-radius:14px;overflow:hidden;background:rgba(255,255,255,.06);box-shadow:0 10px 24px rgba(0,0,0,.4)}"
    + ".gw-sv-cover img{width:100%;height:100%;object-fit:cover;display:block}"
    + ".gw-sv-cover .gw-fb{width:100%;height:100%;aspect-ratio:auto}"
    + ".gw-sv-body{flex:1;min-width:0}"
    + "@media(max-width:560px){.gw-sv-cover{width:60px;height:60px;border-radius:12px}.gw-sv-row{gap:12px}}";
  document.head.appendChild(st);

  var norm = function (v) { return String(v || "").replace(/\s+/g, " ").trim().toLowerCase(); };
  var attr = function (v) { return String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); };
  var isReal = function (u) { return !!u && String(u).indexOf("/img/default/") === -1; };

  /* ბარათში ვპოულობთ ტრეკს: ჯერ კატალოგიდან (უგრძესი დამთხვევა), მერე შენახული ჩანაწერებიდან */
  function findTrack(text) {
    var t = norm(text), best = null;
    LOCAL_TRACK_CATALOG.forEach(function (c) {
      var n = norm(c.trackTitle);
      if (n && t.indexOf(n) > -1 && (!best || n.length > norm(best.trackTitle).length)) best = c;
    });
    return best;
  }
  function savedRecord(text) {
    var t = norm(text), list;
    try { list = userSavedTracks; } catch (e) { return null; }
    if (!list || !list.length) return null;
    var best = null;
    list.forEach(function (x) {
      var n = norm(x.track_title);
      if (n && t.indexOf(n) > -1 && (!best || n.length > norm(best.track_title).length)) best = x;
    });
    return best;
  }
  function fallbackTile(title) {
    if (typeof window.__gwFbBig === "function") return window.__gwFbBig(title);
    return '<div class="gw-fb" style="background:linear-gradient(135deg,#10b981,#0f766e)"><span>♪</span></div>';
  }

  function decorate(card) {
    card.setAttribute("data-gw-cover", "1");
    var text = card.textContent;
    var cat = findTrack(text), rec = savedRecord(text);
    var title = (cat && cat.trackTitle) || (rec && rec.track_title) || "";
    if (!title) { var h = card.querySelector("strong,h3,h4,b"); title = h ? h.textContent.trim() : ""; }
    var url = (rec && (rec.cover_url || rec.coverUrl || rec.cover)) || (cat && cat.coverUrl) || "";

    /* არსებულ შიგთავსს ვინახავთ ერთ კონტეინერში და ვინარჩუნებთ მის განლაგებას */
    var cs = getComputedStyle(card);
    var body = document.createElement("div");
    body.className = "gw-sv-body";
    ["display", "flexDirection", "flexWrap", "justifyContent", "alignItems", "gap", "gridTemplateColumns"].forEach(function (p) {
      body.style[p] = cs[p];
    });
    while (card.firstChild) body.appendChild(card.firstChild);

    var cover = document.createElement("div");
    cover.className = "gw-sv-cover";
    if (isReal(url)) {
      cover.innerHTML = '<img src="' + attr(url) + '" alt="' + attr(title) + '" loading="lazy" onerror="__gwImgFail(this)">';
    } else {
      cover.innerHTML = fallbackTile(title);
    }
    card.classList.add("gw-sv-row");
    card.appendChild(cover);
    card.appendChild(body);
  }

  function scan() {
    document.querySelectorAll(".saved-card:not([data-gw-cover])").forEach(function (c) {
      try { decorate(c); } catch (e) { c.setAttribute("data-gw-cover", "err"); console.error("GreenWave cover error", e); }
    });
  }
  scan();
  setInterval(scan, 700);
})(); } catch (e) { console.error('GreenWave block error', e); }
