FROM node:20-alpine
WORKDIR /app

# Install dependencies first (cached layer)
COPY package*.json ./
RUN npm ci

# Copy remaining project files
COPY . .

EXPOSE 3000

# Vite dev server — bind to all interfaces for Docker port forwarding
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
