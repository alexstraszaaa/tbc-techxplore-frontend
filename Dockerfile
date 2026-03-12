FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./team14-frontend/
RUN npm ci

COPY . .
RUN npm run build --prod

FROM nginx:alpine

RUN rm /etc/nginx/conf.d/default.conf

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build app/dist/event-management /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
