# Use the lightweight Alpine Linux version of nginx as base image
FROM nginx:alpine

# Copy our custom nginx configuration file to replace the default one
COPY nginx.conf /etc/nginx/nginx.conf

# Inform Docker that this container listens on port 80 (HTTP traffic)
EXPOSE 80

# Start nginx in foreground mode (required for Docker containers)
# "-g daemon off;" prevents nginx from running in background
CMD ["nginx", "-g", "daemon off;"]