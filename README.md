# Portafolio · Visibilidad Omnicanal (Sitio A)

Sitio estático bilingüe (ES/EN) con Next.js (App Router, `output: "export"`) y Tailwind CSS v4, optimizado para SEO técnico, Core Web Vitals y GEO. Base reutilizable para el piloto dental (Sitio B).

```bash
npm install
npm run dev      # http://localhost:3000/es/
npm run build    # genera /out (HTML estático)
```

## Dónde se cambia cada cosa
| Qué | Archivo |
|---|---|
| Negocio, contacto, ubicación, redes, dominio, rutas | `src/config/site.config.ts` |
| Colores / radios (variables CSS → Tailwind) | `src/config/theme.config.ts` |
| JSON-LD (Person, ProfessionalService, WebSite, FAQPage) | `src/config/schema.config.ts` |
| Textos por idioma | `src/content/{es,en}.ts` |

Generado en build: `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap.xml` (con hreflang).

Dominio: `NEXT_PUBLIC_SITE_URL=https://tu-dominio.com npm run build`. Busca `TODO` para los placeholders pendientes.

## Deploy (Cloudflare Pages)

1. Cloudflare → Workers & Pages → Create → Pages → *Connect to Git* → `fermelgar1/portafolio`.
2. Framework preset: **None**. Build command: `npm run build`. Output directory: `out`.
3. Variables de entorno (Production y Preview): `NEXT_PUBLIC_SITE_URL=https://<proyecto>.pages.dev` (luego el dominio real). Node se fija con `.node-version` (22).
4. Cada push a `main` despliega a producción; cada rama/PR genera un preview.

`public/_redirects` hace el 301 de `/` → `/es/` y `public/_headers` añade cabeceras de seguridad y caché inmutable para `/_next/static/*`.

Dominio propio (cuando exista): Custom domains → añadir `www.dominio.com`, actualizar `NEXT_PUBLIC_SITE_URL` y redeployar. TODO: redirigir `*.pages.dev` y el apex al dominio canónico (Bulk Redirects).
