# Documentación de Diseño y Estilos Globales — Sudoku Web

Documentación técnica derivada del archivo de diseño en Figma **Sudoku Web - Interfaz** (página `0:1 · Sudoku Web`). Sirve como fuente de verdad para tokens visuales, componentes, estados del tablero, pantallas, diseño responsivo y uso de la arquitectura de estilos globales en Angular.

## Índice

1. [Tokens de Diseño](design-tokens.md) — Variables de color de Figma, tipografía (`Inter` y `Space Grotesk`), escala de espaciado, radios de borde, grosores y capas (`z-index`).
2. [Componentes y Estados](components-and-states.md) — Especificación de `Celda` (8 estados), `Botón/Primario`, `Botón/Secundario`, `Tecla número`, `Barra superior`, `Panel de partida`, `Herramientas`, `Barra de progreso` y `Modal de victoria`, además de los flujos de interacción de Figma.
3. [Pantallas y Diseño Responsivo](screens-and-responsive.md) — Anatomía de las 4 pantallas (`01 · Inicio`, `02 · Partida`, `03 · Victoria`, `04 · Partida móvil`), medidas de escritorio (`1440×900`) y móvil (`390×844`), y arquitectura de la grilla 9×9 sin doble borde.
4. [Guía de Estilos Globales](global-styles-guide.md) — Cómo se organizan e importan los archivos CSS en `src/styles/`, cómo consumir las variables desde componentes Angular standalone y recomendaciones de accesibilidad.

## Resumen de archivos en el proyecto

- [src/index.html](../src/index.html) — Carga de fuentes `Inter` y `Space Grotesk` desde Google Fonts e idioma `lang="es"`.
- [src/styles.css](../src/styles.css) — Punto de entrada global registrado en `angular.json`.
- [src/styles/_tokens.css](../src/styles/_tokens.css) — Definición de variables CSS (`:root`).
- [src/styles/_reset.css](../src/styles/_reset.css) — Reset moderno, `:focus-visible` y soporte para `prefers-reduced-motion`.
- [src/styles/_typography.css](../src/styles/_typography.css) — Clases tipográficas semánticas.
- [src/styles/_surfaces.css](../src/styles/_surfaces.css) — Barra superior, contenedores de página, botones, tarjetas de dificultad, panel de métricas y modal de victoria.
- [src/styles/_sudoku.css](../src/styles/_sudoku.css) — Grilla del tablero 9×9, los 8 estados de celda, fila de herramientas y teclado numérico responsivo.
