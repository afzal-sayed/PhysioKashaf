# Pages are built from the database, so the build needs DATABASE_URL, PAYLOAD_SECRET and SITE_URL.
# Pass them as a secret, which is not stored in the image:
#   docker build --secret id=env,src=.env -t physio-site .

FROM node:22.23.5-alpine AS base
WORKDIR /app

FROM base AS deps
# Some native packages expect glibc.
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json .npmrc ./
RUN npm ci

FROM base AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV BUILD_STANDALONE=1
RUN --mount=type=secret,id=env,target=/app/.env npm run build
# Next.js copies .env files into its output; they must not reach the final image.
RUN rm -f .next/standalone/.env*

FROM base AS runner
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
# The server writes refreshed pages and uploaded photos here. Mount permanent storage on /app/media.
RUN mkdir .next media && chown nextjs:nodejs .next media
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000 HOSTNAME=0.0.0.0
CMD ["node", "server.js"]
