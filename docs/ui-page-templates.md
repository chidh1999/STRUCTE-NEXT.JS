# UI Page Templates — Admin CRUD

> **Bắt buộc đọc** khi tạo trang dashboard mới có CRUD.  
> Kèm [ui-design-system.md](./ui-design-system.md) + [tailwind-v4.md](./tailwind-v4.md).

---

## Quy ước permission (chỉ CRUD)

Mỗi domain (module) có **4 quyền**:

| Permission | Backend | Frontend |
|------------|---------|----------|
| `{domain}:read` | `GET` list/detail | **Vào trang** + **nav** + gọi API đọc |
| `{domain}:create` | `POST` | Nút **Create** / form tạo |
| `{domain}:update` | `PATCH`/`PUT` | Nút **Edit** / gán role |
| `{domain}:delete` | `DELETE` | Nút **Delete** |

**Không thêm** quyền `manage`, `access`, … — gom hết vào 4 quyền trên.

Role mặc định:

| Role | Quyền |
|------|-------|
| `admin` | Tất cả `{domain}:*` |
| `user` | Chỉ `{domain}:read` |

---

## Luồng FE

```
middleware.ts          → chỉ check cookie (đã login)
page.tsx (SSR)         → getSession() + requirePageAccess(path)
sidebar-nav.tsx        → ẩn link nếu thiếu read permission
page-client.tsx        → usePermissions() gate nút create/update/delete
BE @RequirePermissions → source of truth
```

### File helper

| File | Vai trò |
|------|---------|
| `lib/permissions.ts` | `hasPermission`, `canRead/Create/Update/Delete`, `ROUTE_READ_PERMISSION` |
| `lib/require-page-access.ts` | SSR redirect nếu thiếu read |
| `features/auth/hooks/use-permissions.ts` | Hook client cho components |

Thêm trang mới → cập nhật `ROUTE_READ_PERMISSION` + `sidebar-nav.tsx`.

---

## Cấu trúc feature (mẫu)

```
features/{domain}/
├── api.ts
├── hooks/
│   ├── use-{domain}.ts           # list query
│   └── use-{domain}-mutations.ts # create/update/delete
├── components/
│   ├── {domain}-page-client.tsx  # PageHeader + Card + states
│   ├── {domain}-list.tsx         # rows + action buttons
│   └── {domain}-form-dialog.tsx  # create/edit modal (optional)
app/(dashboard)/dashboard/{domain}/page.tsx
```

### Page server (mỏng + gate read)

```tsx
import { getSession } from "@/features/auth/services/get-session";
import { requirePageAccess } from "@/lib/require-page-access";
import { {Domain}PageClient } from "@/features/{domain}/components/{domain}-page-client";

export default async function {Domain}Page() {
  const user = await getSession();
  requirePageAccess(user, "/dashboard/{domain}");
  return <{Domain}PageClient />;
}
```

### Page client (shell cố định)

```
space-y-6
├── PageHeader
│   ├── title + description
│   └── action: Refresh + Create (nếu canCreate)
├── Alert (mutation errors)
└── Card
    ├── CardTitle
    ├── Spinner (loading)
    ├── Alert (fetch error)
    ├── Empty state (border dashed)
    └── List + row Edit/Delete (gate update/delete)
```

---

## Permission → UI (copy pattern)

```tsx
const DOMAIN = "users";
const { canCreate, canUpdate, canDelete } = usePermissions();

// PageHeader
{canCreate(DOMAIN) ? <Button onClick={openCreate}>Add user</Button> : null}

// List row
{canUpdate(DOMAIN) ? <Button variant="ghost" onClick={() => onEdit(user)}>Edit</Button> : null}
{canDelete(DOMAIN) ? <Button variant="danger" onClick={() => onDelete(user)}>Delete</Button> : null}
```

---

## Nav item mới

Trong `components/layout/sidebar-nav.tsx`:

```tsx
{
  href: "/dashboard/{domain}",
  label: "{Label}",
  readPermission: "{domain}:read",  // hoặc ROUTE_READ_PERMISSION["/dashboard/{domain}"]
  icon: (...),
}
```

Và thêm vào `lib/permissions.ts`:

```tsx
export const ROUTE_READ_PERMISSION = {
  // ...
  "/dashboard/{domain}": "{domain}:read",
};
```

---

## Checklist trang CRUD mới

- [ ] BE: 4 permission + `@RequirePermissions` trên từng route
- [ ] `types/contract/{domain}.ts` sync BE
- [ ] `ROUTE_READ_PERMISSION` + nav item
- [ ] `page.tsx` → `requirePageAccess`
- [ ] `*-page-client.tsx` → PageHeader + Card + states
- [ ] Nút Create/Edit/Delete gate qua `usePermissions()`
- [ ] Token Tailwind — không arbitrary var
- [ ] Test light + dark mode

---

## Reference implementation

| Mục | File |
|-----|------|
| Full CRUD + permissions | `features/users/` |
| Page gate | `app/(dashboard)/dashboard/users/page.tsx` |
| Nav filter | `components/layout/sidebar-nav.tsx` |
| Helpers | `lib/permissions.ts`, `use-permissions.ts` |

---

## Liên kết

- [ui-design-system.md](./ui-design-system.md)
- [tailwind-v4.md](./tailwind-v4.md)
- [adding-a-feature.md](./adding-a-feature.md)
- [PROMPT-template.md](./PROMPT-template.md)
