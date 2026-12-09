FROM node:22-bookworm-slim
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --ignore-scripts --no-audit --no-fund && npm cache clean --force
COPY --chown=node:node api.mjs policy.mjs start.mjs security.test.mjs local-test.html ./
USER node
RUN npm test
EXPOSE 8080
CMD ["node","start.mjs"]
