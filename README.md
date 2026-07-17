# World Cup Hub

A fan hub for the 2030 FIFA World Cup — host countries and venues, a live countdown to
kickoff, and a way to follow your favorite national teams (saved locally in your browser).

Built with plain HTML, CSS, and JavaScript — no build step, no dependencies.

## Running locally

Open `index.html` directly in a browser, or serve the folder so relative paths behave
the same as a real deployment:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Notes

Host city, venue, and date information is sourced from FIFA and public reporting as of
mid-2026. The 2030 tournament's match schedule and qualified teams haven't been
announced yet, so this site intentionally doesn't invent fixtures — the "Follow a Team"
feature lets fans track any national team ahead of the draw.
