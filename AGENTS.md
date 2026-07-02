<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# STRUCTE Frontend — Agent rules

## Trước mọi task

1. Read **[docs/RULES.md](./docs/RULES.md)** — MUST / MUST NOT
2. Read **[STRUCTE.md](./STRUCTE.md)** — architecture
3. Thêm/sửa feature: **[docs/adding-a-feature.md](./docs/adding-a-feature.md)**
4. **UI / Tailwind v4:** **[docs/tailwind-v4.md](./docs/tailwind-v4.md)** — **bắt buộc khi làm giao diện**
5. **UI CRUD admin:** **[docs/ui-page-templates.md](./docs/ui-page-templates.md)** — permission + layout trang mới
6. **UI visual:** **[docs/ui-design-system.md](./docs/ui-design-system.md)**
6. Types API: **[types/contract/README.md](./types/contract/README.md)**
7. Prompt mẫu: **[docs/PROMPT-template.md](./docs/PROMPT-template.md)**

**Output:** Liệt kê file sẽ tạo/sửa **trước**, rồi mới implement.

---

## Task: "thêm module / feature X"

- Entry: [docs/add-module.md](./docs/add-module.md) · API: [docs/api-contract.md](./docs/api-contract.md)
- BE API paths phải rõ (từ user hoặc implement BE trước)
- **Mặc định:** 4 permission `{domain}:read|create|update|delete` (sync BE)
- Follow `docs/adding-a-feature.md` checklist **100%**
- `features/<name>/api.ts` — **never** add endpoints to `lib/api-client.ts`
- `types/contract/<name>.ts` sync với BE
- UI dashboard → đọc `tailwind-v4.md` + `ui-design-system.md` + `ui-page-templates.md`

---

## Core rules (tóm tắt)

- HTTP client: `lib/api-client.ts` with `credentials: 'include'` (httpOnly cookies)
- Server data: `lib/server-api.ts` + `features/<name>/services/`
- Client state: TanStack Query in `features/<name>/hooks/`
- Pages in `app/` stay thin; no try/catch API blocks in pages
- Protected: `app/(dashboard)/`; auth: `app/(auth)/`
- UI primitives: `components/ui/` only — no API calls
- **Tailwind v4:** `source(none)` + `@theme inline`, `bg-brand`/`text-foreground` — **never** arbitrary var in className
- **CRUD permissions:** `{domain}:read` = page + nav; create/update/delete = buttons — see `docs/ui-page-templates.md`
- **Layout:** CSS Grid admin shell — **never** fixed sidebar + padding var
- **Theme:** `ThemeToggle` + `structe-theme` localStorage; script init in `<body>`
- No cross-import `features/*`
- Never localStorage for JWT
- 401: `lib/auth-refresh-client.ts` / `lib/auth-refresh-server.ts`
