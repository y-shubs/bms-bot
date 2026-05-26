# WES Backend — World Exec Summit

Node.js + Express REST API for the [worldexecsummit.com](https://worldexecsummit.com) website.

## Features

| Feature | Details |
|---|---|
| **Auth** | OAuth via Google & LinkedIn → JWT tokens |
| **Speakers** | Public + admin CRUD for speaker profiles |
| **Schedule** | Public + admin CRUD for event sessions |
| **Registration** | Attendee sign-up with ticket types (General / VIP / Virtual) |
| **Payments** | Stripe PaymentIntents + webhook confirmation |
| **Admin API** | Protected routes for managing all content and users |

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express 4
- **Database**: PostgreSQL (via Sequelize ORM)
- **Auth**: Passport.js (Google OAuth 2.0, LinkedIn OAuth 2.0) + JWT
- **Payments**: Stripe

## Quick Start

### 1. Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Stripe account
- Google OAuth app
- LinkedIn OAuth app

### 2. Install dependencies
```bash
cd wes-backend
npm install
```

### 3. Configure environment
```bash
cp .env.example .env
# Fill in all values in .env
```

### 4. Create database
```bash
createdb wes_db
psql -U postgres -d wes_db -f src/migrations/001_create_tables.sql
```

### 5. Run the server
```bash
# Development (auto-restarts with nodemon, auto-syncs DB)
npm run dev

# Production
npm start
```

## API Endpoints

### Auth
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/auth/google` | — | Start Google OAuth |
| GET | `/api/auth/google/callback` | — | Google OAuth callback |
| GET | `/api/auth/linkedin` | — | Start LinkedIn OAuth |
| GET | `/api/auth/linkedin/callback` | — | LinkedIn OAuth callback |
| GET | `/api/auth/me` | JWT | Get current user |

### Public
| Method | Path | Description |
|---|---|---|
| GET | `/api/speakers` | List all visible speakers |
| GET | `/api/speakers/:id` | Get speaker details |
| GET | `/api/schedule` | List all visible sessions |
| GET | `/api/schedule/:id` | Get session details |

### Attendee (requires JWT)
| Method | Path | Description |
|---|---|---|
| POST | `/api/registrations` | Create a registration |
| GET | `/api/registrations/my` | Get my registration |
| DELETE | `/api/registrations/:id` | Cancel pending registration |
| POST | `/api/payments/create-intent` | Create Stripe PaymentIntent |
| GET | `/api/payments/my` | Get my payment history |

### Admin (requires JWT + admin role)
| Method | Path | Description |
|---|---|---|
| GET/POST | `/api/admin/speakers` | List / create speakers |
| PUT/DELETE | `/api/admin/speakers/:id` | Update / delete speaker |
| GET/POST | `/api/admin/schedule` | List / create sessions |
| PUT/DELETE | `/api/admin/schedule/:id` | Update / delete session |
| GET | `/api/admin/registrations` | List all registrations |
| GET | `/api/admin/registrations/stats` | Registration statistics |
| PATCH | `/api/admin/registrations/:id/status` | Update registration status |
| GET | `/api/admin/users` | List all users |
| PATCH | `/api/admin/users/:id/role` | Update user role |

## OAuth Flow

1. Frontend redirects user to `/api/auth/google` or `/api/auth/linkedin`
2. After OAuth, backend redirects to `FRONTEND_URL/auth/callback?token=<jwt>`
3. Frontend stores the JWT and sends it as `Authorization: Bearer <token>` on subsequent requests

## Stripe Webhook Setup

Forward Stripe events to `/api/payments/webhook`. Required events:
- `payment_intent.succeeded`
- `payment_intent.payment_failed`

For local development use the [Stripe CLI](https://stripe.com/docs/stripe-cli):
```bash
stripe listen --forward-to localhost:3000/api/payments/webhook
```
