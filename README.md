# AI Inauguration - Blood Donation Camp
NSS Karayogam Avarma (No. 361) and Mattapallikkunnu Residents Association, with IMA Blood Centre Ernakulam.
A full-screen stage web app: an AI orb speaks (Malayalam audio) with synced subtitles and a voice spectrum, then lights a traditional Nilavilakku.

## Run locally
The app must be served over http (opening index.html with a double-click will play audio, but the voice spectrum will not move).

    npm start          # needs Node.js; opens http://localhost:5173
    # or: python3 -m http.server 5173

## Operator keys
Space / Enter = next | I = inauguration | R = replay | M = paste a message (subtitles only) | T = audio files | F = fullscreen

## Go live (GitHub Pages)
1. Create a repository on GitHub and push this folder to `main`.
2. Settings > Pages > Source: **GitHub Actions**.
3. Each push to `main` deploys automatically: https://<user>.github.io/<repo>/

## Files
- `index.html`, `style.css`, `app.js` - the app (no build step, no dependencies)
- `assets/audio/part1-4.mp3` - ElevenLabs voice (Manikandan). Replace a file to change the speech.
- `assets/banner.jpg` - camp banner
- Subtitle text and timings: `L` and `T` arrays at the top of `app.js` (T = start second of each subtitle line).
