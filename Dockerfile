FROM node:20-alpine
WORKDIR /app
RUN apk add --no-cache python3 make g++ git
RUN npm i -g pnpm
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ENV PORT=8080
EXPOSE 8080
CMD ["pnpm", "start"]
