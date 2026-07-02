# UI Design System — STRUCTE Frontend

> **Bắt buộc đọc** trước khi thêm/sửa giao diện.  
> **Tailwind v4:** đọc thêm [tailwind-v4.md](./tailwind-v4.md) — tránh bug màu/layout/theme.

Mục tiêu: admin panel **trẻ trung, sáng tạo**, màu **tươi nhưng không chói**.

---

## Triết lý

| Nguyên tắc | Ý nghĩa |
|------------|---------|
| **Soft & fresh** | Teal (brand) + indigo (accent) pastel — không neon |
| **Breathing room** | Padding rộng (`p-6`, `gap-6`), card shadow nhẹ |
| **Consistency** | Token `@theme inline` + `components/ui/*` — không hex lẻ |
| **Admin-first** | Sidebar grid, header sticky, content grid rõ |
| **No API in UI** | `components/ui/`, `components/layout/` — **không** fetch |

---

## Design tokens

Định nghĩa trong `app/globals.css`:

1. `:root, html.light` → `--background`, `--brand`, …
2. `html.dark` → override cùng tên biến
3. `@theme inline` → map `--color-*` cho Tailwind

| Class Tailwind | Vai trò |
|----------------|---------|
| `bg-background` | Nền trang |
| `bg-surface` | Card, sidebar, input |
| `bg-brand` / `text-brand` | Primary accent (teal) |
| `text-heading` | Tiêu đề — contrast cao hơn body |
| `text-foreground` | Body / mô tả |
| `text-muted` | Label, caption |
| `border-border-soft` | Viền card nhẹ |

**MUST:** `bg-brand`, `text-foreground`  
**MUST NOT:** arbitrary var trong className — xem [tailwind-v4.md](./tailwind-v4.md)

### Light / Dark palette

| Token | Light | Dark |
|-------|-------|------|
| Nền | `#f8fbff` | `#0f172a` |
| Surface | `#ffffff` | `#1e293b` |
| Body | `#64748b` | `#94a3b8` |
| Heading | `#475569` | `#e2e8f0` |
| Brand | `#14b8a6` | `#2dd4bf` |

- Toggle: `components/ui/theme-toggle.tsx` (☀️ / 🌙)
- Storage: `localStorage` key `structe-theme` (OK — không phải JWT)
- Logic: `lib/theme.ts`, `providers/theme-provider.tsx`
- Init script: đầu `<body>` trong `app/layout.tsx`

### Component classes (`@layer components`)

| Class | Dùng cho |
|-------|----------|
| `ui-btn-primary` | CTA chính |
| `ui-btn-secondary` | Nút phụ |
| `ui-btn-ghost` | Logout, link-style |
| `ui-card` / `ui-card-title` | Card container |
| `ui-input` | Form inputs |

### Canvas classes

```html
<div class="dashboard-canvas">  <!-- dashboard -->
<div class="auth-canvas">       <!-- login/register -->
```

Gradient dùng `var(--brand-soft)`, `var(--background)` — không hex cứng.

---

## Layout admin panel

```
┌─────────────┬──────────────────────────────────┐
│  Sidebar    │  Header (theme + user + logout)  │
│  (grid col) │──────────────────────────────────│
│  - logo     │  PageHeader (title + action)     │
│  - nav      │  Content (cards, grids, tables)  │
└─────────────┴──────────────────────────────────┘
```

**CSS Grid** `lg:grid-cols-[17rem_1fr]` — không `position: fixed` + padding var.

| File | Vai trò |
|------|---------|
| `components/layout/dashboard-shell.tsx` | Shell |
| `components/layout/sidebar-nav.tsx` | Nav + active state |
| `components/layout/page-header.tsx` | Title + action |

**Mobile:** sidebar ẩn → nav ngang dưới header.

---

## Components UI (`components/ui/`)

| Component | Khi dùng |
|-----------|----------|
| `Button` | `primary`, `secondary`, `ghost`, `danger` |
| `Card` + `CardTitle` | Section content |
| `StatCard` | Dashboard stats |
| `Badge` | Role, status |
| `Avatar` | User initials |
| `Alert` | Error / success / info |
| `Input`, `Label` | Forms |
| `Spinner` | Loading |
| `ThemeToggle` | Light/dark switch |

Thêm component → `components/ui/`, dùng token Tailwind (`bg-surface`, …), không API.

---

## Page patterns

### Dashboard (SSR)

```
features/dashboard/services/load-dashboard-overview.ts
features/dashboard/components/dashboard-overview.tsx
app/(dashboard)/dashboard/page.tsx
```

### List (client Query)

```
features/{name}/hooks/use-{name}.ts
features/{name}/components/{name}-page-client.tsx
```

### Auth

- `app/(auth)/layout.tsx` — logo + card + `ThemeToggle`
- `features/auth/components/*-form.tsx`

---

## Typography & spacing

- Title: `text-2xl font-bold text-heading` (PageHeader)
- Description: `text-sm text-muted`
- Section: `CardTitle` — uppercase, muted
- Grid stats: `grid gap-4 sm:grid-cols-2 xl:grid-cols-4`
- Radius: `rounded-xl` (input), `rounded-2xl` (card)

---

## Màu — DO / DON'T

| DO | DON'T |
|----|-------|
| `bg-brand-soft`, `text-brand` | `#hex` trong TSX |
| `text-heading` / `text-muted` | Arbitrary var trong className |
| Grid layout | Fixed sidebar + pl var |
| Test light + dark | Chỉ test một mode |

---

## Checklist UI mỗi feature

- [ ] Đọc [tailwind-v4.md](./tailwind-v4.md) + file này
- [ ] `PageHeader` + `Card` / `StatCard`
- [ ] Token Tailwind — không arbitrary var
- [ ] Empty / loading / error states
- [ ] Permission UI qua `useAuth()` (nếu có action)
- [ ] Nav mới → `sidebar-nav.tsx`
- [ ] Toggle theme vẫn hoạt động trên trang mới

---

## Tham chiếu

| Trang | File |
|-------|------|
| Shell | `components/layout/dashboard-shell.tsx` |
| Overview | `features/dashboard/components/dashboard-overview.tsx` |
| Users CRUD | `features/users/` — **mẫu CRUD + permission** |
| Auth | `app/(auth)/layout.tsx` |
| Tokens CSS | `app/globals.css` |
| CRUD template | [ui-page-templates.md](./ui-page-templates.md) |

---

## Liên kết

- [tailwind-v4.md](./tailwind-v4.md) — **bắt buộc** khi viết UI
- [RULES.md](./RULES.md)
- [adding-a-feature.md](./adding-a-feature.md)
- [STRUCTE.md](../STRUCTE.md)
