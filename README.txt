JellyList website 1.6 / app 0.5.1.4
Upload website files and app/ to the subdomain root. Keep robots.txt until launch.
Feedback requires PHP 8+, working mail(), and server environment variables JELLYLIST_FEEDBACK_TO and JELLYLIST_FEEDBACK_FROM (valid addresses). Configure these privately; sender should be authorised by your mail host. Until configured the form reports unavailable. Session throttling is basic, not robust bot protection. Review privacy notice with actual operator identity, retention, legal basis and hosting arrangements before launch.
Existing app caches are preserved; close all app tabs/windows and reopen online to activate new service worker. No need to clear site data.
Update changelog.html for each release.

Optional support links use https://buymeacoffee.com/timplumb directly. No payment scripts are loaded. Preserve any existing feedback configuration when deploying.

Application 0.5.1.4 — update maintenance release (website remains 1.6).
Deploy app/index.html, manifest and icons first, then sw.js and finally version.json. Include app/.htaccess if Apache permits mod_headers; otherwise configure equivalent revalidation headers. Do not overwrite your configured feedback.php. For future releases bump APP_VERSION in index.html, VERSION in sw.js and version.json together; never reuse a release number. Browser-native service worker checks still occur independently of the daily version check. Failed checks retry on subsequent launches/returns. A staged update activates when all old app windows close, or when Update now is selected. Other open tabs may need reopening. Close any active catalogue operations before updating.
Legacy recovery: visit /app-recovery.html online, click the button, then close old app windows and reopen /app/. This does not clear localStorage or IndexedDB. Test on Android and in airplane mode before public launch.

0.5.1.4: Regular-weight item titles and muted grey listing icons only. Upload in the order above; check for updates from Settings.
