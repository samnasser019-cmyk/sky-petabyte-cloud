FROM node:22-bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY prisma ./prisma
RUN ./node_modules/.bin/prisma generate
COPY index.html *.config.* tsconfig.json ./
COPY public ./public
COPY src ./src
RUN npm run build
COPY server/index.ts server/manage.mjs ./server/
ENV NODE_ENV=production PORT=10000 HOST=0.0.0.0
USER node
EXPOSE 10000
CMD ["sh","-c","./node_modules/.bin/prisma db push --skip-generate && exec node --import tsx server/index.ts"]
