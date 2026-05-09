# ANTIGRAVITY

Landing page personal premium — React + Vite + TypeScript + Three.js + Framer Motion

## Stack
- React 18
- Vite 5
- TypeScript 5
- Framer Motion 11
- Three.js + @react-three/fiber + @react-three/drei
- Lucide React
- CSS Modules

## Inicio rápido

\`\`\`bash
npm install
npm run dev
\`\`\`

## Estructura

\`\`\`
src/
├── assets/              # Imágenes, fuentes locales
├── components/
│   ├── Navbar/         # Navbar fija con scroll blur
│   ├── Hero/           # Sección hero con canvas Three.js
│   ├── About/          # Sobre mí + stats
│   ├── Services/       # Cards de servicios
│   ├── Portfolio/      # Lista de proyectos
│   ├── Testimonials/   # Cards de testimonios
│   ├── CTA/            # Call to action final
│   ├── Footer/         # Footer con socials
│   └── UI/             # Componentes reutilizables
├── hooks/              # Custom React hooks
├── styles/             # CSS global + variables
├── data/               # Datos estáticos
├── animations/         # Variants de Framer Motion
├── App.tsx
└── main.tsx
\`\`\`
