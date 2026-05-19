# Estampillas

A production-ready stamp collection management application built with Clean Architecture principles.

## Description

Estampillas is a comprehensive platform for managing stamp collections. It provides features for cataloging stamps, tracking collection progress, and managing stamp-related data with a robust, scalable architecture.

## Tech Stack

- **Backend**: NestJS, TypeScript, Node.js
- **Frontend**: Angular, Angular Material, TypeScript, CSS
- **Database**: PostgreSQL
- **Containerization**: Docker
- **Architecture**: Clean Architecture

## Clean Architecture Layers

This application follows Clean Architecture principles with strict dependency rules:

### 📁 `src/domain/`
**The Business Core** - Contains all business rules and logic
- **Entities**: Core business objects with identity and lifecycle
- **Value Objects**: Immutable objects compared by value
- **Repository Interfaces**: Contracts for data access (no implementations)
- **Domain Services**: Business logic that doesn't belong to a single entity
- **Zero Dependencies**: Imports nothing from outside domain layer

### 📁 `src/application/`
**Use Case Orchestration** - Coordinates domain objects to fulfill business use cases
- **Use Cases**: Single-purpose operations with `execute(dto)` methods  
- **DTOs**: Input/output contracts for use cases
- **Application Services**: Cross-cutting orchestration
- **Port Interfaces**: Abstractions for infrastructure needs
- **Dependencies**: Can only import from `domain/`

### 📁 `src/infrastructure/`
**External Concerns** - All I/O operations and external integrations
- **Repository Implementations**: Concrete data access using TypeORM
- **Database Configuration**: Connection and migration setup
- **External APIs**: HTTP clients and third-party integrations
- **File System**: Upload handling and storage
- **Dependencies**: Can import from `domain/` and `application/`

### 📁 `src/interfaces/`
**Entry Points** - Application boundaries and external interfaces
- **Controllers**: HTTP endpoints and request handling
- **DTOs**: Request/response validation schemas
- **Guards & Middlewares**: Authentication and authorization
- **Exception Filters**: Error handling and response formatting
- **Dependencies**: Can only import from `application/`

## Dependency Rule
```
interfaces → application → domain
infrastructure → application → domain
```

**Critical**: `domain/` has ZERO external dependencies and knows nothing about databases, HTTP, or frameworks.

## Prerequisites

- Node.js (v18+)
- Docker & Docker Compose
- Angular CLI (`npm install -g @angular/cli`)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd estampillas
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

## Development

### Start with Docker (Recommended)
```bash
# Start all services (backend, frontend, database)
docker-compose up -d

# View logs
docker-compose logs -f app
```

### Start Manually
```bash
# Start database
docker-compose up -d db redis

# Start backend in development mode
npm run start:dev

# Start frontend (in another terminal)
npm run frontend:serve
```

## Available Scripts

### Backend
- `npm start` - Start production server
- `npm run start:dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests
- `npm run lint` - Lint and fix code

### Frontend
- `npm run frontend:serve` - Start development server
- `npm run frontend:build` - Build for production
- `npm run frontend:test` - Run unit tests
- `npm run frontend:lint` - Lint code

### Docker
- `npm run docker:build` - Build Docker image
- `npm run docker:run` - Run Docker container

## API Documentation

Once the application is running, visit:
- Swagger UI: http://localhost:3000/api
- API Endpoints: http://localhost:3000

## Frontend Application

The Angular frontend will be available at:
- Development: http://localhost:4200
- Production: http://localhost:3000 (served by NestJS)

## Testing

```bash
# Backend tests
npm test
npm run test:coverage
npm run test:e2e

# Frontend tests
npm run frontend:test
```

## Project Structure

```
estampillas/
├── src/                          # Backend source code
│   ├── domain/                   # Business logic & entities
│   │   ├── entities/            # Core business entities
│   │   ├── value-objects/       # Immutable value objects
│   │   ├── repositories/        # Repository interfaces
│   │   └── services/            # Domain services
│   ├── application/             # Use cases & application logic
│   │   ├── use-cases/          # Business use cases
│   │   ├── dtos/               # Data transfer objects
│   │   └── services/           # Application services
│   ├── infrastructure/          # External integrations
│   │   ├── database/           # Database configuration
│   │   ├── repositories/       # Repository implementations
│   │   └── external/           # External API clients
│   └── interfaces/              # Controllers & entry points
│       ├── controllers/        # HTTP controllers
│       ├── dtos/              # Request/response DTOs
│       └── guards/            # Authentication guards
├── frontend/                    # Angular application
│   ├── src/
│   │   ├── app/
│   │   ├── assets/
│   │   └── environments/
├── test/                       # E2E tests
├── docker-compose.yml          # Development environment
├── Dockerfile                  # Production container
└── README.md
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Follow the clean architecture principles
4. Write tests for your changes
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## Architecture Guidelines

- **Never** import from outer layers to inner layers
- Place business logic in the `domain/` layer only
- Keep controllers thin - they should only validate input and call use cases
- Use dependency injection for all cross-layer dependencies
- Write unit tests for domain entities and use cases
- Write integration tests for repositories and controllers

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.