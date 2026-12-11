# Stage 1: Build the application and its dependencies.
FROM node:22-alpine AS build
WORKDIR /app

RUN apk add --no-cache openssl
COPY package*.json ./
RUN npm ci

COPY database ./database
RUN npm run prisma:generate
COPY src ./src

# Stage 2: Run database migrations in a separate stage to avoid including dev dependencies in the final image.
FROM build AS migration
RUN npm prune --omit=dev \
    && rm -rf /usr/local/lib/node_modules/npm \
    && rm -f /usr/local/bin/npm /usr/local/bin/npx
ENV NODE_ENV=production \
    PORT=5000
CMD ["node", "./node_modules/prisma/build/index.js", "migrate", "deploy", "--schema", "database/schema.prisma"]

# Stage 3: Create a production image with only the necessary dependencies and files.
FROM build AS production-dependencies
RUN npm prune --omit=dev

# Stage 4: Create the final runtime image.
FROM node:22-alpine AS runtime
WORKDIR /app
RUN apk add --no-cache openssl \
    && rm -rf /usr/local/lib/node_modules/npm \
    && rm -f /usr/local/bin/npm /usr/local/bin/npx

ENV NODE_ENV=production \
    PORT=5000

COPY --from=production-dependencies --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/package.json ./package.json
COPY --from=build --chown=node:node /app/src ./src

USER node
EXPOSE 5000
CMD ["node", "src/server.js"]
