# Pulso Abierto — Consulta de Criptomonedas

Aplicación web construida con **React**, **TypeScript**, **Vite**, **React Router**, **Zod** y **Zustand** para consultar cotizaciones de criptomonedas en tiempo real (Bitcoin, Ethereum y Solana) desde la API pública de CoinGecko.

## Características principales

* **Arquitectura modular:** Separación entre páginas (`src/pages`), componentes reutilizables (`src/components`), estado global (`src/store`), servicios de datos (`src/services`), utilidades (`src/utils`), esquemas de validación (`src/schemas`) y tipos (`src/types`).
* **Estado global y persistencia selectiva:** Administración de favoritos con **Zustand** (`favoritesStore`), sincronización entre listado y vista de detalle, y persistencia en `localStorage` (`pulso-abierto-favorites`).
* **Consulta multimoneda y filtros:** Selección de moneda (`USD`, `EUR`, `ARS`), búsqueda por nombre o símbolo validada con **Zod** (`safeParse`) y casilla para **Mostrar solo favoritos**.
* **Estados de interfaz y accesibilidad:** Manejo declarativo de estados (`idle`, `loading`, `success`, `empty`, `error`), acción de reintento, navegación por teclado y foco visible.
* **Navegación con React Router:** Vista principal (`/`), ruta dinámica de detalle (`/criptomonedas/:id`) con acceso directo/recarga y vista `404` para rutas inexistentes.
* **Pruebas automatizadas:** Suite con **Vitest**, **Testing Library** y **user-event** en `src/tests/`.

## Instalación, ejecución y pruebas

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Ejecuta la aplicación en modo desarrollo:
   ```bash
   npm run dev
   ```

3. Ejecuta las pruebas automatizadas:
   ```bash
   npm run test
   ```

4. Genera el build productivo:
   ```bash
   npm run build
   ```

5. Previsualiza el build productivo localmente:
   ```bash
   npm run preview
   ```

6. Ejecuta el linter (si aplica):
   ```bash
   npm run lint
   ```

## Despliegue en Vercel

* **URL pública de Vercel:** `[Completar con la URL desplegada en Vercel]`
* **Variables de entorno:** No se requieren variables de entorno obligatorias para consultar la API pública de CoinGecko (opcionalmente puede utilizarse `?demo=error` o `?demo=empty` en la URL para pruebas locales de estados).

## Mejora de mantenibilidad (Actividad 4)

* **Problema identificado:** El formateo de precios (`symbol` + `toLocaleString` con 2 decimales + código de moneda en mayúsculas) estaba duplicado entre `CryptoCard.tsx` y `CryptoDetailPage.tsx`.
* **Cambio realizado:** Se centralizó el formateo en la utilidad `src/utils/formatPrice.ts` (`formatCryptoPrice`) y se reutilizó en `CryptoCard.tsx` y `CryptoDetailPage.tsx`.
* **Comprobación sin regresiones:** Verificar compilación TypeScript/Vite (`npm run build`), suite de pruebas (`npm run test`) y recorridos en el listado y vista de detalle.

## Verificación final

* **Pruebas ejecutadas:** (`npm run test`).
* **Build generado correctamente:** (`npm run build`).
* **Preview comprobado:** (`npm run preview`).
* **Despliegue realizado:** Pendiente de publicar en Vercel.
* **Fecha de verificación:** 2026-12-12
