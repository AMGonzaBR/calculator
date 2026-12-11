FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html results.html style.css script.js results.js /usr/share/nginx/html/
EXPOSE 8080
