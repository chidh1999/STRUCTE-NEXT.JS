# STRUCTE — Frontend (Next.js)

> Repo Git **riêng**. JWT **httpOnly cookies**. **Điều khiển source:** [AGENTS.md](./AGENTS.md) trước.

## Tài liệu điều khiển

| File | Khi nào đọc |
|------|-------------|
| [AGENTS.md](./AGENTS.md) | Mọi task — AI đọc đầu tiên |
| [docs/RULES.md](./docs/RULES.md) | MUST / MUST NOT |
| [docs/tailwind-v4.md](./docs/tailwind-v4.md) | **UI / Tailwind v4 — bắt buộc** |
| [docs/ui-design-system.md](./docs/ui-design-system.md) | Palette, layout, components |
| [docs/add-module.md](./docs/add-module.md) | Thêm module + CRUD permissions |
| [docs/api-contract.md](./docs/api-contract.md) | Gọi API backend |
| [docs/adding-a-feature.md](./docs/adding-a-feature.md) | Checklist chi tiết |
| [docs/ui-page-templates.md](./docs/ui-page-templates.md) | CRUD admin + permission UI |
| [docs/PROMPT-template.md](./docs/PROMPT-template.md) | Copy prompt Cursor |
| [types/contract/README.md](./types/contract/README.md) | Sync types với BE |

---

## Cây thư mục

```
app/
  globals.css                 # @theme inline + tokens light/dark
  layout.tsx                  # ThemeProvider, theme init script
  (auth)/login, register
  (dashboard)/layout.tsx      # getSession()
  (dashboard)/dashboard/...
features/
  <domain>/
    api.ts
    services/
    hooks/
    components/
components/
  ui/                         # Button, ThemeToggle, Card, ...
  layout/
    dashboard-shell.tsx
    sidebar-nav.tsx
    page-header.tsx
lib/
  api-client.ts
  server-api.ts
  theme.ts                    # theme init script + storage key
providers/
  query-provider.tsx
  theme-provider.tsx
middleware.ts
types/contract/
```

---

## Tailwind v4 (tóm tắt)

| Đúng | Sai |
|------|-----|
| `@theme inline` + `:root` / `html.dark` tokens | `@theme` tĩnh, override sau |
| `source(none)` + `@source` code dirs | Auto-scan cả `.md` |
| `bg-brand`, `text-foreground` | Arbitrary var trong className |
| Grid layout admin | Fixed sidebar + padding var |

Chi tiết + checklist: **[docs/tailwind-v4.md](./docs/tailwind-v4.md)**

---

## Hai tầng API

| Ngữ cảnh | Đặt code ở đâu |
|----------|----------------|
| Browser, forms, Query | `features/*/api.ts` → `lib/api-client.ts` |
| Server Component | `features/*/services/*.ts` → `lib/server-api.ts` |

---

## Auth & session

- Cookies: `access_token` + `refresh_token` (httpOnly)
- `credentials: 'include'` trên mọi request client
- 401 → refresh → retry
- `middleware.ts`: `/dashboard` cần cookie

---

## Theme light / dark

- Toggle: `components/ui/theme-toggle.tsx`
- Preference: `localStorage` key `structe-theme` (không phải JWT)
- Tokens: `app/globals.css`

---

## Env

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
```

---

## Chạy local

```bash
cp .env.local.example .env.local
npm install && npm run dev
```

---

## Thêm feature

→ [docs/adding-a-feature.md](./docs/adding-a-feature.md)  
→ [docs/tailwind-v4.md](./docs/tailwind-v4.md)  
→ [docs/ui-design-system.md](./docs/ui-design-system.md)
