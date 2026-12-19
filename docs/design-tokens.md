# Tokens de Diseño

Todos los valores documentados a continuación provienen de las variables y estilos definidos en Figma y están implementados en [src/styles/_tokens.css](../src/styles/_tokens.css).

## 1. Paleta de colores

| Variable Figma | Variable CSS | Valor Hex / RGBA | Uso principal |
| --- | --- | --- | --- |
| `color/fondo` | `--color-fondo` | `#fff4f7` | Fondo general de la aplicación |
| `color/superficie` | `--color-superficie` | `#ffffff` | Tarjetas, barra superior, celdas por defecto, botones secundarios, teclas numéricas |
| `color/blanco` | `--color-blanco` | `#ffffff` | Texto sobre botones primarios, celda seleccionada y emblema del logo |
| `color/primario` | `--color-primario` | `#2f7d5b` | Acción primaria, acento de navegación activa, números del jugador, celda seleccionada, barra de progreso |
| *(derivado)* | `--color-primario-hover` | `#27694c` | Estado `:hover` de botones primarios |
| `color/primarioSuave` | `--color-primario-suave` | `#fbdce6` | Fondo de opción seleccionada (dificultad, herramienta `Notas`), botón pausa, badge `ES`, track de progreso, círculo de trofeo |
| `color/texto` | `--color-texto` | `#1f3029` | Títulos, números dados del tablero, métricas de partida, texto de botón secundario |
| `color/suave` | `--color-suave` | `#5e6e66` | Subtítulos, etiquetas de métricas, contadores (`quedan N`), notas de celda, links inactivos |
| `color/linea` | `--color-linea` | `#f0d3dd` | Bordes de `1px` en tarjetas/botones/teclas y divisores internos de celdas dentro de cada caja 3×3 |
| `color/lineaFuerte` | `--color-linea-fuerte` | `#2b5c46` | Marco exterior de `3px` del tablero y divisores de `3px` entre las 9 cajas 3×3 |
| `color/relacionada` | `--color-relacionada` | `#fdedf2` | Fondo de celdas en la misma fila, columna o caja 3×3 que la celda seleccionada |
| `color/igual` | `--color-igual` | `#f8cedc` | Fondo de celdas que contienen el mismo dígito que la celda seleccionada |
| `color/error` | `--color-error` | `#a8121f` | Color del número cuando hay un error o conflicto en la celda |
| `color/errorSuave` | `--color-error-suave` | `#ffc4bc` | Fondo de la celda en estado de error |
| `Fondo atenuado` (`2:766`) | `--color-overlay` | `rgba(20, 38, 30, 0.55)` (`#14261e8c`) | Capa oscura detrás del modal de victoria |

## 2. Tipografía

El sistema tipográfico combina dos familias cargadas en [src/index.html](../src/index.html):

- **`Inter`** (`--font-sans`): interfaz, navegación, encabezados, etiquetas, botones y notas de celda. Pesos usados: `400`, `500`, `600`, `700`.
- **`Space Grotesk`** (`--font-display`): números del tablero, logotipo `"9"`, teclado numérico y valores del panel de partida. Pesos usados: `500`, `700`.

### Escala tipográfica

| Token CSS | Tamaño | Familia | Peso | Uso en el diseño |
| --- | --- | --- | --- | --- |
| `--text-hero` | `40px` (`2.5rem`) | `Inter` | `700` | Titular principal de `01 · Inicio` (`"Piensa con calma. Completa el tablero."`) |
| `--text-keypad` | `30px` (`1.875rem`) | `Space Grotesk` | `700` | Dígitos del componente `Tecla número` en escritorio |
| `--text-cell` | `28px` (`1.75rem`) | `Space Grotesk` / `Inter` | `700` / `500` | Dígitos de celda en `02 · Partida` (`62×62px`) y título del modal (`¡Tablero completado!`) |
| `--text-cell-preview` | `26px` (`1.625rem`) | `Space Grotesk` | `700` / `500` | Dígitos del tablero preview en `01 · Inicio` (`56×56px`) y teclas en móvil |
| `--text-stat-value` | `24px` (`1.5rem`) | `Space Grotesk` | `700` | Valores numéricos de `Tiempo`, `Dificultad`, `Errores` y `Puntos` |
| `--text-lg` | `20px` (`1.25rem`) | `Inter` / `Space Grotesk` | `700` | Marca `"Sudoku"`, dígito `"9"` del logo y celdas en `04 · Partida móvil` (`40×40px`) |
| `--text-base` | `16px` (`1rem`) | `Inter` | `400` / `600` | Texto descriptivo inicial, etiqueta de botones y nombre de dificultad |
| `--text-base-sm` | `14px` (`0.875rem`) | `Inter` | `400` / `500` / `600` | Links de navegación, eyebrow `"Reto diario · 16 de diciembre"`, subtítulo modal |
| `--text-sm` | `13px` (`0.8125rem`) | `Inter` | `400` / `600` | Badge `"ES"` y metadatos de dificultad (`"32 pistas · ~10 min"`) |
| `--text-stat-label` | `12px` (`0.75rem`) | `Inter` | `500` | Etiquetas del panel (`Tiempo`, `Dificultad`, `Errores`, `Puntos`, `Progreso`) |
| `--text-xs` | `11px` (`0.6875rem`) | `Inter` | `400` / `500` | Notas de celda (desktop), etiquetas de herramientas (`Deshacer`, `Borrar`, `Notas`, `Pista · 3`), `"quedan N"` |
| *(móvil notas)* | `8px` (`0.5rem`) | `Inter` | `500` | Notas de celda dentro de celdas `40×40px` en `04 · Partida móvil` |

## 3. Radios de borde

| Token CSS | Valor | Elementos que lo utilizan |
| --- | --- | --- |
| `--radius-xs` | `4px` | `Barra de progreso` (track y relleno) |
| `--radius-sm` | `10px` | Icono del logo (`36×36px`), teclas del teclado móvil (`38×56px`) |
| `--radius-md` | `12px` | Contenedor del tablero, botón `Pausa` (`44×44` y `40×40`), herramientas móviles (`80×60`) |
| `--radius-lg` | `14px` | `Botón/Primario`, `Botón/Secundario`, tarjetas de dificultad, herramientas desktop (`72×72`), `Tecla número` (`96×80`) |
| `--radius-xl` | `16px` | Barra de métricas horizontal en `04 · Partida móvil` |
| `--radius-2xl` | `20px` | `Panel de partida` en escritorio (`w: 248px`), `Modal de victoria` (`w: 440px`) |
| `--radius-full` | `9999px` | Badge de idioma `ES` (`40×40`, `20px` en Figma), contenedor circular del trofeo (`72×72`, `36px` en Figma) |

## 4. Espaciado, bordes y capas

- **Escala de espaciado**: múltiplos de `4px` (`--space-1: 4px`, `--space-2: 8px`, `--space-2-5: 10px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 20px`, `--space-6: 24px`, `--space-8: 32px`, `--space-10: 40px`, `--space-12: 48px`, `--space-30: 120px`).
- **Bordes**:
  - `--border-thin`: `1px solid var(--color-linea)` para tarjetas, botones secundarios y teclas.
  - `--border-active`: `1px solid var(--color-primario)` para tarjetas/herramientas seleccionadas en escritorio.
  - `--board-outer-gap`: `3px` para el borde exterior y la separación entre cajas 3×3, en `--color-linea-fuerte`.
  - `--board-cell-gap`: `1px` con fondo `--color-linea` para la separación interna entre celdas.
- **Capas (`z-index`)**:
  - `--z-base: 1`
  - `--z-topbar: 10`
  - `--z-overlay: 100`
  - `--z-modal: 110`
