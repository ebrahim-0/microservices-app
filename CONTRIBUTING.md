# Contributing to Microservices App

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/microservices-app.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes
6. Commit and push
7. Create a Pull Request

## Development Setup

```bash
# Install dependencies
npm install
cd auth-service && npm install && cd ..
cd user-service && npm install && cd ..
cd product-service && npm install && cd ..
cd api-gateway && npm install && cd ..

# Run in development mode
npm run dev

# Or use Docker
npm run dev:docker
```

## Coding Standards

### General Guidelines
- Follow existing code structure and patterns
- Use meaningful variable and function names
- Keep functions small and focused
- Add comments only when necessary
- Don't leave console.log statements

### File Naming
- Use kebab-case for file names: `user-controller.js`
- Use PascalCase for class names: `UserService`
- Use camelCase for functions and variables: `getUserById`

### Code Style
- Use 2 spaces for indentation
- Use semicolons
- Use single quotes for strings
- Use async/await over promises when possible

### Commit Messages
Follow conventional commit format:

```
type(scope): subject

body (optional)

footer (optional)
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

Examples:
```
feat(auth): add JWT token validation
fix(user): resolve duplicate email issue
docs(readme): update installation instructions
```

## Testing

Before submitting a PR:

```bash
# Run tests (if implemented)
npm test

# Build Docker images
docker compose build

# Start services
docker compose up -d

# Test API endpoints
curl http://localhost:3000/
```

## Pull Request Process

1. Update README.md if needed
2. Update documentation for any new features
3. Ensure all tests pass
4. Update CHANGELOG.md (if exists)
5. Request review from maintainers

## Code Review

- Be respectful and constructive
- Respond to feedback promptly
- Make requested changes or discuss alternatives
- Keep discussions focused on the code

## Issues

### Reporting Bugs

Include:
- Clear description
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Screenshots if applicable

### Suggesting Features

Include:
- Clear description and use case
- Expected behavior
- Any alternatives considered

## Questions?

Feel free to open an issue for questions or reach out to maintainers.

Thank you for contributing! 🎉
