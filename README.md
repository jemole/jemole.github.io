# jemole.me

My personal site. GitHub Pages builds it on every commit: there is nothing to install.

## Add an entry

Open `_data/entries.yml` and paste a block at the top, under the comments:

```yaml
- year: 2027
  type: press
  title: "Title of the interview"
  where: "Name of the outlet"
  link: "https://..."
  image: "/img/archive/2027-outlet.jpg"
```

- `year`, `type` and `title` are required. Everything else is optional.
- `type` is one of `publication`, `talk`, `article`, `press`, `recognition` or `project`.
- Keep the two spaces at the start of each line, and the double quotes. If the title itself has double quotes, write them as `\"`.
- Upload the screenshot to `img/archive/` first. It is the copy that remains if the original page disappears.

Publications can also have:

```yaml
  authors: "Name One, Name Two"
  links:
    - name: "DOI"
      url: "https://doi.org/..."
```

Optional lines for any entry:

- `cover: true` shows its image next to the year in the archive (up to two per year).
- `lately: "Radio, 2027"` lists it under "Lately" on the home page, with that text. Remove the line from an older entry to make room.
- `featured: true` (projects) shows it large under "Lately". It needs a `text`.

## Add a year

Add a block at the top of `_data/years.yml` with the title of the year. If you forget, the entries still appear, without a title.

## Change the bio

Edit `index.html`.

## If something goes wrong

If a commit has a mistake in a `.yml` file, the site stays as it was and GitHub shows a red cross next to the commit, with the line that failed.

## Where things are

| Path | What it is |
|---|---|
| `_data/` | All the content of the archive |
| `index.html`, `archive/` | The two pages |
| `_layouts/`, `_includes/`, `assets/` | Templates, styles, script and font |
| `img/` | Images |
| `old_website/` | The previous site, kept as it was in December 2026 |
