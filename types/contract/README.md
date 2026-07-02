# API contract types (manual sync with backend)

Không dùng OpenAPI / shared monorepo package — **đồng bộ tay** với Nest.

## Bảng map FE ↔ BE

| FE file | BE source |
|---------|-----------|
| `api.ts` | `backend/src/common/interfaces/api-response.interface.ts` |
| `dashboard.ts` | `backend/src/dashboard/interfaces/dashboard-overview.interface.ts` |
| `auth.ts` | `backend/src/auth/interfaces/auth-user.interface.ts`, `auth/dto/login.dto.ts`, `auth/dto/register.dto.ts` |
| `permissions.ts` | `backend/src/common/constants/permissions.ts` |
| `user.ts` | `backend/src/users/schemas/user.schema.ts` (toJSON shape) |
| `roles.ts` | `backend/src/roles/schemas/role.schema.ts` (toJSON shape) |
| `documents.ts` | `backend/src/documents/schemas/*.ts` (toJSON shape) |
| `health.ts` | `backend/src/health/health.controller.ts` |
| `{feature}.ts` | `backend/src/{feature}/` DTO + schema JSON |

## Khi thêm module mới

1. Tạo `types/contract/{feature}.ts`
2. Export từ `types/api.ts`
3. Cập nhật bảng trên (thêm một dòng)
4. FE `features/{feature}/api.ts` dùng type từ contract

## Quy tắc

- Field names **khớp** BE response `data` (camelCase như BE trả về)
- `Role`, `Permission` — copy từ BE enum, không tự nghĩ thêm
- Không import React vào `types/contract/*`

## Checklist sync (mỗi PR đụng API)

- [ ] Đổi DTO/schema BE → đổi file contract FE tương ứng
- [ ] Build FE: `npm run build` pass
- [ ] Ghi trong PR: "Types synced: contract/xxx.ts"
