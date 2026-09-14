# Construccion en dos etapas: la imagen final no arrastra ni el codigo fuente ni
# las dependencias de desarrollo, que son la mayor parte del peso.
FROM node:24-alpine AS build
WORKDIR /app
RUN corepack enable

# Instalar y construir en la misma etapa: pnpm verifica que node_modules
# corresponda al lockfile antes de ejecutar un script, y copiarlo desde otra
# etapa hace fallar esa comprobacion.
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

COPY . .
# Las claves reales llegan por entorno en tiempo de ejecucion; durante el build
# solo hace falta que la variable exista para que la configuracion se lea.
ENV DATABASE_URL=postgresql://build:build@localhost:5432/build
RUN pnpm build

FROM node:24-alpine AS runtime
WORKDIR /app

# No correr como root: si alguien escapa del proceso, que no sea con todo
RUN addgroup -S bruma && adduser -S bruma -G bruma

ENV NODE_ENV=production
ENV NITRO_PORT=3000
ENV NITRO_HOST=0.0.0.0

# .output trae su propio node_modules con lo justo para ejecutar
COPY --from=build --chown=bruma:bruma /app/.output ./.output

USER bruma
EXPOSE 3000

# Nitro sirve la aplicacion entera desde su propio servidor: sin proxy delante
CMD ["node", ".output/server/index.mjs"]
