# Build Stage
FROM node:20-slim AS build

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source and build (API_URL can be injected here)
COPY . .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# Production Stage
FROM node:20-slim

WORKDIR /app

# Install only production dependencies
COPY package*.json ./
RUN npm install --omit=dev

# Copy build artifacts and server script
COPY --from=build /app/dist ./dist
COPY server.js ./

EXPOSE 8080
ENV PORT=8080

CMD ["node", "server.js"]
