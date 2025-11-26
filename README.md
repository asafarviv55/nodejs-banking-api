# Node.js Banking API

NestJS backend API for the Angular Banking application.

## Features

- **Users** - User management with authentication
- **Accounts** - Bank account CRUD operations
- **Transactions** - Deposits, withdrawals, transfers
- **Loans** - Loan applications and management
- **Credit Cards** - Credit card management
- **Branches** - Bank branch information

## Tech Stack

- NestJS
- TypeScript
- Class Validator / Class Transformer
- Swagger/OpenAPI documentation

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run start:dev

# Build for production
npm run build
npm run start:prod
```

## API Documentation

Swagger UI available at: `http://localhost:8080/api`

## Environment Variables

Create a `.env` file:

```
PORT=8080
```

## Endpoints

| Resource | Endpoints |
|----------|-----------|
| Users | GET/POST/PUT/DELETE /api/users |
| Accounts | GET/POST/PUT/DELETE /api/accounts |
| Transactions | GET/POST /api/transactions |
| Loans | GET/POST/PUT/DELETE /api/loans |
| Credit Cards | GET/POST/PUT/DELETE /api/credit-cards |
| Branches | GET/POST/PUT/DELETE /api/branches |

## Related

- Frontend: [angular-api](../angular-api)
