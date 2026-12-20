# Project Mokujin

A guide site for playing every character in Tekken. Made by BISON.
Fan project, not affiliated with Bandai Namco.

## How to open it

Double-click `index.html`. No install needed.

## What each file does

| File or folder | What it does |
|---|---|
| `index.html` | Home page ("What is a Mokujin") |
| `roster.html` | Character grid with search and difficulty filter |
| `character.html` | One template that shows every character's guide |
| `glossary.html` | Table of shorthand terms |
| `data/roster.js` | The list of characters shown on the roster |
| `data/<name>.js` | One character's guide text (example: `data/anna.js`) |
| `data/glossary.js` | The glossary terms and their meanings |
| `css/theme.css` | **The look.** Colors, fonts, sizes. Edit this to restyle the site. |
| `css/base.css` | Layout. Uses the values from theme.css. |
| `js/` | Small scripts for the menu, roster, tooltips, and character page |
| `images/` | Character pictures |

## How to add a character

1. Copy `data/anna.js` and rename it, for example `data/shaheen.js`.
2. Replace the text inside. Change `MOKUJIN_CHARACTERS.anna` to `MOKUJIN_CHARACTERS.shaheen`.
3. Put the picture in `images/`.
4. Add one entry to `data/roster.js` with the same id (`shaheen`).

That is all. The roster and the character page pick it up on their own.

## Things still to fill in

- `patch` in each character file (shows as "Last checked" on the page)
- The glossary in `data/glossary.js` is empty on purpose for now. The Glossary page shows "coming soon" until terms are added (the file explains how).
