# happy_new_year_2027.github.io
 I am Arjun Murmu Wish you the happy new year 2027
# 🎉 Happy New Year 2027: Interactive Wishing Website

A small interactive website that wishes friends, family and visitors a happy 2027. The visitor enters a name, chooses a relation, opens a gift, plays a puzzle and reveals message cards.

## ✨ Features

- Personal message for each relation: Friend, Family, Sister, Brother, Mom / Dad, Love, Teacher and Other
- "Advance Happy New Year" before midnight, "Happy New Year" from 1 January 2027
- Live countdown based on the visitor's own device clock
- Animated gift box, fireworks, balloons and typing effect
- 3×3 sliding number puzzle with a move counter, shuffle and skip
- 4 sweet wish cards and 8 cards on lessons, career, motivation and more
- Sound effects, a New Year song and a mute button
- Optional YouTube video
- Works on phones and computers

## 🛠️ Technology Used

| Technology | Used for |
|---|---|
| HTML5 | Page structure and screens |
| CSS3 | Layout (Flexbox, Grid), gradients, animations, card flips, responsive design |
| JavaScript (no frameworks) | Screen flow, countdown, puzzle and cards |
| Canvas API | Fireworks |
| Web Audio API | Sound effects and the song |
| YouTube embed | New Year video |

No installation, build step, backend or database is needed.

## 📁 Project Structure

```
├── index.html   # All the screens
├── style.css    # Design and animations
├── script.js    # Logic, messages and sounds
└── README.md    # Project details
```

## 🔄 Workflow

```mermaid
flowchart TD
    A[Enter name and choose relation] --> B[Open the gift box]
    B --> C[New Year wish, countdown and fireworks]
    C --> D[Sliding puzzle: solve or skip]
    D --> E[4 sweet wish cards]
    E --> F[8 lesson and motivation cards]
    F -->|All 8 opened| G[Victory sound and New Year song]
    G --> H[YouTube video]
    H --> I[Thank-you message]
    I -->|Play again| A
```

For the **Other** relation, the name is optional and the visitor is greeted as an anonymous person.

## ▶️ How to Run

1. Keep all the files in the same folder.
2. Open `index.html` in a web browser.

## ⚙️ Customise

| What to change | Where |
|---|---|
| Relation messages | `messages` in `script.js` |
| Card text | `sweetData` and `lessonData` in `script.js` |
| YouTube video | `YOUTUBE_LINK` in `script.js` |
| Your own song | Add `song.mp3` and set `SONG_FILE = "song.mp3"` |
| Footer | `<footer>` in `index.html` |

To add a new relation, add a radio button in `index.html` and a message with the same key in `script.js`.

## 🌐 Publish with GitHub Pages

1. Create a GitHub repository and upload the files.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a short wait, share the link shown on that page.

## 📝 Notes

- The song is an instrumental of *Auld Lang Syne*, generated in the browser.
- Browsers allow sound only after the visitor taps or clicks.
- An embedded YouTube video may not play when the page is opened directly from a computer. Use the hosted link or the **Watch on YouTube** button.

---

© 2026 Stitched by **arjunmurmu191**
