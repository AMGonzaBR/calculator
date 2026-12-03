FROM node:20-alpine
WORKDIR /app
COPY shared ./shared
ARG SERVICE_NAME
COPY ${SERVICE_NAME} ./service
ENV PORT=3000
EXPOSE 3000
CMD ["node", "service/server.js"]
