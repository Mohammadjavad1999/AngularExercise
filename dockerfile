FROM node:24-alpine3.21 AS builder

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm install

COPY . .
# Expose port
EXPOSE 80
CMD ["ng","s"]



