
# Stage 1: Build the React application
FROM node:24-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./
# Install dependencies
RUN npm ci

# Copy the application source code
COPY . .

# Build the production application
RUN npm run build

# Stage 2: Serve the application using Nginx
FROM nginx:alpine AS runner

WORKDIR /usr/share/nginx/html

# Copy the production build into Nginx
COPY --from=builder /app/dist .

# Expose the web server port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
