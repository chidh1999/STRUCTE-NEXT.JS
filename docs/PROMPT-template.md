# Prompt templates — Frontend

Copy vào Cursor khi giao việc cho AI (repo **frontend**).

Entry: [add-module.md](./add-module.md) · API: [api-contract.md](./api-contract.md)

---

## Thêm feature mới (FE — BE đã có API)

```text
Viết feature "{domain}" trong frontend theo STRUCTE.

Trước khi code — đọc theo thứ tự:
1. AGENTS.md
2. docs/add-module.md
3. docs/RULES.md
4. STRUCTE.md
5. docs/adding-a-feature.md
6. docs/tailwind-v4.md          ← bắt buộc nếu có UI
7. docs/ui-page-templates.md
8. types/contract/README.md

API backend (paste từ repo BE / Swagger):
- GET    /api/v1/{domain}           → {domain}:read
- POST   /api/v1/{domain}           → {domain}:create
- PATCH  /api/v1/{domain}/:id       → {domain}:update
- DELETE /api/v1/{domain}/:id       → {domain}:delete

Yêu cầu:
- Liệt kê file tạo/sửa TRƯỚC khi implement.
- types/contract/{domain}.ts sync BE
- features/{domain}/api.ts
- ROUTE_READ_PERMISSION + sidebar-nav + requirePageAccess
- usePermissions gate create/update/delete
- credentials: 'include', không localStorage JWT
```

---

## Admin CRUD page (FE — BE đã có API CRUD)

```text
Trang admin CRUD "{domain}" — frontend STRUCTE.

Đọc: docs/add-module.md → ui-page-templates.md → tailwind-v4.md → RULES.md
Reference: features/users/

API (paste từ backend):
[paste bảng method/path/permission/body]

Yêu cầu:
- ROUTE_READ_PERMISSION + sidebar-nav
- page.tsx: requirePageAccess (read)
- *-page-client: PageHeader + Card + usePermissions gate nút
```

---

## Thêm giao diện / dashboard page

```text
Giao diện "{name}" — frontend STRUCTE.

Đọc: tailwind-v4.md, ui-design-system.md, RULES.md
Dùng PageHeader + Card/StatCard + components/ui/*
Test light/dark toggle.
```

---

## Module mới (2 repo — BE trước, FE sau)

```text
Bước 1 — repo backend: docs/add-module.md → xuất bảng API
Bước 2 — repo frontend (prompt này):

Module "{domain}" — frontend STRUCTE.
API từ BE: [paste bảng]
UI: [mô tả của tôi]
Đọc: docs/add-module.md → adding-a-feature.md
```

---

## Sửa bug UI

```text
Sửa bug UI feature "{name}" — frontend only.
Đọc: AGENTS.md, docs/RULES.md, docs/tailwind-v4.md
```

---

## Review

```text
Review frontend theo docs/RULES.md + tailwind-v4.md.
Kiểm tra: CRUD có ROUTE_READ_PERMISSION + sidebar + usePermissions gate nút.
```
