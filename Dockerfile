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

# Copy build artifacts to a temp folder, then place the actual web root in nginx html.
# This handles both Angular output layouts:
# - /app/dist/movieAngular
# - /app/dist/movieAngular/browser
COPY --from=builder /app/dist/movieAngular/ /tmp/angular-dist/
RUN rm -rf /usr/share/nginx/html/* \
  && if [ -d /tmp/angular-dist/browser ]; then \
       cp -r /tmp/angular-dist/browser/. /usr/share/nginx/html/; \
     else \
       cp -r /tmp/angular-dist/. /usr/share/nginx/html/; \
     fi \
  && rm -rf /tmp/angular-dist

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
