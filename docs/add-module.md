# Thêm module frontend — Entry point

> Repo **frontend** deploy độc lập. File này điều khiển **chỉ phần FE**.  
> **Điều kiện:** repo backend đã có API (bảng handoff hoặc Swagger).

Checklist chi tiết: [adding-a-feature.md](./adding-a-feature.md)  
API contract: [api-contract.md](./api-contract.md)  
Types sync: [types/contract/README.md](../types/contract/README.md)  
Prompt copy: [PROMPT-template.md](./PROMPT-template.md)

---

## Quy ước mặc định: CRUD permissions (sync BE)

BE tạo module → **luôn** 4 permission `{domain}:read|create|update|delete`:

| Permission | FE dùng cho |
|------------|-------------|
| `{domain}:read` | `requirePageAccess`, sidebar, list |
| `{domain}:create` | Nút Add |
| `{domain}:update` | Nút Edit |
| `{domain}:delete` | Nút Delete |

| Method | Path (dưới `/api/v1`) | Permission |
|--------|----------------------|------------|
| GET | `/{domain}`, `/{domain}/:id` | `{domain}:read` |
| POST | `/{domain}` | `{domain}:create` |
| PATCH | `/{domain}/:id` | `{domain}:update` |
| DELETE | `/{domain}/:id` | `{domain}:delete` |

Mẫu: `features/users/`

---

## Input từ backend (bắt buộc trước khi code FE)

- [ ] Bảng API: method, path, permission, body/response shape
- [ ] Hoặc Swagger BE: `/api/docs`
- [ ] `NEXT_PUBLIC_API_URL` trỏ đúng API (local / prod)

---

## Checklist (tóm tắt)

- [ ] Đọc [AGENTS.md](../AGENTS.md) → [RULES.md](./RULES.md)
- [ ] Liệt kê file tạo/sửa **trước** khi code
- [ ] `types/contract/{domain}.ts` + `types/api.ts`
- [ ] `features/{domain}/api.ts`
- [ ] `hooks/` + `components/` (UI theo prompt của bạn)
- [ ] `app/(dashboard)/dashboard/{domain}/page.tsx` — mỏng
- [ ] `lib/permissions.ts` → `ROUTE_READ_PERMISSION`
- [ ] `sidebar-nav.tsx` + `usePermissions()` gate nút
- [ ] Light + dark mode

---

## Prompt (copy vào Cursor — repo frontend)

```text
Module "{domain}" — frontend STRUCTE.

Điều kiện: đã có bảng API từ backend (paste bên dưới).

Đọc: docs/add-module.md → docs/adding-a-feature.md → types/contract/README.md
UI: docs/ui-page-templates.md + docs/tailwind-v4.md

API từ BE:
[paste bảng method/path/permission/body]

Yêu cầu:
- contract + features/{domain} + page + sidebar + ROUTE_READ_PERMISSION
- usePermissions gate create/update/delete
- credentials: 'include', không localStorage JWT

UI / thiết kế:
[paste layout, fields, actions...]
```

---

## Full stack (2 repo — 2 prompt hoặc 2 phase)

1. **Repo backend trước** — `docs/add-module.md` → xuất bảng API  
2. **Repo frontend sau** — prompt trên + bảng API

Không cần folder docs chung ở workspace root.

---

## Sau khi xong

- [ ] Login admin → `/dashboard/{domain}` → CRUD theo quyền
- [ ] Cập nhật `types/contract/README.md` bảng sync
