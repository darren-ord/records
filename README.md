# darrenord record collection

Files: index.html, collection.json (generated), update-collection.mjs

## Update the collection manually
1. Create a token: Discogs > Settings > Developers > Generate new token
2. Run:  DISCOGS_TOKEN=your_token node update-collection.mjs   (Node 18+)
   (Windows PowerShell:  $env:DISCOGS_TOKEN="your_token"; node update-collection.mjs)
3. Upload index.html + collection.json to your host.

To preview locally: `python3 -m http.server` then open http://localhost:8000
(opening index.html directly from disk will not work).

## Automatic daily updates (GitHub Pages)
Push these files to a GitHub repo, add the token as a repository secret named
DISCOGS (Settings > Secrets and variables > Actions), and the included
workflow refreshes collection.json every day.
