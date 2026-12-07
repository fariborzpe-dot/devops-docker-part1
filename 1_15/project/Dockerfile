# Exercise 1.15: my own small app, published to Docker Hub
FROM node:22-alpine
WORKDIR /usr/src/app
COPY app.js .
# run as the unprivileged "node" user that the image already has
USER node
EXPOSE 3000
CMD ["node", "app.js"]
