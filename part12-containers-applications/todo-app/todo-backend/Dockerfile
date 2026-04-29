FROM node:20
WORKDIR /user/src/app
COPY --chown=node:node . .
RUN npm ci
USER node
CMD npm run start


