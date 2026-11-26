# Estrategia de marca

> Estado: **borrador para aprobación** (issue #20). Lo marcado como _Propuesta_ se basa en el contenido actual del sitio (`src/content/es.ts`) y en el criterio de lenguaje de #16; lo marcado `TODO` lo decide el dueño del negocio. No se inventan datos.
>
> Este documento es el input de Marca 2/3 (paleta y tipografía) y Marca 3/3 (logo).

## 1. Nombre de marca a mostrar

| Opción | A favor | En contra |
|---|---|---|
| **A. "Fernando Melgar"** (marca personal) | Ya coincide con el dominio `fernandomelgar.dev`, el JSON-LD `Person` y el monograma FM; genera confianza en un mercado local donde se contrata a personas | Escala peor si entra un equipo |
| B. Nombre de estudio (`TODO`) | Escala como agencia | Hay que inventarlo, registrarlo y posicionarlo desde cero; diluye la autoridad personal |
| C. Ambos ("Estudio X · por Fernando Melgar") | Flexible | Dos nombres que recordar; más ruido visual en el logo |

**Decidido: A — "Fernando Melgar".** Retirar "Visibilidad Omnicanal" de `businessName` (es jerga, ver #16) y usar un descriptor llano, p. ej. "Fernando Melgar · Páginas web y Google para negocios".


## 2. Posicionamiento

**Cliente ideal** — **Decidido:** dueños de negocios que hoy dependen de recomendaciones y redes y no aparecen en Google, en cuatro segmentos con la misma marca:

1. Clínicas y consultorios (enlaza con el Sitio B)
2. Despachos e inmobiliarias
3. Comercios y talleres de Arandas y Los Altos de Jalisco
4. Clientes en EE. UU. (vía Upwork, sitio en inglés)

**Promesa en una frase** — **Decidido:**

> **"Te acerco a tus clientes en todas las plataformas digitales."**
> EN: _"I bring your customers closer, on every digital platform."_

Variantes aceptadas para espacios cortos o contextos concretos: "Te acerco a tus clientes donde te buscan" · "Que tus clientes te encuentren en Google, Maps y ChatGPT" (cuando hay que nombrar los canales, p. ej. en el `<h1>`).

**Prueba que respalda la promesa** (solo hechos ya publicados en el sitio): 4+ años de experiencia en EE. UU.; SEO técnico y datos estructurados; rendimiento medible (Lighthouse). `TODO`: casos con resultados reales cuando existan.

## 3. Personalidad (3 adjetivos)

**Decidido: Claro · Confiable · Cercano**

| Adjetivo | Significa | Filtro visual / de copy | No es |
|---|---|---|---|
| Claro | Se entiende a la primera, sin jerga | Jerarquía simple, mucho espacio, un mensaje por bloque | Minimalismo frío o vacío |
| Confiable | Técnico y medible, cumple lo que promete | Tipografía sobria, datos reales, nada de efectos llamativos | Corporativo rígido |
| Cercano | Persona local con nombre y cara | Foto real, tuteo, ejemplos de negocios de la zona | Informal o "de amigos" |

Pregunta para cada decisión visual: _¿esto lo hace más claro, más confiable o más cercano?_ Si no suma a ninguno, sobra.


## 4. Voz y tono

- **Tratamiento:** **decidido: _tú_ siempre** (también en el Sitio B).
- **Regla general (de #16):** hablar del problema del cliente con sus palabras; los términos técnicos solo como apoyo en el cuerpo, nunca en títulos.

| Usar | Evitar en títulos y CTAs |
|---|---|
| aparecer en Google / Google Maps | visibilidad omnicanal |
| página web rápida | ingeniería frontend, arquitectura web |
| que ChatGPT recomiende tu negocio | GEO, motores generativos |
| videos cortos para redes | video vertical |
| más clientes, que te encuentren | dominar, primera respuesta, alto ticket |
| diagnóstico gratis | auditoría, consultoría |

- **Tono:** directo y tranquilo; frases cortas; cifras solo si son reales.

**Incoherencias detectadas en el contenido actual** (para corregir después de aprobar este doc):
- `meta.tagline` (es/en) aún dice "Agencia boutique… alto ticket… GEO y video vertical": choca con #16 y con la opción A de nombre (no es agencia).
- `hero.badge` "Arquitectura web y SEO validados en plataformas de alto tráfico" usa jerga.

## 5. Moodboard

Carpeta: `docs/moodboard/` (capturas `01-*.png`, `02-*.png`…). Figma/Penpot opcional; si se usa, enlazar aquí.

| # | Referente | Qué tomar | Qué no |
|---|---|---|---|
| 1 | `TODO` (sugerencia: sitio de un consultor independiente que admires) | `TODO` | `TODO` |
| 2 | `TODO` (sugerencia: una landing de producto SaaS sobria, p. ej. estilo Stripe/Linear) | Claridad, jerarquía tipográfica | `TODO` |
| 3 | `TODO` (sugerencia: un negocio local bien presentado, para el lado "cercano") | Fotografía real, calidez | `TODO` |

Cada referente debe justificarse con al menos uno de los 3 adjetivos.

## 6. Pendientes para cerrar #20

- [x] Nombre (§1)
- [x] Cliente ideal (§2)
- [x] Promesa en una frase (§2)
- [x] Adjetivos (§3)
- [x] Tú/usted (§4)
- [ ] 2–3 referentes con capturas (§5)
