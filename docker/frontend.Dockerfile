# syntax=docker/dockerfile:1
FROM node:24-alpine AS build
WORKDIR /workspace

RUN apk add --no-cache bash git
RUN corepack enable && corepack prepare pnpm@10.28.2 --activate

ENV CI=true \
    NX_DAEMON=false \
    NX_NO_CLOUD=true

COPY . .
RUN pnpm install --frozen-lockfile --prod=false

RUN pnpm nx build frontend --configuration=production

# Support the two common static Angular output layouts.
RUN mkdir -p /frontend-output \
    && if [ -f dist/apps/frontend/browser/index.html ]; then \
         cp -a dist/apps/frontend/browser/. /frontend-output/; \
       elif [ -f dist/apps/frontend/index.html ]; then \
         cp -a dist/apps/frontend/. /frontend-output/; \
       else \
         echo "Angular index.html not found: check the Nx outputPath" >&2; \
         exit 1; \
       fi

FROM nginx:stable-alpine AS runtime
COPY docker/nginx/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /frontend-output/ /usr/share/nginx/html/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
