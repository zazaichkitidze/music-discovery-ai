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
