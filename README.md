<p align="center">
  <a href="https://arslan-portfolio-dusky.vercel.app"><img src="assets/banner.jpg" width="100%" alt="Arslan Khan: AI you can open and use. The name inside an eclipse"></a>
</p>

<p align="center">
  <b><a href="https://arslan-portfolio-dusky.vercel.app">Portfolio</a></b> &nbsp;·&nbsp;
  <b><a href="https://arslan-portfolio-dusky.vercel.app/resume.pdf">Resume</a></b> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/arslan-khan-ab41b62ba/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://leetcode.com/u/arslantechno05/">LeetCode</a> &nbsp;·&nbsp;
  <a href="https://www.codechef.com/users/arslanml_dev">CodeChef</a> &nbsp;·&nbsp;
  <a href="mailto:arslantechno05@gmail.com">Email</a>
</p>

I'm Arslan, from Lucknow, studying B.Tech CSE (Data Science) at GL Bajaj, Greater Noida, class of 2028. I build AI things that people can open in a browser, and all of these are live. **I'm looking for AI/ML and SDE internships.**

| Project | What it does | See it |
|:--|:--|:--|
| **Yatranama** | One sentence becomes a day-by-day trip in Lucknow | [Site](https://yatra-ai-xi.vercel.app) · [Android](https://yatra-ai-xi.vercel.app/app) · [Code](https://github.com/ArslanML-Dev/yatra-ai) · [How it works](https://github.com/ArslanML-Dev/yatra-ai/blob/master/docs/README.md) |
| **MindStage** | Bring the spark back to class: a topic or a teacher's notes become a visual lesson | [Site](https://mindstage-ai.vercel.app) · [Code](https://github.com/ArslanML-Dev/mindstage) · [How it works](https://github.com/ArslanML-Dev/mindstage/blob/main/docs/README.md) |
| **Bio Mantra** | Level up where you live: know your air, act on it, and grow a tree together | [Site](https://biomantra.vercel.app) · [Android](https://github.com/ArslanML-Dev/biomantra/releases/tag/android) · [Code](https://github.com/ArslanML-Dev/biomantra) · [How it works](https://github.com/ArslanML-Dev/biomantra/blob/master/docs/README.md) |

Each one says in its README what didn't work and what it still can't do.

<h3 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/headings/built-dark.svg">
    <img src="assets/headings/built-light.svg" width="460" alt="Things I've built">
  </picture>
</h3>

<p align="center">
  <a href="https://github.com/ArslanML-Dev/yatra-ai">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/ArslanML-Dev/yatra-ai/master/docs/assets/hero.jpg">
      <img src="https://raw.githubusercontent.com/ArslanML-Dev/yatra-ai/master/docs/assets/hero.webp" width="100%" alt="Yatranama: India, starting with Lucknow. Rumi Darwaza in lights, while a day passes in the sky">
    </picture>
  </a>
</p>

**Yatranama** (formerly Yatra AI) is my main project, and I'm still building it: a personalised AI travel companion for India, starting with Lucknow. You describe a Lucknow trip in one sentence, in English, Hindi or Hinglish, and get a plan for 1 to 15 days. Gemini may only choose from real places, and a rule engine I wrote plans the trip when Gemini can't. Opening hours show their source, and say so when nobody could confirm them. The [test results](https://github.com/ArslanML-Dev/yatra-ai/blob/master/docs/engineering/planner-eval-results.md) include what it gets wrong. It also has metro walks, trains, spoken directions in 17 languages, and an SOS page that works offline. New this week: ask about any Indian city, a festival calendar, a walk mode that keeps the map offline, and a story every Monday. An early version was built for Smart India Hackathon 2026.

TypeScript · Next.js · Gemini · Leaflet and MapLibre · Supabase

**[Open Yatranama](https://yatra-ai-xi.vercel.app)** &nbsp;·&nbsp; [Code](https://github.com/ArslanML-Dev/yatra-ai)

<br>

<p align="center">
  <a href="https://github.com/ArslanML-Dev/mindstage"><img src="https://raw.githubusercontent.com/ArslanML-Dev/mindstage/main/docs/assets/banner.jpg" width="100%" alt="MindStage: bring the spark back to class"></a>
</p>

A teacher names a topic or uploads their own PowerPoint, PDF, Word file or handwritten notes, and Gemini turns them into a live, visual lesson with realistic 3D models and diagrams the class can touch. The teacher can write anywhere on it. Students can join with a 6-letter code and follow over WebSockets, and their doubts are answered only from the teacher's notes (RAG on pgvector). They can ask by voice and read in English or 11 Indian languages. Every lesson the model returns is checked against a strict Pydantic schema.

FastAPI · PostgreSQL and pgvector · Gemini · WebSockets · Next.js · Docker

**[Open MindStage](https://mindstage-ai.vercel.app)** &nbsp;·&nbsp; [Code](https://github.com/ArslanML-Dev/mindstage)

<br>

<p align="center">
  <a href="https://github.com/ArslanML-Dev/biomantra"><img src="https://raw.githubusercontent.com/ArslanML-Dev/biomantra/master/docs/assets/banner.jpg" width="100%" alt="Bio Mantra: level up where you live"></a>
</p>

Turns what climate scientists say into plain words and one thing to do, for any village, town or city in India, in English or Hindi. Its own forecast model for Greater Noida, LightGBM trained on 37,008 hourly readings, was tested on two years of days with the weather forecasts of those days: 18.6 µg/m³ off on average from the CAMS air model it learned from, against 21.4 for "same as the last 24 hours" and 25.6 for "same as now". Against the ground station it is 40 off, and [the full test](https://github.com/ArslanML-Dev/biomantra/blob/master/docs/EVALUATION.md) says why. It also rewards eco-actions, checking each photo's content (YOLOv8, still weak in our test), its time and place, and for duplicates. For someone who can't read, there is a version in [big photos with a Hindi voice](https://biomantra.vercel.app/easy).

LightGBM · SHAP · YOLOv8 · FastAPI · React and Capacitor · Docker

**[Open Bio Mantra](https://biomantra.vercel.app)** &nbsp;·&nbsp; [Code](https://github.com/ArslanML-Dev/biomantra)

<br>

My [portfolio](https://arslan-portfolio-dusky.vercel.app) is the fourth: one page, directed as a short film that you play by scrolling, drawn live in WebGL. [Code](https://github.com/ArslanML-Dev/arslan-portfolio)

<h3 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/headings/contests-dark.svg">
    <img src="assets/headings/contests-light.svg" width="460" alt="Contests">
  </picture>
</h3>

CodeChef 2-star with a highest rating of **1533** and a best rank of **230** (Starters 269, Div 3), over 31 rated contests. **240+** problems solved on CodeChef and LeetCode, and a 30-day DSA challenge finished in public on LinkedIn.

<h3 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/headings/tools-dark.svg">
    <img src="assets/headings/tools-light.svg" width="460" alt="Tools">
  </picture>
</h3>

**Languages:** Python, SQL<br>
**ML:** scikit-learn, LightGBM, SHAP, YOLOv8, Pandas, NumPy, PyTorch basics<br>
**GenAI:** RAG, pgvector, Gemini and OpenAI APIs, prompt engineering<br>
**Backend and deploy:** FastAPI, REST, WebSockets, PostgreSQL, Docker, GitHub Actions, Vercel, Render

<h3 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/headings/outside-code-dark.svg">
    <img src="assets/headings/outside-code-light.svg" width="460" alt="Outside code">
  </picture>
</h3>

I swim freestyle, and I design in Canva: posters for the IEEE student branch at my college, and a Canva Essentials certificate along the way.

---

<p align="center">
  Rumi Darwaza photo: <a href="https://commons.wikimedia.org/wiki/File:Rumi_Darwaza_at_Night.JPG">Kthankbye, CC BY-SA 4.0</a>, sky replaced<br>
  Campus photo: Him2586, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, haze added
</p>
