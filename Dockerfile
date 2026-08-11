# 开发环境
FROM node:26.7.0-alpine3.24 AS dev

# 设置工作目录
WORKDIR /app

# 复制依赖并安装
COPY package*.json .
RUN npm i

EXPOSE 3000
CMD ["npm", "run", "start:dev"]

# 构建（TypeScript -> dist）
FROM node:26.7.0-alpine3.24 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 生产运行（仅生产依赖 + dist，无源码、无 devDependencies）
FROM node:26.7.0-alpine3.24 AS prod
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["node", "dist/main"]
