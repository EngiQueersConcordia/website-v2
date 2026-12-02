#!/bin/sh

find /srv -type f -print0 | xargs -0 sed -i "s@http://__SITE_URL_PLACEHOLDER__@$SITE_URL@g"

exec "$@"