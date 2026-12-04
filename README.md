# Sitio web de Marlon Uzcátegui

Sitio personal de una página, bilingüe y estático, construido con React, TypeScript y Vite.

## Requisitos

- Node.js 24
- npm 11

El proyecto no usa otra versión principal. Para cambiarla hay que actualizar `.nvmrc`, `engines` en `package.json` y comprobar `.npmrc`.

Dentro del proyecto:

```bash
nvm use
```

## Configuración

```bash
npm install
npm run dev
```

La aplicación queda en `http://localhost:5173`.

## Scripts

- `npm run dev`: servidor local.
- `npm run build`: comprueba tipos y genera `dist/`.
- `npm run preview`: sirve la compilación.
- `npm run lint`: ejecuta ESLint.
- `npm run lint:fix`: aplica correcciones de ESLint.
- `npm run prettier`: comprueba el formato.
- `npm run prettier:fix`: aplica Prettier.
- `npm run knip`: busca archivos y dependencias sin uso.
- `npm audit --omit=dev`: revisa vulnerabilidades de las dependencias de producción.

## Estructura

- `src/app`: composición de la página.
- `src/components`: piezas reutilizables.
- `src/sections`: secciones de la landing.
- `src/services/i18n`: carga de los textos y cambio de idioma.
- `src/context`: tema claro y oscuro.
- `public/translations`: textos en español e inglés.
- `public/cv`: CV publicados en PDF.
- `public/og-banner.png`: imagen para redes (1200×630).
- `public/images`: retrato opcional de «Sobre mí» (`marlon.jpg` y `marlon.webp`, 4:5, unos 800×1000 px).

## Idioma y tema

- Primera visita: tema oscuro e inglés. No se sigue la preferencia del sistema operativo ni del navegador.
- Cuando el visitante cambia el idioma o el tema, la elección se guarda en `localStorage` (`portfolio-language` y `portfolio-theme`) y se respeta en las visitas siguientes. La primera visita no guarda nada.
- `index.html` aplica ambos valores antes de pintar para evitar parpadeos, y `DocumentMeta` actualiza el título y las etiquetas de redes al cambiar de idioma.

## Retrato

«Sobre mí» muestra `public/images/marlon.webp` (con `marlon.jpg` de respaldo) dentro del panel `marlon.jpg`. Si el archivo no existe, se ve una silueta neutra, sin errores. Para actualizarlo basta reemplazar esos dos archivos por un retrato 4:5, de cabeza y hombros, de unos 800×1000 px.

## Convenciones

- Los textos visibles viven en `public/translations` y deben existir en español e inglés.
- TypeScript es estricto: no se usa `any`.
- La validación del proyecto es lint, tipos, Knip y build. No hay tests automáticos.
- GitHub Actions publica el sitio estático en GitHub Pages cuando el repositorio usa la rama `main`.
