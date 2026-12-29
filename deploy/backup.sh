#!/bin/sh
# Saves the whole site content (text, photos, enquiries, users) to one compressed file.
# Needs DATABASE_URL. Files older than KEEP_DAYS are removed after a successful backup.
set -eu
dir="${BACKUP_DIR:-./backups}"
mkdir -p "$dir"
file="$dir/rathod-$(date -u +%Y%m%d-%H%M%S).dump"
pg_dump --format=custom --no-owner --file="$file.part" "$DATABASE_URL"
mv "$file.part" "$file"
find "$dir" -name 'rathod-*.dump' -mtime +"${KEEP_DAYS:-30}" -delete
echo "Saved $file"
