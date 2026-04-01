FROM node:20-alpine

WORKDIR /app

COPY tsconfig.base.json ./
COPY packages/types ./packages/types
COPY apps/api/package.json ./apps/api/package.json

WORKDIR /app/apps/api
RUN npm install

WORKDIR /app
COPY apps/api ./apps/api

RUN npm run build --prefix apps/api

EXPOSE 8080

CMD ["node", "/app/apps/api/dist/main"]
