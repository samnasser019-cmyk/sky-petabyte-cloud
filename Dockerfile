FROM node:22-bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY prisma ./prisma
ARG SKY_DEMO=false
RUN if [ "$SKY_DEMO" = true ]; then sed -i 's/provider = "postgresql"/provider = "sqlite"/' prisma/schema.prisma; fi
RUN ./node_modules/.bin/prisma generate
COPY index.html *.config.* tsconfig.json ./
COPY public ./public
COPY src ./src
RUN VITE_SKY_DEMO=$SKY_DEMO npm run build
COPY server/index.ts server/manage.mjs ./server/
ENV NODE_ENV=production PORT=10000 HOST=0.0.0.0
ENV SKY_DEMO=$SKY_DEMO
USER node
EXPOSE 10000
CMD ["sh","-c","if [ $SKY_DEMO = true ]; then export DATABASE_URL=file:/tmp/sky-demo.db; fi; ./node_modules/.bin/prisma db push --skip-generate && exec node --import tsx server/index.ts"]
