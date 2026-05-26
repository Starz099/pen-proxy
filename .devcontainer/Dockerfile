FROM node:22-bookworm-slim

ENV NEXT_TELEMETRY_DISABLED=1

WORKDIR /workspace

RUN apt-get update \
	&& apt-get install -y --no-install-recommends git \
	&& rm -rf /var/lib/apt/lists/* \
	&& corepack enable

EXPOSE 3000

CMD ["pnpm", "dev", "--hostname", "0.0.0.0"]