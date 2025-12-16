# Stage 1: Build Quasar application
FROM node:20-alpine AS build

WORKDIR /app

# Copy all source files first (including quasar.config.js needed for postinstall)
COPY . .

# Install dependencies
RUN npm install

# Build the Quasar app for production
RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:alpine

# Copy built assets from build stage
COPY --from=build /app/dist/spa /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]