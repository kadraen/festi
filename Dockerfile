FROM node:24-alpine
RUN npm install --global --no-fund --no-audit --loglevel=error pnpm@12.30.1 \
 && pnpm config set store-dir /pnpm-store --global
ENV NG_CLI_ANALYTICS=false
WORKDIR /app
EXPOSE 4200
CMD ["sh", "-c", "pnpm install && pnpm start --host 0.0.0.0"]
