# NeuralBoard Design System

## Creative Vision
"Linear meets Bloomberg — surgical precision with data density"

## Colors (CSS Variables)
- `--bg-primary`: zinc-950 (#09090b)
- `--bg-surface`: zinc-900 (#18181b)
- `--bg-elevated`: zinc-800 (#27272a)
- `--border`: zinc-700/20
- `--accent-primary`: indigo-500 (#6366F1)
- `--accent-secondary`: emerald-400 (#34D399)
- `--warning`: amber-400 (#FBBF24)
- `--error`: rose-400 (#FB7185)
- `--text-primary`: #FAFAFA
- `--text-muted`: #71717A

## Glass Morphism
`backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl`

## Typography
- Font: Geist Sans (next/font)
- Hierarchy through size + weight, not color

## Motion
- Stagger: 150ms per section
- Spring: { type: "spring", stiffness: 300, damping: 30 }
- Enter: y: 20 → 0, opacity: 0 → 1

## Layout
- Sidebar: fixed, 260px, zinc-950
- Main: ml-[260px], scrollable
- Cards: rounded-xl, generous padding (p-6)
- Grid gap: gap-6
