# API Reference

## Public endpoints

- `GET /api/health`
- `GET /api/brand`
- `GET /api/collections`
- `GET /api/collections/<slug>`
- `GET /api/gallery`
- `GET /api/products`
- `GET /api/products/<slug>`
- `POST /api/enquiries`

## Studio authentication

- `POST /api/auth/login`

Send:

```json
{ "email": "admin@example.com", "password": "your-password" }
```

The response includes a bearer token. Store it securely and send it as:

```text
Authorization: Bearer <token>
```

## Protected Studio endpoints

- `GET /api/admin/overview`
- `GET /api/admin/customers`
- `POST /api/admin/customers`
- `GET /api/admin/orders`
- `POST /api/admin/orders`
- `PATCH /api/admin/orders/<id>/status`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `GET /api/admin/gallery`
- `POST /api/admin/gallery`
- `GET /api/admin/calendar`

All Studio endpoints require a valid bearer token and an active user with an allowed role.
