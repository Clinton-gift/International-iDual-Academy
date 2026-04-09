#!/bin/bash
set -e

PROJECT_DIR="$HOME/Desktop/BSc Computer Science with AI"
SERVER_USER="root"
SERVER_IP="161.97.111.1"

REMOTE_LIVE="/var/www/idual-academy-one"
REMOTE_NEW="/var/www/idual-academy-one_new"
REMOTE_OLD="/var/www/idual-academy-one_old"

echo "==> Building Expo web app"
cd "$PROJECT_DIR"
npx expo export -p web --clear

echo "==> Preparing temp folder on server"
ssh ${SERVER_USER}@${SERVER_IP} "rm -rf ${REMOTE_NEW} && mkdir -p ${REMOTE_NEW}"

echo "==> Uploading dist to server"
scp -r "$PROJECT_DIR"/dist/* ${SERVER_USER}@${SERVER_IP}:${REMOTE_NEW}/

echo "==> Switching new version live"
ssh ${SERVER_USER}@${SERVER_IP} "
  rm -rf ${REMOTE_OLD}
  if [ -d ${REMOTE_LIVE} ]; then mv ${REMOTE_LIVE} ${REMOTE_OLD}; fi
  mv ${REMOTE_NEW} ${REMOTE_LIVE}
  chown -R www-data:www-data ${REMOTE_LIVE}
  find ${REMOTE_LIVE} -type d -exec chmod 755 {} \;
  find ${REMOTE_LIVE} -type f -exec chmod 644 {} \;
  nginx -t && systemctl reload nginx
"

echo '==> Deploy finished'
echo 'Live site: https://idual-academy-one.com'
