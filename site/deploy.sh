#!/bin/sh
# Build the site and upload it to thedeepdive.cls9.com.
# Usage: site/deploy.sh   (SSH_KEY overrides the key, default ~/Desktop/privatekey.pem)
set -e
cd "$(dirname "$0")/.."
python3 site/build.py
rsync -az --delete -e "ssh -i ${SSH_KEY:-$HOME/Desktop/privatekey.pem}" \
  site/dist/ root@45.136.5.210:/var/www/thedeepdive.cls9.com/
ssh -i "${SSH_KEY:-$HOME/Desktop/privatekey.pem}" root@45.136.5.210 \
  'chown -R www-data:www-data /var/www/thedeepdive.cls9.com'
echo "https://thedeepdive.cls9.com"
