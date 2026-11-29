# music-discovery-ai
# GreenWave AI — Music Discovery Web Application & AI Workflow

**GreenWave AI** არის მუსიკის აღმოჩენის ვებაპლიკაცია, რომელიც მომხმარებელს განწყობისა და კონტექსტის მიხედვით ურჩევს ტრეკებს, აჩვენებს მსგავს და განსხვავებულ სიმღერებს, უზრუნველყოფს პირდაპირ გადასვლას Free Music Archive (FMA) გვერდებზე, ალბომის/ტრეკის ყდების ჩვენებას და მომხმარებლის შეფასებების პროფილზე შენახვას.

---

## Live Links & Project Resources

* **Live Web App (GitHub Pages):** `https://zazaichkitidze.github.io/music-discovery-ai/`
* **Presentation Deck:** `GreenWave AI — Pitch Deck (1).pptx`
* **Survey / Research Form:** `https://docs.google.com/forms/d/e/1FAIpQLSdaeCWokwb-n5P0-pzYaqclD8Pg9REFo1MNEw6Jgmjmzv9Waw/viewform`
* **Google Sheets Dataset:** `https://docs.google.com/spreadsheets/d/1f6asX41uZQr10h4XgX7Kaq61WtS5mpX6HA9RYCHVm3I/edit?usp=sharing`
* **n8n Workflow JSON:** ``

---

## System Architecture & Workflow

სისტემა აერთიანებს ფრონტენდ ვებაპლიკაციას (`index.html`), Google Sheets მონაცემთა ბაზას და `n8n` ავტომატიზაციის ვორქფლოუს:

1. **Frontend (`index.html`):**
   * მომხმარებელი ირჩევს განწყობას/პარამეტრებს და აფასებს შემოთავაზებულ ტრეკს.
   * შეიცავს ჩაშენებულ 17-ტრეკიან ლოკალურ კატალოგს (`LOCAL_TRACK_CATALOG`, `TRK-01`–`TRK-17`) `url` და `coverUrl` ველებით, რაც უზრუნველყოფს აპლიკაციის მუშაობას ლოკალური fallback რეჟიმშიც.
2. **n8n Automation (`greenwave-recommend`):**
   * **Webhook (POST):** იღებს მომხმარებლის მოთხოვნას ფრონტენდიდან.
   * **If:** ამოწმებს პირობას და მარშრუტიზაციას უკეთებს ნაკადს (`true` / `false`).
   * **Get row(s) in sheet (Google Sheets):** კითხულობს ტრეკების ცხრილს (`Track_ID`, `Title`, `Artist`, `Mood_Tags`, `Genre`, `Audio_URL`, `coverUrl`).
   * **AI Agent + Google Gemini Chat Model:** მომხმარებლის პასუხსა და ცხრილის მონაცემებზე დაყრდნობით არჩევს შესაბამის ტრეკს და აყალიბებს რეკომენდაციას/ახსნას.
   * **Code in JavaScript:** ამუშავებს და აფორმატებს გამომავალ JSON სტრუქტურას ფრონტენდისთვის.
   * **Respond to Webhook1:** აბრუნებს საბოლოო პასუხს აპლიკაციაში.

> **შენიშვნა (n8n / AI კრედიტების სტატუსი):** ვორქფლოუ სრულად არის აწყობილი და ექსპორტირებული (`greenwave-recommend-workflow.json`). Live `n8n` endpoint-ზე კრედიტების/ლიმიტის ამოწურვის გამო სერვერული მოთხოვნებისას შესაძლოა დაფიქსირდეს `500` სტატუსი, რის დროსაც აპლიკაცია ეყრდნობა `LOCAL_TRACK_CATALOG` მონაცემებს (`TRK-01`–`TRK-17`), FMA ბმულებსა და ყდის სურათებს.

---

## Dataset Structure (17 Tracks: `TRK-01` – `TRK-17`)

თითოეული ტრეკი აღწერილია შემდეგი ძირითადი ველებით:
* `Track_ID` (`TRK-01` – `TRK-17`)
* `Title` & `Artist`
* `Genre` & `Mood_Tags`
* `Audio_URL` (`url`) — ბმული Free Music Archive ტრეკის გვერდზე
* `coverUrl` — ალბომის ან ტრეკის ყდის სურათის ბმული

---

## Repository Contents

* `index.html` — სრული ფრონტენდ აპლიკაცია, UI და `LOCAL_TRACK_CATALOG`
* `n8n/greenwave-recommend-workflow.json` — `n8n` ვორქფლოუს ექსპორტირებული JSON ფაილი
* `README.md` — პროექტის დოკუმენტაცია
```[cite: 6]

---

### 3. რა შეამოწმო `README.md`-ის შენახვამდე
* ჩასვი შენი რეალური ბმულები (`YOUR-USERNAME`, `YOUR-REPO`, პრეზენტაციის, გამოკითხვის და Google Sheets-ის ლინკები) და გადაამოწმე, რომ Google Sheets-ზე წვდომა ღიაა (`Viewer`).
* დარწმუნდი, რომ `.json` ფაილის გზა (`./n8n/greenwave-recommend-workflow.json` ან `./greenwave-recommend-workflow.json`) ზუსტად ემთხვევა იმ ადგილს, სადაც ფაილი ატვირთე.

გინდა, რომ შენს რეალურ ბმულებზე მორგებული საბოლოო `README.md` ტექსტიც აგიწყო, თუ ლინკებს თავად ჩასვამ?
