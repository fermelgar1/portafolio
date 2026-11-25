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
