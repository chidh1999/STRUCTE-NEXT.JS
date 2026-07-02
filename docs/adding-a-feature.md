# Thêm feature frontend — Checklist

> Thay `{domain}` / `{Domain}` (vd. `products`, `Products`).  
> **BE phải có API trước** (hoặc làm BE trong cùng task).  
> Entry: [add-module.md](./add-module.md) · API: [api-contract.md](./api-contract.md)

---

## Quy ước mặc định: CRUD permissions (sync BE)

BE tạo module mới → **luôn** có 4 permission `{domain}:read|create|update|delete`. FE mirror:

| Permission | FE dùng cho |
|------------|-------------|
| `{domain}:read` | `requirePageAccess`, sidebar, list |
| `{domain}:create` | Nút Add |
| `{domain}:update` | Nút Edit |
| `{domain}:delete` | Nút Delete |

API map (chuẩn REST):

| Method | Path | Permission |
|--------|------|------------|
| GET | `/{domain}` | `{domain}:read` |
| POST | `/{domain}` | `{domain}:create` |
| PATCH | `/{domain}/:id` | `{domain}:update` |
| DELETE | `/{domain}/:id` | `{domain}:delete` |

---

## Trước khi bắt đầu

- [ ] Đã đọc [RULES.md](./RULES.md)
- [ ] **UI:** đã đọc [tailwind-v4.md](./tailwind-v4.md) + [ui-design-system.md](./ui-design-system.md) + [ui-page-templates.md](./ui-page-templates.md)
- [ ] Có bảng API từ BE (4 permission CRUD ở trên)
- [ ] `NEXT_PUBLIC_API_URL` kết thúc bằng `/api/v1`

---

## Checklist

### 1. Types (contract với BE)

- [ ] Tạo `types/contract/{domain}.ts`
- [ ] Export trong `types/api.ts`
- [ ] Cập nhật [types/contract/README.md](../types/contract/README.md) bảng sync

### 2. Feature API (client)

- [ ] `features/{domain}/api.ts`

```ts
import { api } from "@/lib/api-client";
import type { Product } from "@/types/contract/{domain}";

export const productsApi = {
  getList: () => api.get<Product[]>("/products"),
};
```

### 3. Server loader (nếu page SSR)

- [ ] `features/{domain}/services/load-{domain}.ts`

```ts
import { serverApi } from "@/lib/server-api";
export async function loadProducts() {
  return serverApi.get<Product[]>("/products");
}
```

- [ ] **Không** try/catch trong `page.tsx`

### 4. Client hooks (nếu cần refresh / form / table client)

- [ ] `features/{domain}/hooks/use-{domain}.ts`
- [ ] `features/{domain}/hooks/use-{domain}-mutations.ts` (nếu CRUD)

### 5. Components (UI)

- [ ] `features/{domain}/components/` — UI logic domain (theo mô tả UI trong prompt)
- [ ] Dùng `components/ui/*`: Button, Card, Alert, Spinner, Badge, StatCard
- [ ] Dashboard: `PageHeader` + `Card` — [ui-design-system.md](./ui-design-system.md)
- [ ] **Tailwind v4:** chỉ `bg-brand`, `text-foreground`, … — **không** arbitrary var trong className — [tailwind-v4.md](./tailwind-v4.md)
- [ ] Trang dashboard mới → link trong `components/layout/sidebar-nav.tsx`

### 6. Route (page mỏng)

- [ ] `app/(dashboard)/dashboard/{domain}/page.tsx`

```tsx
import { ProductsPageClient } from "@/features/products/components/products-page-client";

export default async function ProductsPage() {
  return <ProductsPageClient />;
}
```

### 7. Navigation

- [ ] Thêm item trong `components/layout/sidebar-nav.tsx`

### 8. Permissions (UI — BẮT BUỘC với module CRUD)

Mặc định sync 4 quyền BE: `{domain}:read|create|update|delete`.

- [ ] `lib/permissions.ts` → `ROUTE_READ_PERMISSION["/dashboard/{domain}"] = "{domain}:read"`
- [ ] `page.tsx`: `getSession()` + `requirePageAccess(user, "/dashboard/{domain}")`
- [ ] `components/layout/sidebar-nav.tsx` — item + `readPermission: "{domain}:read"`
- [ ] Client: `usePermissions()` gate nút

```tsx
const DOMAIN = "{domain}";
const { canCreate, canUpdate, canDelete } = usePermissions();

{canCreate(DOMAIN) ? <Button>Add</Button> : null}
{canUpdate(DOMAIN) ? <Button>Edit</Button> : null}
{canDelete(DOMAIN) ? <Button variant="danger">Delete</Button> : null}
```

Chi tiết: [ui-page-templates.md](./ui-page-templates.md)

### 9. Kiểm tra tay

- [ ] Login → vào trang mới
- [ ] Refresh trang (SSR cookie forward)
- [ ] Logout → không vào được dashboard
- [ ] **Light + dark mode** — toggle ☀️/🌙, refresh giữ preference
- [ ] Không warning hydration / console error

---

## Không làm

- `fetch` trong `page.tsx`
- JWT trong `localStorage`
- Import chéo `features/a` → `features/b`
- Sửa `lib/api-client.ts` để thêm endpoint
- **Arbitrary var trong className**, **`@theme` không inline**, hex màu trong TSX
- Layout `fixed` sidebar + padding var
- `<script>` con trực tiếp của `<html>`

---

## Tham chiếu mẫu

| Mục | Mẫu |
|-----|-----|
| SSR dashboard | `features/dashboard/` + `app/(dashboard)/dashboard/page.tsx` |
| Client Query | `features/users/` + `dashboard/users/page.tsx` |
| Auth forms | `features/auth/` |
| Users CRUD + permissions | [ui-page-templates.md](./ui-page-templates.md) |
| Tailwind v4 | [tailwind-v4.md](./tailwind-v4.md) |
| UI visual | [ui-design-system.md](./ui-design-system.md) |
