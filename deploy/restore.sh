#!/bin/sh
# Replaces everything in the database with a backup: restore.sh backups/rathod-….dump
set -eu
[ -f "${1:-}" ] || { echo "Usage: restore.sh <backup file>"; exit 1; }
pg_restore --clean --if-exists --no-owner --single-transaction --dbname="$DATABASE_URL" "$1"
echo "Restored $1. Now recreate the website container (or redeploy) so that it shows the restored content."
