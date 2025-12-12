FROM nginx:alpine

# Copy development configuration
COPY nginx.conf /etc/nginx/nginx.conf
COPY stream-conf.d/ /etc/nginx/stream-conf.d/
COPY ./index.html /etc/nginx/html/api/index.html

# For SSL (optional)
RUN mkdir -p /etc/nginx/certs