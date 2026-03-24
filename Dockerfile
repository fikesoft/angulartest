# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build -- --configuration production

# Runtime stage
FROM nginx:1.27-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf

# Angular build output path from this project
COPY --from=builder /app/dist/movieAngular /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
