# Deployment Guide

## GitHub Deployment Steps

### 1. Initialize Git Repository (if not already done)

```bash
cd microservices-app
git init
```

### 2. Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `microservices-app` (or your preferred name)
3. Don't initialize with README (we already have one)

### 3. Add Files to Git

```bash
# Add all files
git add .

# Create first commit
git commit -m "Initial commit: Microservices architecture setup"
```

### 4. Link to GitHub Repository

```bash
# Add remote repository (replace with your GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/microservices-app.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 5. Verify Deployment

- GitHub Actions CI/CD workflow will automatically run on push
- Check the "Actions" tab in your GitHub repository for build status

## GitHub Actions CI/CD

The project includes automated CI/CD pipeline (`.github/workflows/ci.yml`) that:

- Runs on every push to `main` or `develop` branches
- Runs on every pull request
- Tests with multiple Node.js versions (16.x, 18.x, 20.x)
- Builds all services
- Runs Docker containers
- Performs health checks

## Environment Variables for Production

**Important:** Never commit `.env` files to GitHub!

For production deployment, set environment variables in your deployment platform:

### Heroku
```bash
heroku config:set AUTH_SERVICE_URL=https://your-auth-service.herokuapp.com
heroku config:set USER_SERVICE_URL=https://your-user-service.herokuapp.com
heroku config:set PRODUCT_SERVICE_URL=https://your-product-service.herokuapp.com
```

### Docker Hub / Cloud Deployment

1. Build and push images:
```bash
docker build -t your-username/auth-service:latest ./auth-service
docker build -t your-username/user-service:latest ./user-service
docker build -t your-username/product-service:latest ./product-service
docker build -t your-username/api-gateway:latest ./api-gateway

docker push your-username/auth-service:latest
docker push your-username/user-service:latest
docker push your-username/product-service:latest
docker push your-username/api-gateway:latest
```

2. Deploy using Docker Compose on your server

### AWS / GCP / Azure

Refer to specific cloud provider documentation for:
- Container orchestration (ECS, GKE, AKS)
- Load balancing
- Secret management
- Auto-scaling

## Security Checklist

- [ ] `.gitignore` excludes all sensitive files
- [ ] No `.env` files committed
- [ ] No API keys or secrets in code
- [ ] All dependencies updated
- [ ] Docker images optimized
- [ ] HTTPS enabled in production
- [ ] CORS configured properly
- [ ] Rate limiting implemented

## Branch Strategy

Recommended branch strategy:

```
main        → Production-ready code
develop     → Development branch
feature/*   → Feature branches
hotfix/*    → Urgent fixes
```

## Pull Request Template

Create `.github/pull_request_template.md`:

```markdown
## Description
[Describe what this PR does]

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tests pass locally
- [ ] Docker builds successfully
- [ ] All services start correctly

## Checklist
- [ ] Code follows project style
- [ ] Self-review completed
- [ ] Comments added where needed
- [ ] Documentation updated
```

## Monitoring and Logs

After deployment, monitor:

```bash
# Docker logs
docker compose logs -f

# Specific service logs
docker compose logs -f api-gateway

# GitHub Actions logs
# Check Actions tab in your repository
```

## Troubleshooting

### Build Fails on GitHub Actions
- Check Node.js version compatibility
- Verify all dependencies are listed in package.json
- Review GitHub Actions logs

### Docker Container Won't Start
- Check port conflicts
- Verify environment variables
- Review Docker logs: `docker compose logs service-name`

### Services Can't Communicate
- Verify service URLs in environment variables
- Check Docker network configuration
- Ensure all services are running: `docker compose ps`

## Next Steps

1. Add database services (PostgreSQL, MongoDB, Redis)
2. Implement authentication logic
3. Add API documentation (Swagger/OpenAPI)
4. Set up monitoring (Prometheus, Grafana)
5. Configure logging aggregation
6. Implement rate limiting
7. Add unit and integration tests
