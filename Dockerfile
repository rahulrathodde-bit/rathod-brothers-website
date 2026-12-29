FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build && npm prune --omit=dev

FROM node:22-slim
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build --chown=node /app/.next/standalone ./
COPY --from=build --chown=node /app/.next/static ./.next/static
COPY --from=build --chown=node /app/public ./public
# The full set of packages is needed by the database scripts.
COPY --from=build --chown=node /app/node_modules ./node_modules
COPY --from=build --chown=node /app/package.json ./
COPY --from=build --chown=node /app/db ./db
COPY --from=build --chown=node /app/scripts ./scripts
COPY --from=build --chown=node /app/seed ./seed
COPY --from=build --chown=node /app/src/lib/password.ts ./src/lib/password.ts
RUN mkdir -p .next/cache && chown node .next/cache
USER node
EXPOSE 3000
CMD ["sh", "-c", "node scripts/migrate.ts && node scripts/seed.ts && exec node server.js"]
