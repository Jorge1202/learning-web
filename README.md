# learning-ia-web

Frontend Next.js de la **Plataforma Adaptativa de Aprendizaje Técnico**.
Consume el API REST de `learning-ia-api`. Nunca llama directamente a un proveedor de IA.

> Base: Documento Maestro v6.0 (Mayo 2026), sección 3 (Interfaz de Usuario).

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 15 (App Router) + TypeScript |
| Estilos | Tailwind CSS |
| Autenticación | NextAuth o Clerk (decisión Sprint 1) |
| Grafo visual | React Flow |
| Editor de código | Monaco Editor |
| Syntax highlight | Shiki |
| Estado global | Zustand |
| Charts | Recharts |
| Deploy | Vercel |

---

## Estructura

```
src/
  app/              App Router (rutas)
  components/       UI reutilizable
  lib/
    api/            Cliente HTTP del API REST
  types/            Contratos TypeScript (SSOT)
    graph.ts
    user.ts
    ai.ts
    progress.ts
```

> Los archivos de `types/` son la **ley del proyecto**. La CLI debe leerlos antes de generar o modificar cualquier código (Sprint 0, decisión crítica).

---

## Comandos

```bash
npm install                 # primera vez
cp .env.example .env.local  # configurar variables
npm run dev                 # desarrollo http://localhost:3000
npm run build               # build de producción
npm start                   # servir build
npm run typecheck           # validar tipos sin emitir
```

---

## Pantallas (jerarquía de navegación)

```
Dashboard → Facultad → Especialidad → Lista de Cursos → Detalle del Curso → Lección → Workspace
```

| # | Pantalla | Sprint |
|---|----------|--------|
| 1 | Dashboard (Cards de Facultades) | Sprint 2 |
| 2 | Vista de Facultad | Sprint 2 |
| 3 | Lista de Cursos por Especialidad | Sprint 2 |
| 4 | Detalle del Curso (Módulos) | Sprint 2 |
| 5 | Lección (Mentor Invisible) | Sprint 2 |
| 6 | Workspace (Monaco + Radar + XP) | Sprint 3 |
