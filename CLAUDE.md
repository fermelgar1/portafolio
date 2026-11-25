@AGENTS.md

# Portafolio · Sitio A (base reutilizable para clientes)

Next.js 16 App Router con `output: "export"` (SSG puro, sin servidor) + Tailwind v4. Bilingüe ES/EN. Objetivo: Lighthouse 98–100 y SEO/GEO. Repo: `fermelgar1/portafolio` (cuenta personal; nunca `fernandomelgar1`).

## Comandos
- `npm run dev` → http://localhost:3000/es/
- `npm run build` → `out/` (verifica que todo sea estático)
- `npm run lint`

## Arquitectura (contenido desacoplado del código)
- `src/config/site.config.ts` — negocio, contacto, ubicación, redes, `routes` (alimenta sitemap/llms), helpers `localizedUrl`, `whatsappHref`
- `src/config/theme.config.ts` — colores → variables `--theme-*` inyectadas en `<head>` → utilidades Tailwind (`bg-surface`, `text-ink`, `bg-brand`…) definidas en `src/app/globals.css`
- `src/config/schema.config.ts` — grafo JSON-LD (`businessType` cambia a Dentist/MedicalClinic para Sitio B)
- `src/content/{es,en}.ts` — textos; forma definida en `src/content/types.ts`
- `src/lib/llms.ts` — genera `/llms.txt` y `/llms-full.txt` (route handlers `force-static`)
- `src/app/[lang]/` — root layout + página por idioma; `src/app/(root)/` — `/` redirige a `/es/`
- `src/components/` — secciones semánticas; Server Components por defecto. Único client component: `ContactForm`.

## Reglas
- Nada de features que requieran servidor (Server Actions, cookies, headers, rewrites, `next/image` con loader por defecto).
- Un solo `<h1>` por página; secciones con `Section` (h2 + aria-labelledby).
- Textos nunca hardcodeados en componentes: van en `src/content`.
- No inventar métricas ni datos del negocio; dejar `TODO`.
- Mínimo JS en cliente (p. ej. acordeón con `<details>`).

## Flujo de trabajo
- Trabajo por issues de GitHub, uno por sesión, gastando los mínimos tokens: `gh issue view N`, leer solo los archivos necesarios.
- Rama `issue-N-slug`; commit con `Closes #N`; correr `npm run lint && npm run build` antes de commit.
- Placeholders pendientes: `grep -rn TODO src`.
