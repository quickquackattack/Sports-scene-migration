FROM python:3.12-slim

WORKDIR /app

# Install dependencies first (layer cached unless requirements.txt changes)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

# Entrypoint: seed DB (idempotent), then start server
CMD ["sh", "-c", "python seed/seed_data.py && uvicorn main:app --host 0.0.0.0 --port 8000 --reload"]
