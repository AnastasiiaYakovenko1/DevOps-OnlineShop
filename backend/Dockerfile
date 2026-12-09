FROM node:22-alpine AS test

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY src ./src
COPY tests ./tests

CMD ["npm", "test"]


FROM node:22-alpine AS production

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

COPY src ./src

EXPOSE 3000

CMD ["npm", "start"]
