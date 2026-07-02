# STRUCTE Frontend (Next.js)

Repo **deploy độc lập**. Auth qua httpOnly cookies từ API backend (repo khác).

**Điều khiển source:** [AGENTS.md](./AGENTS.md) → [docs/RULES.md](./docs/RULES.md) → [STRUCTE.md](./STRUCTE.md)

---

## Tài liệu

| Khi làm gì | File |
|------------|------|
| Thêm module / feature | [docs/add-module.md](./docs/add-module.md) → [docs/adding-a-feature.md](./docs/adding-a-feature.md) |
| API contract (gọi BE) | [docs/api-contract.md](./docs/api-contract.md) |
| Types sync BE | [types/contract/README.md](./types/contract/README.md) |
| UI / Tailwind v4 | [docs/tailwind-v4.md](./docs/tailwind-v4.md) |
| CRUD admin + permissions | [docs/ui-page-templates.md](./docs/ui-page-templates.md) |
| Design system | [docs/ui-design-system.md](./docs/ui-design-system.md) |
| Prompt AI | [docs/PROMPT-template.md](./docs/PROMPT-template.md) |
| CI/CD | [.github/workflows/ci.yml](./.github/workflows/ci.yml) |

---

## Quick start

```bash
cp .env.local.example .env.local
npm install && npm run dev
```

- Web: http://localhost:3000  
- API (env): `NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1`  
- Login: `admin@structe.dev` / `Admin123!`

| Route | Mô tả |
|-------|--------|
| `/login`, `/register` | Public |
| `/dashboard` | Overview |
| `/dashboard/users` | Users CRUD + permissions |

---

## Docker

```bash
npm run docker:up
npm run docker:dev
```

Build prod: set `NEXT_PUBLIC_API_URL` = URL HTTPS API public.

---

## Thêm module → file nào

| Layer | Path |
|-------|------|
| Types | `types/contract/{domain}.ts` |
| API client | `features/{domain}/api.ts` |
| Logic / UI | `features/{domain}/hooks/`, `components/` |
| Route | `app/(dashboard)/dashboard/{domain}/page.tsx` |
| Permissions UI | `lib/permissions.ts`, `sidebar-nav.tsx`, `usePermissions()` |

**Cần bảng API từ repo backend trước** — xem [docs/add-module.md](./docs/add-module.md).
