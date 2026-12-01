# JellyList

**Your Jellyfin library. Wherever you go.**

JellyList is a lightweight, offline-first companion for Jellyfin. It lets you check your film, television and music collection while away from home, without needing to expose your Jellyfin server to the internet.

[Project website](https://jellylist.co.uk/) · [Launch JellyList](https://jellylist.co.uk/app/) · [Getting started](https://jellylist.co.uk/getting-started.html)

## Features

- Search and browse selected Jellyfin libraries.
- See which television seasons you own.
- Optionally cache cover artwork for offline browsing.
- Install as a progressive web app on compatible browsers.
- Refresh your catalogue when connected to your server.
- Receive application updates without downloading your catalogue again.

## Getting started

1. Connect to the same network as your Jellyfin server.
2. Create an API key in the Jellyfin administration dashboard.
3. Open JellyList and enter your server address and API key.
4. Test the connection, allow local network access if prompted, select your libraries and synchronise.
5. Once synchronised, browse your cached catalogue offline.

Keep your API key private. JellyList stores connection details and catalogue data in your browser and communicates directly with your Jellyfin server. No JellyList account is required. JellyList is a catalogue, not a media player.

## Development

The current development build is v0.5.2.2 (website v1.6). The app uses plain HTML, CSS and JavaScript, browser storage and a service worker, with no build step or application backend. Self-hosting requires an HTTPS origin for normal service worker operation. The optional website feedback form requires PHP 8+ and private mail configuration.

Chrome on macOS and Android has been tested; other browsers may have different local-network access restrictions. See the website for compatibility information.

Report problems or suggest improvements via [GitHub Issues](https://github.com/timplumb/JellyList/issues). Never include API keys or private catalogue information in reports.

## Licence

JellyList is licensed under the [GNU Affero General Public License v3.0](LICENSE) (AGPL-3.0-only).

JellyList is an independent project and is not affiliated with [Jellyfin](https://jellyfin.org/).

## Translations

Language dictionaries are in `app/languages/`. Use `en.json` as the master, preserve keys and placeholders, and use UTF-8. English, French and German are bundled for offline use.

Information timing records now store language-independent values. Legacy text records are removed; refresh to repopulate timings. Catalogue and last sync dates are retained.
