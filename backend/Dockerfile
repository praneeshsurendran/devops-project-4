# Shared dependencies and generated Prisma Client.
FROM node:22-alpine AS build
WORKDIR /app

RUN apk add --no-cache openssl
COPY package*.json ./
RUN npm ci

COPY database ./database
RUN npm run prisma:generate
COPY src ./src

# Build this target for the one-off ECS database migration task.
FROM build AS migration
ENV NODE_ENV=production \
    PORT=5000
CMD ["npm", "run", "db:migrate"]

# Keep Prisma CLI and test tools out of the API runtime image.
FROM build AS production-dependencies
RUN npm prune --omit=dev

FROM node:22-alpine AS runtime
WORKDIR /app
RUN apk add --no-cache openssl

ENV NODE_ENV=production \
    PORT=5000

COPY --from=production-dependencies --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/package.json ./package.json
COPY --from=build --chown=node:node /app/src ./src

USER node
EXPOSE 5000
CMD ["npm", "start"]
