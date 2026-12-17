# Guía de Estilos Globales (Angular)

Esta guía explica cómo están organizados los archivos de estilos globales en el proyecto Angular y cómo deben consumirse desde los componentes standalone.

## 1. Arquitectura y orden de importación

El archivo [angular.json](../angular.json) registra un único punto de entrada global (`"styles": ["src/styles.css"]`). Desde [src/styles.css](../src/styles.css) se importan cinco módulos en orden estricto de cascada:

1. [`src/styles/_tokens.css`](../src/styles/_tokens.css) — Variables CSS (`:root`) para colores, tipografías, tamaños, espaciados, radios, bordes, dimensiones, `z-index` y transiciones.
2. [`src/styles/_reset.css`](../src/styles/_reset.css) — Normalización de caja (`border-box`), márgenes base, estilos de `body`, anillo `:focus-visible` accesible y soporte `@media (prefers-reduced-motion: reduce)`.
3. [`src/styles/_typography.css`](../src/styles/_typography.css) — Clases semánticas de texto (`.text-hero`, `.text-lead`, `.text-eyebrow`, `.text-stat-label`, `.text-stat-value`, etc.).
4. [`src/styles/_surfaces.css`](../src/styles/_surfaces.css) — Contenedores de página, barra superior, botones, tarjetas de dificultad, panel de estadísticas, barra de progreso y modal de victoria.
5. [`src/styles/_sudoku.css`](../src/styles/_sudoku.css) — Grilla del tablero 9×9, los 8 estados de celda (`.sudoku-cell--*`), fila de herramientas y teclado numérico.

## 2. Cómo usar las variables CSS en componentes Angular

Dado que los componentes de Angular usan encapsulación de estilos por defecto (`ViewEncapsulation.Emulated`), **todas las variables definidas en `:root` dentro de `_tokens.css` están disponibles automáticamente** en cualquier archivo `.css` de componente:

```css
/* Ejemplo dentro de un componente standalone */
:host {
  display: block;
}

.mi-tarjeta {
  background-color: var(--color-superficie);
  border: var(--border-thin);
  border-radius: var(--radius-xl);
  padding: var(--space-5);
}
```

### Reglas recomendadas

- **No hardcodear colores ni radios**: utilizar siempre las variables `var(--color-*)` y `var(--radius-*)` para mantener consistencia con Figma.
- **Respetar la separación de fuentes**:
  - `var(--font-sans)` (`Inter`) para textos de interfaz, botones, títulos y notas de celda.
  - `var(--font-display)` (`Space Grotesk`) para números del tablero, teclas numéricas, emblema `"9"` y métricas del panel (`font-variant-numeric: tabular-nums` en contadores como el reloj).
- **No instalar Tailwind CSS**: el proyecto utiliza CSS nativo modularizado sobre las capacidades de bundling de `@angular/build:application`.
- **Reutilizar clases globales estructurales**: para botones (`.btn .btn-primary`, `.btn .btn-secondary`), celdas (`.sudoku-cell .sudoku-cell--*`) y modales (`.modal-backdrop`, `.modal-card`), aplicar las clases globales directamente en las plantillas HTML y reservar el CSS de cada componente solo para ajustes locales específicos.

## 3. Carga de tipografías

[src/index.html](../src/index.html) incluye el enlace a Google Fonts para:
- `Inter` (pesos `400`, `500`, `600`, `700`)
- `Space Grotesk` (pesos `500`, `700`)

En entornos sin conexión a internet, los fallbacks definidos en `--font-sans` y `--font-display` (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`) mantienen la legibilidad sin romper el layout.

## 4. Accesibilidad integrada en la base global

- **Indicador de foco por teclado**: `:focus-visible` aplica `outline: 2px solid var(--color-primario)` con `outline-offset: 2px` en controles interactivos, teclas y celdas enfocables.
- **Movimiento reducido**: `prefers-reduced-motion: reduce` desactiva duraciones de transición y animación cuando el sistema operativo del usuario lo solicita.
- **Estados deshabilitados**: todos los `<button disabled>` heredan `cursor: not-allowed` y `opacity: 0.55`.
