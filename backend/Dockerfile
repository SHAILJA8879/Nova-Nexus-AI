# -------- Build Stage --------
FROM node:20-slim AS build

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Install OpenSSL (required for Prisma)
RUN apt-get update -y && apt-get install -y openssl

# Copy source code
COPY . .

# Generate Prisma client (safe even if not used)
RUN npx prisma generate || true

# Build TypeScript
RUN npm run build


# -------- Production Stage --------
FROM node:20-slim

WORKDIR /app

# Install production dependencies only
COPY package*.json ./
RUN npm install --omit=dev

# Install OpenSSL again
RUN apt-get update -y && apt-get install -y openssl

# Copy built files
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules/.prisma ./node_modules/.prisma

# Cloud Run config
EXPOSE 8080
ENV PORT=8080

# 🚀 Start server (NO Prisma commands here)
CMD ["node", "dist/index.js"]