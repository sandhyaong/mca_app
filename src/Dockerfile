# Base image for Angular build
# FROM node:latest AS build
FROM node:18-alpine AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm install --legacy-peer-deps

# ✅ Install Angular CLI globally
RUN npm install -g @angular/cli

# Copy the entire project (excluding unnecessary files)
COPY . .

# ✅ Build Angular app (ensure it outputs to dist)
RUN ng build --configuration=production

# Use Nginx to serve the Angular app
FROM nginx:alpine

# Copy the Angular build output to the Nginx HTML directory (without the subfolder)
COPY --from=build /app/dist/mca_app/browser /usr/share/nginx/html
# COPY --from=build ./dist/mca_app/browser /usr/share/nginx/html
# COPY ./dist/mca_app/browser /usr/share/nginx/html

# Copy the custom Nginx config
COPY nginx/nginx.conf /etc/nginx/conf.d/default.conf
# COPY ./nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

