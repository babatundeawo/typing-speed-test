# TypeSprint

A fast, free typing speed test. Choose 15 seconds, 30 seconds, 1 minute or 2 minutes, type the text shown, and see your words per minute (WPM) and accuracy live.

**[Open the live site](https://babatundeawo.github.io/typing-speed-test/)**

## Features

- Live WPM, accuracy and a countdown ring
- Four test lengths, fresh random text every time
- Personal best per length and your last five results, saved on your device
- Light and dark themes that follow your system setting
- Installable on Android and iPhone, and works offline
- Keyboard friendly, no tracking, no third-party requests

## How to use it

Click the text box and start typing. The timer begins on your first key. Press Esc for new text. WPM counts correctly typed characters divided by five, per minute.

## Tech stack

Plain HTML, CSS and JavaScript with a service worker. No build step and no dependencies. Deployed with GitHub Actions to GitHub Pages. Uses system fonts.

## Project structure

```
site/            the website (published as-is)
  index.html     page
  style.css      design tokens and styles
  app.js         typing test logic
  sw.js          offline support
  manifest.webmanifest, icon.svg, icons/
.github/         deploy workflow and Dependabot
docs/            deployment notes
```

## License

MIT
