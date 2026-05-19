# 💍 Ravindu & Hasindi — Wedding Invitation Website

A cinematic, fully static Sri Lankan wedding invitation with a 4-stage intro sequence.

---

## ✨ Experience Flow

1. **Loading Screen** — Lotus bloom animation
2. **Invitation Cover** — Tap the glowing gold card to open
3. **Door Opening** — Ornate double doors swing open with sparkle burst
4. **Couple Scene** — Bride places ring on groom, hearts float
5. **Main Website** — Full wedding site with all sections

---

## 📁 File Structure

```
wedding/
├── index.html   ← Full HTML (all 4 stages + main site)
├── style.css    ← All styles (GPU-optimized, mobile-first)
├── script.js    ← Stage machine, canvas, countdown, RSVP
└── README.md
```

---

## 🚀 Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `rh-wedding-2027`)
2. Upload `index.html`, `style.css`, `script.js` to root
3. Go to **Settings → Pages**
4. Source: `main` branch, root `/`
5. Save — live at `https://yourusername.github.io/rh-wedding-2027/`

---

## 🚀 Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import your GitHub repo or drag-drop the folder
3. Framework: **Other**
4. Click **Deploy**
5. Custom domain available in Project Settings

---

## 📸 Adding Real Photos

Replace gallery placeholders in `index.html`:

```html
<!-- Find this inside a .gi div: -->
<div class="gph g1"><span>🌸</span><small>Photo 1</small></div>

<!-- Replace with: -->
<img src="your-photo.jpg" alt="Ravindu and Hasindi"
     loading="lazy" style="width:100%;height:100%;object-fit:cover;border-radius:12px">
```

---

## 🎨 Colours (CSS variables in style.css)

| Variable | Value     | Use              |
|----------|-----------|------------------|
| `--iv`   | `#FFFDF7` | Ivory background |
| `--go`   | `#D4AF37` | Antique gold     |
| `--ma`   | `#7A1F1F` | Deep maroon      |
| `--em`   | `#0F5C4D` | Emerald green    |
| `--ro`   | `#F9E7E7` | Soft rose        |

---

## 🗺️ Map Link

The "View Location" button links to:
`https://maps.app.goo.gl/qumTLMHFyZhzNeSR9`

Update this in `index.html` if the venue changes.

---

## 🎵 Music

The site generates a gentle ambient drone via Web Audio API.
To use a real audio file instead:
1. Add your MP3 to the folder
2. In `script.js`, replace the `initAudio()` function with:

```javascript
function initAudio(){
  if(audioCtx) return;
  const audio = new Audio('your-music.mp3');
  audio.loop = true;
  audio.volume = 0.4;
  window._weddingAudio = audio;
}
// Then in the click handler:
// musicOn ? audio.pause() : audio.play()
```

---

Made with ❤️ for Ravindu & Hasindi · 11 September 2027
