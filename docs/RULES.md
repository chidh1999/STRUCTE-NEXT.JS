# RULES — Frontend (bắt buộc)

> AI và dev **phải tuân thủ** trước khi sửa code.

## Đọc trước khi code

1. [../AGENTS.md](../AGENTS.md)
2. File này (`RULES.md`)
3. [../STRUCTE.md](../STRUCTE.md)
4. [adding-a-feature.md](./adding-a-feature.md) — khi thêm feature
5. **[tailwind-v4.md](./tailwind-v4.md)** — khi viết/sửa UI (**bắt buộc**)
6. **[ui-page-templates.md](./ui-page-templates.md)** — template CRUD + permission UI (**bắt buộc khi thêm trang admin**)
7. [ui-design-system.md](./ui-design-system.md) — palette, layout, components
7. [../types/contract/README.md](../types/contract/README.md) — khi đụng types API

---

## MUST (bắt buộc)

| # | Quy tắc |
|---|---------|
| 1 | HTTP **browser**: chỉ `lib/api-client.ts` — `credentials: 'include'` |
| 2 | HTTP **server**: chỉ `lib/server-api.ts` hoặc `features/<name>/services/*.ts` |
| 3 | Endpoints theo domain: **`features/<name>/api.ts`** — không thêm path vào `api-client` |
| 4 | `app/**/page.tsx` **mỏng** — compose components, không `fetch` / try-catch API |
| 5 | Route login/register: `app/(auth)/` — protected: `app/(dashboard)/` |
| 6 | Layout dashboard: `getSession()` trong `(dashboard)/layout.tsx` |
| 7 | Client state / mutations: **TanStack Query** trong `features/<name>/hooks/` |
| 8 | UI tái sử dụng: `components/ui/` — **không** gọi API |
| 9 | Types: `types/contract/<domain>.ts` — sync với BE |
| 10 | 401: `auth-refresh-client` / `auth-refresh-server` — không tự chế redirect |
| 11 | **Tailwind v4:** `source(none)` + `@theme inline` + `bg-brand` — xem [tailwind-v4.md](./tailwind-v4.md) |
| 12 | **Dashboard layout:** `dashboard-shell` + `PageHeader` + CSS Grid — không fixed sidebar |
| 13 | **Theme:** toggle qua `ThemeToggle` + `structe-theme` localStorage (OK); init script trong `<body>` |
| 14 | **CRUD UI:** `{domain}:read` gate trang + nav; create/update/delete gate nút — xem [ui-page-templates.md](./ui-page-templates.md) |

---

## MUST NOT (cấm)

| # | Cấm |
|---|-----|
| 1 | `localStorage` / `sessionStorage` cho **JWT** |
| 2 | `fetch` / `axios` trong `page.tsx`, `components/ui/` |
| 3 | God file `lib/api.ts` chứa mọi endpoint |
| 4 | Import `features/a` → `features/b` |
| 5 | Sửa `lib/api-client.ts` để thêm endpoint domain |
| 6 | Bypass cookie auth |
| 7 | Business logic dày trong `page.tsx` |
| 8 | **Arbitrary var trong className** — Tailwind v4 không ổn định |
| 9 | **`@theme` không `inline`** rồi expect dark mode hoạt động |
| 10 | Hardcode `#hex` màu trong component TSX |
| 11 | `<script>` / `<Script>` con trực tiếp của `<html>` |
| 12 | Sidebar fixed + main padding bằng CSS var |
| 13 | Ghi literal class Tailwind trong `.md` (Tailwind scan → CSS invalid) |
| 14 | Nav riêng mỗi trang — dùng `sidebar-nav.tsx` |

---

## Cấu trúc feature chuẩn

```
features/<name>/
├── api.ts
├── services/              # server loaders (optional)
├── hooks/                 # TanStack Query (optional)
└── components/

app/(dashboard)/dashboard/<name>/page.tsx
types/contract/<name>.ts
```

---

## Auth & refresh

| Ngữ cảnh | File |
|----------|------|
| Browser + retry 401 | `lib/auth-refresh-client.ts` + `lib/api-client.ts` |
| Server + retry 401 | `lib/auth-refresh-server.ts` + `lib/server-api.ts` |
| Route guard | `middleware.ts` |

---

## Thêm feature / UI mới

→ [adding-a-feature.md](./adding-a-feature.md)  
→ [tailwind-v4.md](./tailwind-v4.md)  
→ [ui-design-system.md](./ui-design-system.md)  
→ [PROMPT-template.md](./PROMPT-template.md)
