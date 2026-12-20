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
| `about.html` | The "Who is Bison?" page |
| `data/roster.js` | The list of characters shown on the roster |
| `data/<name>.js` | One character's guide text (example: `data/anna.js`) |
| `data/glossary.js` | The glossary terms and their meanings |
| `data/about.js` | **All the words on the "Who is Bison?" page.** Edit this to change them. |
| `css/theme.css` | **The look.** Colors, fonts, sizes, and the four looks. Edit this to restyle the site. |
| `css/base.css` | Layout. Uses the values from theme.css. |
| `js/` | Small scripts for the menu, Style button, roster, tooltips, character page and about page |
| `js/theme-init.js` | Remembers the visitor's look and applies it before the page draws |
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

## The Style button

The Style button in the header lets visitors pick **Clean** or **Dojo wood**, and
**Match my device**, **Light** or **Dark**. That is four looks. Their choice is saved in their
own browser. First-time visitors get Clean, following their device's light/dark setting.

The colors for each look are in `css/theme.css`, one block per look. To change the default
look, edit `DEFAULT` near the top of `js/theme-init.js`.

## How to edit the "Who is Bison?" page

Open `data/about.js`, change the words between the quote marks, save, and refresh the page.
To add a photo, put it in `images/` and write its path in `photo` (for example `"images/bison.jpg"`).
