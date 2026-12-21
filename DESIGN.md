# Zied Belghith — Portfolio Design System (v2)

**Identity:** Senior Product Designer & Design Engineer (AI) · Montréal, QC  
**Signature:** *"Design that ships."*  
**Visual DNA:** **70% Clay.global** (surgical white canvas, expansive editorial layout, restrained neo-grotesque typography, uncluttered full-bleed product showcases) × **30% Memorisely** (modern AI design-engineering energy, crisp cobalt accent, live interactive design-to-code & token workflow modules).  
**Scope:** Web · Mobile · SaaS · API & Design Systems · Branding  
**Modes:** Pure White Light Mode (default) + Deep Obsidian Dark Mode  
**Languages:** Bilingual EN / FR (live header toggle)

---

## 1. Color System (Monochrome Architecture + Single Cobalt Accent)

### Light Mode (Default)
| Token | RGB | Hex | Usage |
|---|---|---|---|
| `--bg` | `255 255 255` | `#FFFFFF` | Primary canvas |
| `--surface` | `245 245 247` | `#F5F5F7` | Card media frames, soft panels |
| `--surface-elevated` | `250 250 252` | `#FAFAFC` | Elevated interactive panels |
| `--fg` | `11 11 13` | `#0B0B0D` | Primary ink (19.6:1 on white) |
| `--muted` | `82 82 91` | `#52525B` | Secondary copy (7.5:1 on white) |
| `--subtle` | `113 113 122` | `#71717A` | Tertiary metadata (4.8:1 on white) |
| `--border` | `228 228 231` | `#E4E4E7` | Structural hairlines |
| `--border-strong` | `212 212 216` | `#D4D4D8` | Hover & active rules |
| `--accent` | `37 99 235` | `#2563EB` | Electric Cobalt — active states, key links, technical highlights (5.17:1 on white) |
| `--accent-hover` | `29 78 216` | `#1D4ED8` | Hover Cobalt |
| `--accent-fg` | `255 255 255` | `#FFFFFF` | Text on Cobalt |
| `--accent-soft` | `239 246 255` | `#EFF6FF` | Subtle Cobalt tint |

### Dark Mode (`.dark`)
| Token | RGB | Hex | Usage |
|---|---|---|---|
| `--bg` | `9 9 11` | `#09090B` | Primary obsidian canvas |
| `--surface` | `18 18 22` | `#121216` | Media frames & cards |
| `--surface-elevated` | `24 24 29` | `#18181D` | Elevated interactive blocks |
| `--fg` | `250 250 251` | `#FAFAFB` | Primary ink (19.2:1 on obsidian) |
| `--muted` | `161 161 170` | `#A1A1AA` | Secondary copy (7.7:1 on obsidian) |
| `--subtle` | `113 113 122` | `#71717A` | Metadata |
| `--border` | `34 34 39` | `#222227` | Hairlines |
| `--border-strong` | `52 52 60` | `#34343C` | Hover rules |
| `--accent` | `96 165 250` | `#60A5FA` | Luminous Cobalt on dark (8.4:1 on obsidian) |
| `--accent-hover` | `147 197 253` | `#93C5FD` | Hover Cobalt on dark |
| `--accent-fg` | `9 9 11` | `#09090B` | Text on bright dark-mode accent |
| `--accent-soft` | `23 37 84` | `#172554` | Deep Cobalt tint |

---

## 2. Typography (100% Google Fonts via `next/font/google`)

- **Display (`--font-display`)**: `Plus Jakarta Sans` (weights 400, 500, 600, 700) — restrained **Medium/SemiBold (500–600)** for large architectural headlines with `-0.035em` tracking and `1.02` line-height (Clay.global discipline).
- **Body (`--font-sans`)**: `Instrument Sans` (weights 400, 500, 600) — ultra-crisp contemporary neo-grotesque for UI and editorial copy (`1.6`–`1.65` line-height, `max-w-[65ch]`).
- **Technical / Tokens (`--font-mono`)**: `JetBrains Mono` (weights 400, 500) — exclusively for index numbers (`01`), design tokens, Claude Code skill snippets, years, and system metadata.
- **Icons**: `@phosphor-icons/react` (`weight="light"` / `"regular"`) — refined hairline geometry.

---

## 3. Structural & Craft Rules

1. **No Sidebar**: Full-width canvas with a floating/sticky glass top navigation (`max-w-[1380px]`).
2. **Uncluttered Product Frames**: Project thumbnails NEVER have text pills stamped over mockups. All titles, discipline labels, and impact lines sit cleanly below each frame.
3. **Asymmetric Editorial Work Grid**: Alternating wide hero showcase and balanced 2-column staggered pairings with generous whitespace (`py-24` to `py-32`).
4. **Interactive Proof of Craft**: A live **Prototype-First & AI Design Engineering** workbench directly on the homepage showing real CV workflows (PostHog/Clarity → Claude Code Skills & Tokens → Real GitHub Codebase → -60% dev time).
5. **100% Real CV Facts**: Zero invented team sizes or unverified metrics. Every number traces directly to Zied Belghith's EN/FR CVs and live Adobe Portfolio.
