#!/bin/bash
# Install or update the site on the cPanel hosting. Run over SSH:
#   bash ~/repositories/couscous-meriem/update.sh
# It fetches the latest build from GitHub and copies it into the web folder.
# Files that exist only on the server (api/config.php, cPanel's .htaccess) are left alone.
set -e

REPO_DIR="$HOME/repositories/couscous-meriem"
WEB_DIR="${1:-$HOME/couscous}"

cd "$REPO_DIR"
git fetch --quiet --depth 1 origin deploy
git reset --quiet --hard FETCH_HEAD

mkdir -p "$WEB_DIR"
cp -a site/. "$WEB_DIR/"

echo "Site mis à jour dans $WEB_DIR ($(git log -1 --format=%s))"
if [ ! -f "$WEB_DIR/api/config.php" ]; then
  echo "ATTENTION : $WEB_DIR/api/config.php n'existe pas encore, les formulaires ne pourront pas envoyer de mail."
fi
