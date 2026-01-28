FROM node:22-alpine

# Create app directory
WORKDIR /app

# Copy package.json first (better cache)
COPY package.json ./

# Install dependencies
RUN npm install --production

# Copy source code
COPY src ./src

# Expose HTTP port
EXPOSE 3000

# Start service
CMD ["node", "src/index.js"]