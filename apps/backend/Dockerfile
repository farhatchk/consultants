# ---------- BUILDER ----------
FROM node:20-slim AS builder

WORKDIR /app

# Install turbo and pnpm globally
RUN npm install -g turbo pnpm

# Install git (required for turbo prune)
RUN apt-get update && apt-get install -y git && apt-get clean

COPY . .
RUN turbo prune --scope=consultant-backend --docker

# ---------- INSTALLER ----------
FROM node:20-slim AS installer

WORKDIR /app

# Install pnpm globally
RUN npm install -g pnpm

# Copy pruned files and lockfile
COPY --from=builder /app/out/json/ ./
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/out/full/turbo.json ./turbo.json

# Skip Puppeteer Chromium download
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

RUN pnpm install --frozen-lockfile

# Copy actual app code
COPY --from=builder /app/out/full/ ./
COPY turbo.json turbo.json
COPY apps/backend/.env.production ./apps/backend/.env

# Build the app
RUN pnpm turbo run build --filter=consultant-backend...

# ---------- RUNNER ----------
FROM node:20-slim AS runner

WORKDIR /app

# Puppeteer runtime environment
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome
ENV PUPPETEER_CACHE_DIR=/root/.cache/puppeteer

# Install Chrome and dependencies
RUN apt-get update && apt-get install -y \
    wget \
    gnupg \
    ca-certificates \
    fonts-liberation \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libatspi2.0-0 \
    libcups2 \
    libdbus-1-3 \
    libdrm2 \
    libgbm1 \
    libgtk-3-0 \
    libnspr4 \
    libnss3 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxkbcommon0 \
    libxrandr2 \
    xdg-utils \
    && wget -q -O - https://dl.google.com/linux/linux_signing_key.pub | apt-key add - \
    && echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" > /etc/apt/sources.list.d/google-chrome.list \
    && apt-get update \
    && apt-get install -y google-chrome-stable --no-install-recommends \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir -p /root/.cache/puppeteer \
    && chmod -R 777 /root/.cache/puppeteer

# Install pnpm
RUN npm install -g pnpm

# Copy final app
COPY --from=installer /app ./

# Generate Prisma Client
RUN cd apps/backend && PRISMA_BINARY_TARGET="debian-openssl-3.0.x" pnpm prisma generate

# Entrypoint script
RUN echo '#!/bin/sh' > /entrypoint.sh && \
    echo 'cd apps/backend' >> /entrypoint.sh && \
    echo 'pnpm prisma migrate deploy' >> /entrypoint.sh && \
    echo 'pnpm turbo run start:prod' >> /entrypoint.sh && \
    chmod +x /entrypoint.sh

CMD ["/entrypoint.sh"]
