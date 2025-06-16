FROM node:20-alpine AS builder
# Install required dependencies
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install turbo and pnpm
RUN npm install -g turbo pnpm

# Copy the entire repository and prune for the frontend
COPY . ./
RUN turbo prune --scope=consultant-frontend --scope=@consultant/graphql-types --docker

FROM node:20-alpine AS installer
# Install required dependencies
RUN apk add --no-cache libc6-compat openssl
WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy necessary files for dependency installation
COPY .gitignore .gitignore
COPY --from=builder /app/out/json/ ./
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
COPY --from=builder /app/out/full/turbo.json ./turbo.json
COPY --from=builder /app/tsconfig.base.json ./tsconfig.base.json
COPY --from=builder /app/codegen.yml ./codegen.yml
COPY --from=builder /app/packages/graphql-types/tsconfig.json ./packages/graphql-types/tsconfig.json
COPY  apps/backend/src/schema.gql ./apps/backend/src/schema.gql

RUN pnpm install --filter=@consultant/graphql-types --workspace-root

# Generate types
RUN pnpm run build:shared

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy the full source code
COPY --from=builder /app/out/full/ ./

# Copy production env file before build
COPY apps/frontend/.env.production ./apps/frontend/.env

# Build shared types first
RUN pnpm build:shared

# Build frontend with environment variables
RUN pnpm turbo run build --filter=consultant-frontend...

FROM node:20-alpine AS runner
# Set working directory
WORKDIR /app/apps/frontend

# Install pnpm globally
RUN npm install -g pnpm
RUN apk add --no-cache libc6-compat openssl

# Copy built application
COPY --from=installer /app ./

# Set correct permissions for security
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001 && chown -R nextjs:nodejs /app
USER nextjs

# Expose the application port
EXPOSE 3000

# Start the application using Turbo
CMD ["pnpm", "turbo", "run", "start"]

# In the installer stage
ENV NEXT_PUBLIC_SERVER=http://backend:8000/graphql

# And in the runner stage
ENV NEXT_PUBLIC_SERVER=http://backend:8000/graphql
