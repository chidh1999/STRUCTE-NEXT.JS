# API contract (frontend ↔ backend)

> Frontend repo độc lập — file này mô tả cách FE gọi API backend (repo khác).

## Env

```bash
# .env.local / production build
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

Production: URL HTTPS public của API (ví dụ `https://api.example.com/api/v1`).

## Response envelope

```json
{ "success": true, "data": {} }
{ "success": false, "error": { "code": "...", "message": "..." } }
```

Xử lý qua `lib/api-client.ts` / `lib/server-api.ts` — không parse tay trong components.

## Auth

- Cookie httpOnly `access_token` + `refresh_token`
- Mọi request browser: `credentials: 'include'`
- 401 → refresh qua `auth-refresh-client` / `auth-refresh-server`
- **Không** lưu JWT trong `localStorage`

## Permissions UI (mặc định module CRUD)

Sync với BE — mỗi `{domain}`:

| Permission | FE |
|------------|-----|
| `{domain}:read` | Trang + sidebar (`ROUTE_READ_PERMISSION`, `requirePageAccess`) |
| `{domain}:create` | Nút tạo |
| `{domain}:update` | Nút sửa |
| `{domain}:delete` | Nút xóa |

Helper: `lib/permissions.ts`, hook `usePermissions()`.

## Types sync

DTO/entity shape → `types/contract/{domain}.ts` — cập nhật khi BE đổi API.

Bảng sync: [types/contract/README.md](../types/contract/README.md)

## Khi backend thêm module mới

1. Nhận bảng API từ PR/issue BE hoặc Swagger
2. Làm theo [add-module.md](./add-module.md)
