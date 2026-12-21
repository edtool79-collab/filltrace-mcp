FROM node:24-alpine
WORKDIR /app
COPY --chown=node:node core.mjs rpc.mjs stdio.mjs LICENSE ./
USER node
ENTRYPOINT ["node","stdio.mjs"]
