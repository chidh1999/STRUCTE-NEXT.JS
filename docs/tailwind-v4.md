# Tailwind CSS v4 — Quy tắc STRUCTE Frontend

> **Bắt buộc đọc** trước khi viết/sửa giao diện.  
> Stack: **Tailwind v4.3** + `@tailwindcss/postcss` + Next.js App Router.  
> Config: **`app/globals.css`** only (không có `tailwind.config.js`).

---

## Tóm tắt nhanh (MUST)

| # | Làm | Không làm |
|---|-----|-----------|
| 1 | `source(none)` + `@source` chỉ thư mục code | Để Tailwind auto-scan cả `.md` |
| 2 | `@theme inline` + token `:root` / `html.dark` | `@theme` tĩnh rồi override sau |
| 3 | Class semantic: `bg-brand`, `text-foreground` | Arbitrary var trong className |
| 4 | Layout admin: CSS Grid `lg:grid-cols-[17rem_1fr]` | Fixed sidebar + padding bằng CSS var |
| 5 | UI class `@layer components` (`ui-btn-primary`) | `@apply` class custom khác |
| 6 | Theme script trong `<body>` | Script con trực tiếp của `<html>` |
| 7 | `localStorage` key `structe-theme` | localStorage cho JWT |

---

## 0. Source scanning — QUAN TRỌNG

Tailwind v4 **auto-scan mọi file** (kể cả `docs/*.md`, comment trong CSS).  
Nếu markdown có chuỗi giống class Tailwind → generate CSS **invalid** → build fail.

**Ví dụ lỗi thực tế:**

```text
.pl-\[var\(\.\.\.\)\] { padding-left: var(...); }  ← var(...) invalid CSS
```

**Fix bắt buộc** — đầu `app/globals.css`:

```css
@import "tailwindcss" source(none);

@source "../app/**/*.{js,ts,jsx,tsx}";
@source "../components/**/*.{js,ts,jsx,tsx}";
@source "../features/**/*.{js,ts,jsx,tsx}";
@source "../providers/**/*.{js,ts,jsx,tsx}";
@source "../lib/**/*.{js,ts,jsx,tsx}";
```

### Khi viết docs / comment

- Mô tả bằng lời: “arbitrary var trong className”
- **KHÔNG** ghi literal class ví dụ dạng bracket-var trong `.md`
- **KHÔNG** ghi pattern có dấu `[` `]` giống Tailwind trong comment CSS

---

## 1. Pattern token màu (light / dark)

```css
@import "tailwindcss" source(none);
@source "../app/**/*.{js,ts,jsx,tsx}";
/* ... các @source khác ... */

:root,
html.light {
  --background: #f8fbff;
  --foreground: #64748b;
  --brand: #14b8a6;
}

html.dark {
  --background: #0f172a;
  --foreground: #94a3b8;
  --brand: #2dd4bf;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-brand: var(--brand);
}
```

| Cách | Theme toggle |
|------|--------------|
| `@theme { --color-brand: #14b8a6 }` | ❌ Màu bake cứng |
| `@theme inline { --color-brand: var(--brand) }` | ✅ Đổi realtime |

---

## 2. Class trong JSX

### ✅ Đúng

```tsx
<div className="rounded-2xl border border-border-soft bg-surface text-foreground">
<button className="ui-btn-primary">
<p className="text-heading font-bold text-muted">
```

### ❌ Sai

- Arbitrary var trong className
- Sidebar fixed + main padding bằng CSS var
- Hex hardcode trong TSX

---

## 3. `@layer components`

Mỗi class `@apply` **trực tiếp** utilities — không chain `@apply ui-btn`:

```css
.ui-btn-primary {
  @apply inline-flex h-10 ... bg-brand text-white;
}
```

---

## 4. Layout admin

```tsx
<div className="grid min-h-screen lg:grid-cols-[17rem_1fr]">
  <aside className="hidden lg:flex flex-col">...</aside>
  <div>...</div>
</div>
```

---

## 5. Light / Dark mode

| File | Vai trò |
|------|---------|
| `lib/theme.ts` | Init script + storage key |
| `providers/theme-provider.tsx` | Context |
| `components/ui/theme-toggle.tsx` | Switch ☀️/🌙 |
| `app/layout.tsx` | Script đầu `<body>` |

---

## 6. Lỗi thường gặp

| Triệu chứng | Fix |
|-------------|-----|
| Parse error `var(...)` trong generated CSS | `source(none)` + không ghi class ví dụ trong `.md` |
| UI trắng đen | `@theme inline` + `bg-brand` |
| Layout chồng chéo | CSS Grid |
| Dark toggle không đổi màu | `@theme inline` |
| Hydration script error | Script trong `<body>` |
| `unknown utility ui-btn` | Không `@apply` class custom |

---

## 7. Checklist merge UI

- [ ] `globals.css` có `source(none)` + `@source` code dirs
- [ ] Không arbitrary var trong TSX
- [ ] Token mới: `:root`, `html.dark`, `@theme inline`
- [ ] Grid layout, không fixed sidebar
- [ ] Theme toggle + refresh OK
- [ ] Docs không chứa literal class giống Tailwind arbitrary value

---

## Liên kết

- [ui-design-system.md](./ui-design-system.md)
- [RULES.md](./RULES.md)
- [adding-a-feature.md](./adding-a-feature.md)
