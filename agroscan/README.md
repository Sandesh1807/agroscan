# AgroScan 🌾

**An Offline-First Progressive Web App for Instant Crop Disease Detection**

> NO APP DOWNLOAD NEEDED — open one link in any phone browser and get an instant crop disease/pest diagnosis, even with zero internet.

Built for **Omnikon National Hackathon 2026** — Theme: *AgriTech & FoodTech*
Problem Statement ID: `Omni_AgriTech_2` — *Offline-Capable Crop Disease Detection*

Team: **404 Not Found**
Team Leader: Sandesh Suresh Mali

---

## 🧩 Problem

Crop diseases and pests devastate yields when not identified early, but farmers in
low-connectivity areas lack timely diagnostic support. Existing AI diagnosis tools
assume an app install + stable internet — both fail exactly where they're needed most.

## 💡 Proposed Solution

AgroScan is a **website** (Progressive Web App), not a native app:

- A farmer opens **one link** in any phone browser — no app-store download, no storage used.
- They photograph a crop leaf; an **on-device AI model** (TensorFlow.js) classifies the
  disease/pest instantly — even with **zero internet**.
- A **Service Worker** caches the app shell + model on first visit, so it keeps working
  fully offline afterward — a genuine offline website, not an app pretending to be one.
- **Zero-install, link-shareable** (works via SMS/WhatsApp) — removes app-store friction
  and phone-storage limits, the biggest adoption barriers in rural India.
- A **confidence-based hybrid pipeline**: high-confidence cases get an instant on-device
  diagnosis + voice advice; low-confidence cases queue locally and auto-sync to an expert
  once back online.
- **Voice guidance** in the farmer's regional language for accessibility.

## 🏗️ System Architecture

**Technologies used**

| Layer | Tech |
|---|---|
| Frontend / PWA | React.js (Vite) + TensorFlow.js — in-browser, on-device inference |
| Offline caching | Workbox Service Worker — caches app shell & model, works fully offline after first visit |
| Local storage | IndexedDB — disease/treatment knowledge base + queue of unsynced photos |
| Accessibility | Web Speech API — regional-language voice guidance |
| Optional backend | Node.js + Express + MongoDB — expert-verification sync when online |

**How it works**

```
Open Website  →  Capture Leaf Photo  →  On-Device AI (TF.js)
(tap shared     (in-browser camera,      (inference + confidence
 link, no        works offline)           check, all in-browser)
 install)                                        │
                                    ┌─────────────┴─────────────┐
                                    ▼                           ▼
                             High Confidence              Low Confidence
                        Instant diagnosis + voice      Queued in IndexedDB,
                          advice, in the browser      auto-synced to expert
                                                          once back online
```

## ✅ Feasibility

A quantized MobileNetV3 model runs in-browser in under 300ms on a mid-range smartphone.
The Cache API + Service Worker are mature, standard browser features — a true
offline-first website is realistic within the hackathon timeframe.

**Risks & mitigations**

| Challenge | Mitigation |
|---|---|
| Model download size on first visit | Compress model to ~5–8MB, cached once, reused forever |
| Camera/offline behavior varies across browsers | Progressive enhancement, core flow tested on top 3 browsers |
| Visually similar diseases misclassified | MVP scope: top 5–6 diseases across 3 major crops first |
| iOS Safari has weaker offline/PWA support | Fallback to a lightweight server-sync path for iOS |

## 🌍 Impact & Benefits

Smallholder and remote farmers get an instant, free, expert-quality diagnosis by tapping
a shared link — no app-store account, no storage burden, no waiting for connectivity or
an agronomist.

- **Zero install** — one SMS/WhatsApp link reaches any smartphone instantly
- **Economic** — cuts yield loss and unnecessary pesticide spend through early diagnosis
- **Social** — voice guidance in regional languages makes it usable by low-literacy farmers
- **Environmental** — precision treatment advice reduces pesticide overuse and runoff

## 📚 Research & References

- **PlantVillage Dataset** (Kaggle/GitHub) — open-source crop disease image dataset used to train the base classification model
- **TensorFlow.js Documentation** (tensorflow.org/js) — converting and running the model client-side in-browser
- **Workbox / Service Worker Docs** (web.dev) — building a fully offline-capable PWA
- **ICAR / State Agriculture Department Advisories** — verified treatment & pesticide-dosage recommendation content
- **IEEE / research literature on CNN-based plant disease detection** — model architecture and transfer-learning approach

---

## 🚀 Getting Started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build
npm run preview   # preview the production build
```

Open the printed local URL on your phone (same Wi-Fi) or deploy `dist/` to any static
host (Vercel/Netlify/GitHub Pages) — once loaded, turn off Wi-Fi and reload to confirm
it still works offline.

## 📁 Project Structure

```
agroscan/
├── public/
│   ├── manifest.json       # PWA manifest (installable, offline metadata)
│   └── icons/              # app icons for PWA install prompt
├── src/
│   ├── components/
│   │   ├── CameraCapture.jsx   # in-browser camera / photo upload
│   │   ├── ResultCard.jsx      # diagnosis result + confidence + voice
│   │   └── SyncQueue.jsx       # low-confidence queue + sync status
│   ├── utils/
│   │   ├── classifier.js       # TensorFlow.js model loading + inference
│   │   ├── db.js               # IndexedDB helpers (queue, knowledge base)
│   │   └── voice.js            # Web Speech API wrapper
│   ├── App.jsx
│   └── main.jsx
├── service-worker.js        # Workbox offline caching
├── index.html
└── package.json
```

## 🗺️ Roadmap (post-hackathon)

- [ ] Train/quantize MobileNetV3 on PlantVillage for top 5–6 diseases, 3 crops
- [ ] Wire up real TF.js inference in `classifier.js`
- [ ] Expert-verification backend (Node.js + Express + MongoDB)
- [ ] Regional-language voice packs
- [ ] iOS Safari fallback sync path

---

*One mission. Build the impossible.* — Omnikon National Hackathon 2026
