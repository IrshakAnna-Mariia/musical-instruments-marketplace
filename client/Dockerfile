# Build context: repository root  (docker build -f client/Dockerfile .)
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
COPY server/package.json server/
COPY client/package.json client/
RUN npm ci -w client
COPY tsconfig.base.json ./
COPY client client
ARG VITE_API_URL=
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build -w client

FROM nginx:1.29-alpine AS runtime
# nginx renders templates/*.template with envsubst on startup
ENV API_UPSTREAM=http://server:4000
COPY client/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/client/dist /usr/share/nginx/html
EXPOSE 80
