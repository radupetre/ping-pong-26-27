# Radu joacă ping-pong 🏓

A small family page following my Central London Table Tennis League season (Division 6, Flick TTC 6).
Romanian by default, with an English switch.

Live: https://radupetre.github.io/ping-pong-26-27/

## How it works

Plain static files, no build step:

| File | What it is |
|---|---|
| `index.html`, `style.css`, `app.js` | The page. `app.js` builds everything from the two JSON files. |
| `data/season.json` | Results, team table, ranking, next fixture. Source: tabletennis365.com |
| `data/photos.json` | Team photos (edited by hand). |
| `images/` | Photo files. |

All stats (unbeaten streak, straight-set wins, Player of the Match count, points chart) are calculated
in the browser from `season.json`, so updating the data is enough.

## Adding a team photo

1. Upload the photo to `images/` (resize to ~1600px wide first; phone photos are large).
2. Add one line to `data/photos.json`, using the match date:

```json
{ "date": "2027-01-06", "image": "images/2027-01-06-tj.jpg", "ro": "Echipa după meciul cu TJ TTC 3", "en": "The team after playing TJ TTC 3" }
```

An optional `"thumb"` field can point to a smaller version for the timeline.

## Updating results (for now, by hand)

After a match night, add a new entry to `nights` in `data/season.json` (copy the previous one),
update `table`, `ranking`, `next` and `updated`. Games are listed in the order played; set scores are
written Radu-first (`"11-7 9-11 11-5 11-3"`). Points come from the head-to-head page on TT365.

## After changing `style.css` or `app.js`

Bump the `?v=` number on their links in `index.html`, so browsers fetch the new version straight away
instead of using a cached copy for up to 10 minutes.
