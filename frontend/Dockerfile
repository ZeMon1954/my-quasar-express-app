FROM nginx:alpine

# Copy HTML file to nginx
COPY longan_map.html /usr/share/nginx/html/index.html

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]