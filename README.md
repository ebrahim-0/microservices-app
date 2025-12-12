# Microservices Application

A microservices-based application built with Node.js, Express, and Docker.

## Architecture

This application consists of the following services:

- **API Gateway** (Port 3000) - Routes requests to appropriate services
- **Auth Service** (Port 4001) - Handles authentication
- **User Service** (Port 4002) - Manages user data
- **Product Service** (Port 4003) - Manages product data

## Prerequisites

- Node.js 16+ and npm
- Docker and Docker Compose

## Installation

### Local Development (without Docker)

1. Clone the repository:
```bash
git clone <your-repository-url>
cd microservices-app
```

2. Install dependencies:
```bash
npm install
cd auth-service && npm install && cd ..
cd user-service && npm install && cd ..
cd product-service && npm install && cd ..
cd api-gateway && npm install && cd ..
```

3. Set up environment variables (see Environment Variables section)

4. Run all services:
```bash
npm run dev
```

Or run individual services:
```bash
npm run auth      # Auth Service
npm run user      # User Service
npm run product   # Product Service
npm run gateway   # API Gateway
```

### Docker Development

1. Clone the repository:
```bash
git clone <your-repository-url>
cd microservices-app
```

2. Run with Docker Compose (development mode with hot reload):
```bash
npm run dev:docker
```

3. Or run production mode:
```bash
npm run start:docker
```

## Environment Variables

### API Gateway

Create `.env` file in `api-gateway/` directory:
```env
PORT=3000
AUTH_SERVICE_URL=http://localhost:4001
USER_SERVICE_URL=http://localhost:4002
PRODUCT_SERVICE_URL=http://localhost:4003
```

### Auth Service

Create `.env` file in `auth-service/` directory:
```env
PORT=4001
```

### User Service

Create `.env` file in `user-service/` directory:
```env
PORT=4002
```

### Product Service

Create `.env` file in `product-service/` directory:
```env
PORT=4003
```

## API Endpoints

### API Gateway
- `GET /` - Health check

### Auth Service (via /auth)
- Access via: `http://localhost:3000/auth/*`

### User Service (via /users)
- Access via: `http://localhost:3000/users/*`

### Product Service (via /products)
- Access via: `http://localhost:3000/products/*`

## Available Scripts

```bash
npm run dev              # Run all services locally
npm run start            # Run all services (production mode)
npm run dev:docker       # Run with Docker (development)
npm run start:docker     # Run with Docker (production)
npm run auth             # Run auth service only
npm run user             # Run user service only
npm run product          # Run product service only
npm run gateway          # Run API gateway only
```

## Docker Commands

```bash
# Start services in development mode
docker compose -f docker-compose.dev.yml up --build

# Start services in production mode
docker compose up --build

# Stop services
docker compose down

# View logs
docker compose logs -f

# Rebuild specific service
docker compose build <service-name>
```

## Project Structure

```
microservices-app/
├── api-gateway/          # API Gateway service
├── auth-service/         # Authentication service
├── user-service/         # User management service
├── product-service/      # Product management service
├── docker-compose.yml    # Production Docker configuration
├── docker-compose.dev.yml # Development Docker configuration
└── package.json          # Root package.json with scripts
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
