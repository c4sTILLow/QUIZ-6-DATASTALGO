# JunkSwift Marketplace Platform

A full-stack web platform for junk removal and hauling services, with role-based access, seller onboarding, PayPal payments, subscription plans, and an AI assistant.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Core Features](#core-features)
3. [Tech Stack](#tech-stack)
4. [Repository Structure](#repository-structure)
5. [How It Works](#how-it-works)
6. [Backend Setup (Django + DRF)](#backend-setup-django--drf)
7. [Frontend Setup (React + Redux)](#frontend-setup-react--redux)
8. [Environment Variables](#environment-variables)
9. [Run the Project Locally](#run-the-project-locally)
10. [API Reference](#api-reference)
11. [Authentication and Roles](#authentication-and-roles)
12. [Payments and Subscriptions](#payments-and-subscriptions)
13. [Chatbot Behavior](#chatbot-behavior)
14. [Troubleshooting](#troubleshooting)
15. [Future Improvements](#future-improvements)

## Project Overview

JunkSwift connects three user groups:

- Users: browse services, buy services, and use subscription-based premium chatbot features.
- Sellers: create and manage service listings after admin approval.
- Admins: review seller applications, manage users, and review active subscriptions.

The backend exposes REST endpoints under `/api/...`, while the frontend consumes those endpoints using Redux async actions.

## Core Features

- JWT login and registration flow.
- Custom user model with role support (`User`, `Seller`, `Admin`).
- Seller application workflow (pending, approved, declined with reason).
- Service catalog with seller-owned CRUD operations.
- PayPal order creation and capture for one-time purchases.
- Subscription tiers with usage quotas.
- AI chatbot endpoints:
  - Public message endpoint for general assistance.
  - Protected endpoint that deducts usage from active subscriptions.
- Role-protected pages in React using private routes.

## Tech Stack

Backend:

- Django 6
- Django REST Framework
- Simple JWT
- SQLite (local development)
- python-decouple for environment management
- requests (PayPal HTTP integration)
- google-generativeai (Gemini API)

Frontend:

- React (Create React App)
- Redux + redux-thunk
- React Router
- Axios
- Bootstrap + React Bootstrap

## Repository Structure

```text
backend/
  manage.py
  requirements.txt
  db.sqlite3
  backend/              # Django project settings and root URL config
  users/
  applications/
  services/
  orders/
  subscriptions/
  chat/

frontend/
  package.json
  src/
    actions/
    reducers/
    components/
    screens/
```

## How It Works

1. User registers and logs in to receive JWT tokens.
2. Non-seller users can submit a seller application.
3. Admin approves an application, and the user becomes a seller.
4. Sellers create and manage services.
5. Buyers purchase services through PayPal flow.
6. Users can subscribe to plans for premium chatbot usage.
7. Chatbot usage is decremented per protected chatbot request.

## Backend Setup (Django + DRF)

### Prerequisites

- Python 3.11+ recommended
- pip

### Install dependencies

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

### Apply migrations

```bash
python manage.py migrate
```

### (Optional) Create superuser

```bash
python manage.py createsuperuser
```

### Start backend server

```bash
python manage.py runserver
```

Backend default URL: `http://127.0.0.1:8000`

## Frontend Setup (React + Redux)

### Prerequisites

- Node.js 18+ recommended
- npm

### Install and run

```bash
cd frontend
npm install
npm start
```

Frontend default URL: `http://localhost:3000`

## Environment Variables

Create `backend/.env` and define values like this:

```env
# Gemini
GEMINI_API_KEY=your_gemini_api_key

# PayPal
PAYPAL_CLIENT_ID=your_paypal_client_id
PAYPAL_SECRET_KEY=your_paypal_secret_key
PAYPAL_MODE=sandbox
PAYPAL_RETURN_URL=http://localhost:3000/payment-success
PAYPAL_CANCEL_URL=http://localhost:3000/payment-cancel

# Subscription plan
PAYPAL_SUBSCRIPTION_PLAN_ID=your_paypal_plan_id
```

Notes:

- If PayPal keys are missing, PayPal-related endpoints can fail during service startup or request handling.
- If Gemini key is missing, chat endpoints may return provider errors.

## Run the Project Locally

Use two terminals.

Terminal 1 (backend):

```bash
cd backend
.venv\Scripts\activate
python manage.py runserver
```

Terminal 2 (frontend):

```bash
cd frontend
npm start
```

Open `http://localhost:3000`.

## API Reference

Base API URL: `/api`

### Users

- `POST /api/users/register/` (public)
  - Create a new account.
- `POST /api/users/login/` (public)
  - Returns JWT token payload and serialized user data.
- `GET /api/users/profile/` (auth required)
  - Returns current authenticated user profile.
- `GET /api/users/admin/users/` (auth + admin role)
  - Returns all users.

### Applications (Seller Onboarding)

- `POST /api/applications/apply/` (auth)
  - Submit seller application (one per user).
- `GET /api/applications/list/` (auth + admin role)
  - List all seller applications.
- `POST /api/applications/<id>/approve/` (auth + admin role)
  - Approve application and assign merchant ID.
- `POST /api/applications/<id>/decline/` (auth + admin role)
  - Decline application with `decline_reason`.

### Services

- `GET /api/services/list/` (public)
  - List all services.
- `GET /api/services/<id>/` (public)
  - Service detail.
- `GET /api/services/manage/` (auth + seller role)
  - List services for current seller.
- `POST /api/services/manage/` (auth + seller role)
  - Create service owned by current seller.
- `GET /api/services/manage/<id>/` (auth + service owner)
- `PUT /api/services/manage/<id>/` (auth + service owner)
- `DELETE /api/services/manage/<id>/` (auth + service owner)

### Orders

- `POST /api/orders/create/` (auth)
  - Create local order with `service_id`, `paypal_transaction_id`, `price_paid`.
- `GET /api/orders/history/` (auth)
  - Get current user purchase history.
- `POST /api/orders/paypal/create-order/` (auth)
  - Create PayPal checkout order for a service.
- `POST /api/orders/paypal/capture-order/` (auth)
  - Capture a PayPal order and persist purchase.

### Subscriptions

- `GET /api/subscriptions/tiers/` (public)
  - List subscription tiers.
- `GET /api/subscriptions/my-subscription/` (auth)
  - Get current user subscription.
- `POST /api/subscriptions/my-subscription/` (auth)
  - Create or update user subscription.
- `GET /api/subscriptions/admin/list/` (auth + admin role)
  - List active subscriptions.
- `POST /api/subscriptions/paypal/create-subscription/` (auth)
  - Create PayPal subscription and return approval URL.

### Chat

- `POST /api/chat/message/` (public)
  - Public support assistant endpoint.
- `POST /api/chat/ask/` (auth + active subscription)
  - Premium chatbot endpoint; decrements `usage_left`.

## Authentication and Roles

Default DRF permission is authenticated globally, then selected endpoints override it to public where needed.

Protected request format:

```http
Authorization: Bearer <access_token>
```

Role checks in views control access for:

- Admin-only routes
- Seller-only service management routes
- Owner-only service edits and deletes

## Payments and Subscriptions

One-time payments:

- Backend creates PayPal order.
- Frontend redirects/uses PayPal approval flow.
- Backend captures approved order and saves purchase.

Recurring subscriptions:

- Backend creates PayPal billing subscription.
- User approves via returned PayPal `approval_url`.
- Frontend submits `paypal_subscription_id` to activate user subscription and reset quota.

## Chatbot Behavior

Public assistant (`/api/chat/message/`):

- Uses Gemini Flash model.
- Supports context text from frontend.

Premium assistant (`/api/chat/ask/`):

- Requires active subscription.
- Uses Gemini Pro model.
- Decrements usage per successful request.

## Troubleshooting

- 401 Unauthorized on protected endpoints:
  - Confirm the access token is included in `Authorization` header.
- 403 Forbidden on admin/seller routes:
  - Confirm the user role satisfies route checks.
- PayPal errors:
  - Verify `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET_KEY`, and mode.
  - Ensure return/cancel URLs match frontend routes.
- Chatbot provider errors:
  - Verify `GEMINI_API_KEY` and internet access.
- CORS issues:
  - Backend currently allows all origins in development.

## Future Improvements

- Add automated tests for auth, role permissions, and payment flows.
- Add OpenAPI or Swagger docs for endpoint discoverability.
- Add webhook handling for PayPal subscription state sync.
- Add Docker support for one-command local setup.
- Add CI checks for linting and tests.
