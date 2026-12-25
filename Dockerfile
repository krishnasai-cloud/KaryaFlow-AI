FROM node:26-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY index.html main.tsx locale.ts style.css vite.config.ts ./
COPY public public
RUN npm run build
FROM python:3.14-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt && useradd -m flow && chown flow /app
COPY core.py engine.py products.py ./
COPY --from=build /app/dist dist
USER flow
ENV SECURE_COOKIE=1 PORT=8000
EXPOSE 8000
HEALTHCHECK CMD python -c "import os,urllib.request;urllib.request.urlopen('http://127.0.0.1:'+os.environ['PORT']+'/api/health')"
CMD ["sh","-c","exec uvicorn engine:app --host 0.0.0.0 --port ${PORT:-8000}"]

