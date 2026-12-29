ARG NODE_VERSION=22.21.0

FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV=production

WORKDIR /usr/src/app

# install the packages before copying the code so docker can cache this step
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# don't run the app as root
USER node

COPY . .

EXPOSE 5000

CMD ["node", "server.js"]
