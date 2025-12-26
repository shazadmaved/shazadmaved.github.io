# Multi-page site

Run locally:

python3 -m http.server 5500

Open: http://localhost:5500

Structure:
- /partials/header.html and /partials/footer.html are included into each page via assets/js/include.js
- assets/css/styles.css holds the extracted inline CSS from the original page
