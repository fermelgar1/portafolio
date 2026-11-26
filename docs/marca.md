# Estrategia de marca

> Estado: **aprobado** (issue #20). Decisiones del dueño del negocio; no se inventan datos.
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

> **"Te acerco a tus clientes donde te buscan."**
> EN: _"I bring you closer to your customers, wherever they look for you."_

Variante cuando hay que nombrar los canales (p. ej. en el `<h1>`): "Que tus clientes te encuentren en Google, Maps y ChatGPT".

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

Terna elegida (una por cada combinación de adjetivos y cubre los 4 segmentos, local + EE. UU.):

| # | Referente | Qué tomar | Qué no | Adjetivos |
|---|---|---|---|---|
| 1 | [Brian Lovin](https://brianlovin.com) — marca personal | Estructura limpia, jerarquía clara, mucho espacio, presenta su trabajo sin alardes | Monocromo frío (compensar con foto real y acento cálido) | Claro · Confiable |
| 2 | [Basecamp](https://basecamp.com) — producto sin jerga | Tono directo al dueño de negocio, fondos claros cálidos (blanco hueso), tipografía editorial muy legible, alto contraste | Bloques de texto largos (aquí: mensajes breves y escaneables) | Claro · Cercano |
| 3 | [Tend](https://hellotend.com) — clínica dental local | Fotografía real con luz natural, cremas en lugar de blanco clínico, mensajes centrados en la tranquilidad del cliente (sirve también para el Sitio B) | Escala de franquicia (aquí: trato 1 a 1) | Cercano · Confiable |

**Referentes secundarios** (consultar para detalles puntuales):
- [Linear](https://linear.app): jerarquía tipográfica y un beneficio por sección. No tomar su modo oscuro ultra-tech.
- [Stripe](https://stripe.com): cómo respaldar una promesa con datos, tarjetas limpias y contraste controlado.
- [Cal.com](https://cal.com): diseño de CTAs y "cómo funciona" en 3 pasos.
- [Maggie Appleton](https://maggieappleton.com) / [Justin Jackson](https://justinjackson.ca): voz en primera persona y párrafos cortos. No tomar ilustración decorativa excesiva.
- [Aesop](https://aesop.com): neutros cálidos y espacio alrededor de la foto.

Capturas opcionales en `docs/moodboard/` (`01-brianlovin.png`, …).

**Implicaciones para Marca 2/3 (paleta y tipografía):**
- Los tres referentes usan **fondo claro cálido**; el tema actual es oscuro (`surface: #0b1020`). Evaluar pasar a fondo claro (blanco hueso) con texto casi negro, manteniendo contraste AA.
- Un solo acento de color, cálido o azul sobrio, usado solo en CTAs; nada de degradados ni efectos.
- Tipografía legible y con algo de calidez (editorial o grotesca humanista), cargada localmente para no perder Lighthouse.
- Foto real del dueño (pendiente `person.image` en `site.config.ts`) como pieza central de "Cercano".

## 6. Pendientes para cerrar #20

- [x] Nombre (§1)
- [x] Cliente ideal (§2)
- [x] Promesa en una frase (§2)
- [x] Adjetivos (§3)
- [x] Tú/usted (§4)
- [x] 2–3 referentes (§5)
