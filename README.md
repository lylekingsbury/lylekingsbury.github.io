# lylekingsbury.github.io

Personal academic site, published with GitHub Pages at <https://lylekingsbury.github.io>.
GitHub builds the site with Jekyll automatically after every commit (usually within a minute or two).

## Where things are

| To change…                                  | Edit                          |
| ------------------------------------------- | ----------------------------- |
| Overview text, research cards, teaching, honors, path | `index.html`        |
| Publications (list and research-card papers) | `_data/publications.yml`     |
| Name, role, links, navigation               | `_includes/sidebar.html`      |
| Colors, fonts, layout                       | `assets/css/site.css`         |
| Tab switching, nav highlight, figure sizing | `assets/js/site.js`           |
| Images                                      | `assets/img/`                 |
| CV and other PDFs                           | `assets/files/`               |
| Site title and description                  | `_config.yml`                 |

## Adding a paper

1. In `_data/publications.yml`, copy an existing entry and paste it under the right year (add a new `- year:` block if needed).
2. Edit its fields. The comments at the top of the file explain each one.
3. To also show it in a research card, give it an `id` and add that id to the matching `{% include papers.html ids="..." %}` line in `index.html`.

## Updating the CV

Upload the new PDF to `assets/files/` with the same name, `cv.pdf`, so it replaces the old one.

The "Last updated" footer is filled in automatically with the month of the latest build.
