# -------- Base Image --------
FROM node:22.12.0-alpine

# Enable pnpm
RUN corepack enable

WORKDIR /app

# Copy workspace files
COPY package.json ./
COPY pnpm-lock.yaml ./
COPY pnpm-workspace.yaml ./
COPY turbo.json ./

# Copy workspace packages
COPY packages ./packages
COPY apps/backend ./apps/backend

# Install dependencies
RUN pnpm install --frozen-lockfile

# Move to backend
WORKDIR /app/apps/backend

# Generate Prisma Client
RUN pnpm prisma generate

# Build
RUN pnpm run build

EXPOSE 3000

CMD ["pnpm", "start"]