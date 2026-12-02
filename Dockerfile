FROM node:26 AS builder

ADD \
	--checksum=sha256:a2208633728d65bbd39aa6f094cd2849c0d04b917506b7fdb2d7c644abd4a3ff \
	https://github.com/go-task/task/releases/download/v3.55.0/task_3.55.0_linux_amd64.deb /root/task_linux_amd64.deb

RUN dpkg -i /root/task_linux_amd64.deb && rm /root/task_linux_amd64.deb

WORKDIR /app

COPY package.json .
COPY package-lock.json .
RUN npm ci

ENV SITE_URL='http://__SITE_URL_PLACEHOLDER__'
COPY . .
RUN task build

FROM caddy:2.11.9-alpine


COPY build/entrypoint.sh /entrypoint.sh
COPY build/Caddyfile /etc/caddy/Caddyfile

COPY --from=builder /app/dist /srv

ENTRYPOINT ["/entrypoint.sh"]
CMD ["caddy", "run", "--config", "/etc/caddy/Caddyfile", "--adapter", "caddyfile"]
