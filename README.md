# Studiq

A responsive, installable study planner based on the uploaded `Strategy for Class 12` Word document. The preparation window is 20 December 2026 to 15 February 2027. The study workflow covers one-shot lectures, chapter weightage, concise notes, five years of chapter-wise PYQs, and intensive sample-paper practice.

## Run locally
Open `index.html` in a modern browser. Checklist progress and journal entries save in that browser's local storage.

## Install as a mobile app (Android)
1. Upload the contents of this folder to a static HTTPS host (GitHub Pages, Netlify or Vercel).
2. Open the hosted URL in Chrome on your Android phone.
3. Open Chrome's menu and choose **Install app** or **Add to Home screen**.
4. Launch it from your home screen. The service worker caches the app shell for offline use.

PWA installation and offline caching require HTTPS (localhost is also accepted for development); opening the HTML file directly is not enough to install the app.

## Data and backups
Progress and journal entries are stored locally in the browser on the device. The journal includes a simple session stopwatch; use its elapsed minutes when logging a study entry. Use **Backup progress** to download a JSON backup and **Restore backup** to restore it. Back up before clearing browser data or changing devices. The app does not sync automatically between devices.

## Source fidelity
The syllabus structure and three preparation phases follow the supplied Word document. Unit labels are retained as numbers because the source does not provide chapter titles. The 97-unit count excludes unnumbered English Language topics.
