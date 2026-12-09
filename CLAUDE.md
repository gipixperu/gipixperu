# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Comandos

```bash
npm run dev        # servidor de desarrollo en http://localhost:3000
npm run build      # build de producción
npm run lint       # ESLint
npx tsc --noEmit   # chequeo de tipos
```

No hay pruebas automatizadas: los cambios se verifican con lint, tipos, build y revisando la página en el navegador.

## Qué es

Landing de una sola página para GiPiX (empresa peruana de webs, tiendas, sistemas e IA). Next.js 16 con App Router, React 19 y Tailwind 4. Todo el texto visible y los comentarios del código están en español.

`README.md` es la plantilla de `create-next-app` y no describe el proyecto. El despliegue previsto es Netlify (no Vercel).

## Arquitectura

`src/app/page.tsx` solo compone las secciones en orden. Son Server Components salvo los que necesitan estado o APIs del navegador (`"use client"`). Las piezas compartidas (`Container`, `ButtonLink`, `SectionTitle`, `Icon`, `revealDelay`, etc.) están en `src/components/ui.tsx`.

### Contenido

`src/content/site.ts` es la única fuente que importan los componentes; el texto se edita en `src/content/`, no en el JSX. Se alimenta en parte de `gipix.json`, pero solo de algunos campos:

- Salen del JSON: `empresa`, `hero`, `servicios.titulo`, `servicios.items`, `metodologia.titulo` / `pasos` y `cta_final.titulo`.
- Viven directo en `site.ts`: clientes, equipo, casos de uso, FAQ, problema, formulario, números de WhatsApp.
- El resto del JSON (`clientes`, `diferenciales`, varios `subtitulo`) no se usa: editarlo no cambia la página.

Cosas ligadas por clave, que hay que cambiar juntas:

- Un servicio nuevo en `gipix.json` necesita su entrada en `serviceIcons` (y en `serviceLinks` si lleva enlace) por `id`. El campo `grupo` crea las pestañas, en orden de aparición.
- Un ícono nuevo debe registrarse en el mapa de `Icon` (`ui.tsx`); si no, sale el ícono genérico.
- Los enlaces "Ver ejemplo" apuntan a `#caso-<slug>` de `cases.items`.
- Hay dos WhatsApp distintos: `whatsappUrl` (comercial) y `whatsappIaUrl` (chatbot de prueba).

### Formulario de contacto

Netlify Forms no detecta formularios generados por React, así que `ContactForm.tsx` envía por `fetch` a `public/__forms.html`. Si se agrega o renombra un campo, hay que cambiarlo en los dos archivos con el mismo `name`. El envío solo funciona desplegado en Netlify.

### Animaciones

Se hacen con CSS en `src/app/globals.css`, sin librerías.

- `.reveal` oculta el elemento hasta que `RevealObserver` le añade `.is-in`; el escalonado va con `revealDelay(ms)`. El script inline de `layout.tsx` pone `data-js` en `<html>` para que sin JS todo siga visible.
- Toda clase animada nueva debe contemplarse en el bloque `prefers-reduced-motion` del final del CSS. Ese bloque deja las duraciones en ~0 ms, así que la lógica basada en `animationend` (la rotación de `HeroShowcase`) tiene que comprobar la preferencia por su cuenta.

## Next.js y Tailwind

- `cacheComponents` y `partialPrefetching` están activos en `next.config.ts`. No se puede leer la fecha actual ni otros valores cambiantes durante el prerender (ver `CurrentYear.tsx`).
- Tailwind 4 se carga como loader de Turbopack (`@tailwindcss/turbopack`), sin PostCSS ni `tailwind.config`. Los colores y la fuente se definen como variables y `@theme inline` en `globals.css`.

## Otros

- `recursos/` es material de trabajo con datos personales: está en `.gitignore` y no debe subirse ni copiarse a `public/` sin tapar esos datos.
- `hero.md` registra las opciones de rediseño del Hero que ya se probaron y revirtieron.
