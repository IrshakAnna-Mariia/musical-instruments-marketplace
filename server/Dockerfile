# Build context: repository root  (docker build -f server/Dockerfile .)
FROM node:24-alpine AS base
WORKDIR /app
COPY package.json package-lock.json ./
COPY server/package.json server/
COPY client/package.json client/

FROM base AS build
RUN npm ci -w server
COPY tsconfig.base.json ./
COPY server server
RUN npm run build -w server

FROM base AS runtime
ENV NODE_ENV=production
RUN npm ci -w server --omit=dev && npm cache clean --force
COPY --from=build /app/server/dist server/dist
COPY server/drizzle server/drizzle
WORKDIR /app/server
USER node
EXPOSE 4000
CMD ["node", "dist/index.js"]
