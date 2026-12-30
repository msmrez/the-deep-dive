#!/bin/sh
# Build the site and upload it to thedeepdive.cls9.com.
# Usage: DEPLOY_HOST=user@host SSH_KEY=/path/to/key site/deploy.sh
set -e
: "${DEPLOY_HOST:?set it to user@host of the web server}"
: "${SSH_KEY:?set it to the path of your SSH private key}"
cd "$(dirname "$0")/.."
python3 site/build.py
rsync -az --delete -e "ssh -i $SSH_KEY" \
  site/dist/ "$DEPLOY_HOST:/var/www/thedeepdive.cls9.com/"
ssh -i "$SSH_KEY" "$DEPLOY_HOST" \
  'chown -R www-data:www-data /var/www/thedeepdive.cls9.com'
echo "https://thedeepdive.cls9.com"
