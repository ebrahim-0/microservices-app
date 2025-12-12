FROM node:18

# Create app directory
WORKDIR /app

# Copy package.json
COPY package*.json ./

# Install dependencies
RUN npm install
RUN npm install -g nodemon

# Copy source code
COPY . .

# Expose service port
EXPOSE 4002

# Start the app
CMD ["npm", "run", "start"]
