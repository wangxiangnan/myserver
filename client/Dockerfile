# ---------- 开发（Vite dev server + HMR） ----------
FROM node:26.7.0-alpine3.24 AS dev
WORKDIR /app
COPY package*.json ./
RUN npm i
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ---------- 构建（产出 dist） ----------
FROM node:26.7.0-alpine3.24 AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---------- 生产（Nginx 托管静态文件 + API 反代） ----------
FROM nginx:1.27-alpine AS prod
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
