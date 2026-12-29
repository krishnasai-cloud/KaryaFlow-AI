FROM node:26-bookworm-slim AS frontend
WORKDIR /build
COPY package.json package-lock.json ./
RUN npm ci --include=dev --no-audit --no-fund
COPY universe.ts executionDesk.tsx index.html main.tsx locale.ts style.css vite.config.ts ./
COPY public/ ./public/
RUN npm run build && test -s dist/index.html

FROM python:3.14-slim-bookworm
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 KARYA_ENV=production SECURE_COOKIE=1
COPY requirements.txt ./
RUN python -m pip install --no-cache-dir -r requirements.txt && python -m pip check \
    && useradd --create-home --uid 10001 flow
COPY execution_desk.py deployment.py core.py engine.py products.py ./
COPY --from=frontend /build/dist ./dist
USER flow
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=6s --start-period=45s --retries=3 CMD ["python", "-c", "from deployment import port; import urllib.request; urllib.request.urlopen(f'http://127.0.0.1:{port()}/api/health',timeout=4).close()"]
CMD ["python", "deployment.py"]
