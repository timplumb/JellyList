JellyList v0.5.2.2 — https://jellylist.co.uk/

Deploy the website and app over HTTPS. Upload app assets, languages and i18n.js first, then index.html, sw.js and version.json last. Configure feedback mail privately using JELLYLIST_FEEDBACK_TO and JELLYLIST_FEEDBACK_FROM. Keep robots.txt and noindex until launch. A new domain requires a new connection and catalogue sync. See README.md. Language changes reload the cached interface without triggering a catalogue refresh.

Information timing records now store language-independent values. Legacy text records are removed; refresh to repopulate timings. Catalogue and last sync dates are retained.
