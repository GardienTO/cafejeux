FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY docker/eternaltwin.toml docker/eternaltwin.mjs ./
CMD ["node", "eternaltwin.mjs"]
