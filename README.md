<p align="center">
  <img src="assets/banner.png" width="100%" alt="Arslan Khan, AI/ML engineer from Lucknow, B.Tech CSE (Data Science), class of 2028">
</p>

```console
$ whoami
arslan khan · from lucknow · b.tech cse (data science) at gl bajaj, greater noida · class of 2028

$ cat now.txt
looking for AI/ML and SDE internships

$ echo $BEST_HOURS
after 11 pm
```

I like building AI things that real people can open in a browser, not notebooks that only I can run. All three AI projects below are live, and each README shows how it actually works inside. The fourth one is where I got to play director.

**[Portfolio](https://arslan-portfolio-dusky.vercel.app)** · **[Resume](https://arslan-portfolio-dusky.vercel.app/resume.pdf)** · [LinkedIn](https://www.linkedin.com/in/arslan-khan-ab41b62ba/) · [LeetCode](https://leetcode.com/u/arslantechno05/) · [CodeChef](https://www.codechef.com/users/arslanml_dev) · arslantechno05@gmail.com

---

## Things I've built

<a href="https://github.com/ArslanML-Dev/mindstage"><img src="https://raw.githubusercontent.com/ArslanML-Dev/mindstage/main/docs/assets/banner.png" width="100%" alt="MindStage banner"></a>

**[MindStage](https://github.com/ArslanML-Dev/mindstage)** · [open it live](https://mindstage-ai.vercel.app)
A teacher uploads notes and Gemini turns them into a live, visual lesson. Students join with a 6-letter code and follow along over WebSockets, and their doubts are answered only from the teacher's notes (RAG on pgvector). Every lesson the model returns is checked against a strict Pydantic schema, and 47 tests run in CI.
`FastAPI` `PostgreSQL + pgvector` `Gemini` `WebSockets` `Next.js` `Docker`

<a href="https://github.com/ArslanML-Dev/biomantra"><img src="https://raw.githubusercontent.com/ArslanML-Dev/biomantra/master/docs/assets/banner.png" width="100%" alt="Bio Mantra banner"></a>

**[Bio Mantra](https://github.com/ArslanML-Dev/biomantra)** · [open it live](https://biomantra.vercel.app)
Forecasts tomorrow's PM2.5 for a campus and explains it in one plain sentence, in English or Hindi. LightGBM trained on 37,008 hourly readings gets 26% lower error than a persistence baseline (MAE 18.1 vs 24.3 µg/m³) and 77% recall on Poor-or-worse days. It also rewards eco-actions, checking each photo with YOLOv8, a geofence and a duplicate check before anyone gets points.
`LightGBM` `SHAP` `YOLOv8` `FastAPI` `React + Capacitor` `Docker`

<a href="https://github.com/ArslanML-Dev/yatra-ai"><img src="https://raw.githubusercontent.com/ArslanML-Dev/yatra-ai/master/docs/assets/banner.png" width="100%" alt="Yatra AI banner"></a>

**[Yatra AI](https://github.com/ArslanML-Dev/yatra-ai)** · [open it live](https://yatra-ai-xi.vercel.app)
Built for Smart India Hackathon 2026. You describe a Lucknow trip in one sentence, typed or spoken, and a rule-based NLU and itinerary engine turns it into a day-wise plan: places are scored, grouped into 4 km clusters so each day stays in one area, and fitted into time slots. You can then edit it by chatting ("make day 2 more relaxed"). Gemini reads the harder requests, the rule engine covers for it when there is no key, and 210 tests run in CI.
`TypeScript` `Next.js` `Gemini` `Leaflet + OpenStreetMap` `Web Speech API`

<a href="https://arslan-portfolio-dusky.vercel.app"><img src="assets/portfolio.jpg" width="100%" alt="Portfolio opening: the name Arslan Khan in metal letters in front of an eclipse"></a>

**[Portfolio](https://github.com/ArslanML-Dev/arslan-portfolio)** · [open it live](https://arslan-portfolio-dusky.vercel.app)
My own site, directed like a film. Every scene is drawn live in WebGL from the scroll position, so it plays forwards and backwards with no video files. The score is original and written in Python, the skills roll as end credits, and the same page still reads without WebGL or motion.
`JavaScript` `three.js` `GLSL` `Web Audio` `NumPy + SciPy`

---

## How the three AI projects fit together

They look unrelated, but each one is the same move: take something messy that a normal person says or uploads, and turn it into something checked and structured that they can act on.

```mermaid
flowchart LR
    a["Teacher's notes"]:::in --> b["Gemini lesson<br/>checked by a schema"]:::mid --> c["Live class<br/>MindStage"]:::out
    d["Hourly air + weather"]:::in --> e["LightGBM + SHAP<br/>one-line reason"]:::mid --> f["Tomorrow's air<br/>Bio Mantra"]:::out
    g["One sentence<br/>about a trip"]:::in --> h["Rule-based NLU<br/>+ itinerary engine"]:::mid --> i["Day-wise plan<br/>Yatra AI"]:::out

    classDef in fill:#e6f2fb,stroke:#3a8fd6,color:#0b2545
    classDef mid fill:#13315c,stroke:#13315c,color:#ffffff
    classDef out fill:#8ecae6,stroke:#13315c,color:#0b2545
```

## Competitive programming

- CodeChef **2-Star**, max rating **1574**, best rank **230** (Starters 269, Div 3), 31 rated contests
- **240+** problems solved on CodeChef and LeetCode
- Completed a 30-day DSA challenge in public on LinkedIn

## What I work with

```mermaid
mindmap
  root((Arslan))
    Languages
      Python
      SQL
    ML
      scikit-learn
      LightGBM
      SHAP
      PyTorch basics
      YOLOv8
      Pandas and NumPy
    GenAI
      RAG
      pgvector
      Gemini and OpenAI APIs
      Prompt engineering
    Backend and deploy
      FastAPI
      REST and WebSockets
      PostgreSQL
      Docker
      GitHub Actions
      Vercel and Render
```

## Outside code

I swim freestyle, and I design in Canva: posters for the IEEE student branch at my college, and a Canva Essentials certificate along the way. That's also why my repos have banners.
