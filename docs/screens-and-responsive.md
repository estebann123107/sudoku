# Pantallas y Diseño Responsivo

El archivo de Figma define 4 pantallas principales sobre la página `Sudoku Web` (`0:1`), cubriendo el flujo completo en escritorio (`1440×900`) y la vista de partida optimizada para móvil (`390×844`).

## 1. Inventario de pantallas

| Pantalla | Node ID | Resolución base | Propósito |
| --- | --- | --- | --- |
| `01 · Inicio` | `2:40` | `1440 × 900` | Bienvenida, selector de dificultad, acceso rápido a partida nueva o en curso y tablero de vista previa. |
| `02 · Partida` | `2:277` | `1440 × 900` | Experiencia principal de juego en escritorio con 3 columnas: panel de métricas, tablero 9×9 y controles. |
| `03 · Victoria` | `2:571` | `1440 × 900` | Overlay modal sobre la pantalla de partida mostrando resumen final y acciones post-partida. |
| `04 · Partida móvil` | `2:791` | `390 × 844` | Adaptación vertical de una sola columna para dispositivos móviles con teclado en fila única. |

## 2. Anatomía detallada por pantalla

### `01 · Inicio` (`2:40`)
- **Barra superior (`72px`)**: Logo `"Sudoku"` a la izquierda, 4 enlaces de navegación centrados (`Jugar` activo), selector `"ES"` a la derecha.
- **Contenido (`.home-layout`, `gap: 120px`)**:
  - **Columna izquierda (`480px`, `gap: 20px`)**: eyebrow `"Reto diario · 16 de diciembre"`, titular `40px`, descripción `16px`, lista de 4 dificultades (`Fácil`, `Medio` seleccionado, `Difícil`, `Experto`), CTA primario `"Jugar partida"` y CTA secundario `"Continuar partida · 04:32"`.
  - **Columna derecha**: tablero en modo preview (`.sudoku-board--preview`) de `522×522px` con celdas de `56×56px`.

### `02 · Partida` (`2:277`)
- **Barra superior (`72px`)**: idéntica a `01 · Inicio`.
- **Contenido (`.game-layout`, `gap: 48px`)**:
  1. **Panel izquierdo (`.stat-panel`, `248px`)**: `Tiempo` (`04:32`) + botón `Pausa` (`44×44px`), `Dificultad` (`Medio`), `Errores` (`1 / 3`), `Puntos` (`1 240`) y barra de progreso (`Progreso · 37 de 81`).
  2. **Tablero central (`.sudoku-board`, `576×576px`)**: 81 celdas de `62×62px` mostrando ejemplos reales de los estados dada, usuario, vacía, seleccionada, relacionada, error y notas.
  3. **Panel derecho (`.game-controls`, `312px`, `gap: 16px`)**: fila de 4 herramientas (`72×72px`, `gap: 8px`), teclado numérico 3×3 (`96×80px`, `gap: 12px`) y botón secundario `"Nueva partida"` (`312×52px`).

### `03 · Victoria` (`2:571`)
- Reutiliza el fondo completo de `02 · Partida` atenuado por `.modal-backdrop` (`rgba(20, 38, 30, 0.55)`).
- Centra `.modal-card` (`440px` de ancho) con icono de trofeo (`72×72px`), mensaje de éxito, resumen de 3 columnas (`Tiempo`, `Errores`, `Puntos`) y botones `"Jugar otra vez"` y `"Volver al inicio"`.

### `04 · Partida móvil` (`2:791`)
- Viewport `390×844`, `padding: 20px 8px 0`, apilado vertical con `gap: 16px`:
  1. **Encabezado compacto (`374×40px`)**: Logo a la izquierda y botón de pausa (`40×40px`) a la derecha; se omiten los enlaces de navegación superior y el badge de idioma en esta vista compacta.
  2. **Barra de métricas (`.stat-bar-mobile`, `374×76px`)**: muestra `Tiempo`, `Dificultad` y `Errores` en fila horizontal (`padding: 12px 20px`, `border-radius: 16px`).
  3. **Tablero (`.sudoku-board`, `378×378px`)**: celdas de `40×40px`, texto de `20px` y notas de `8px`.
  4. **Herramientas (`374×60px`)**: 4 botones de `80×60px` (`border-radius: 12px`, sin borde).
  5. **Teclado numérico (`374×56px`)**: 9 teclas en una sola fila (`38×56px`, `gap: 4px`, `border-radius: 10px`), ocultando el subtexto `"quedan N"`.

## 3. Arquitectura de la grilla del tablero (sin doble borde)

En lugar de aplicar bordes CSS individuales a cada celda (lo que genera bordes duplicados de `2px` o solapamientos complejos en las esquinas de las cajas 3×3), los estilos globales combinan un borde exterior explícito con **CSS Grid + `background` + `gap`**:

```text
.sudoku-board (border: 3px solid --color-linea-fuerte, gap: 3px, 3×3)
  └── .sudoku-box (background: --color-linea, gap: 1px, 3×3)
        └── .sudoku-cell (background: --color-superficie | estado)
```

Ventajas:
- El borde exterior explícito mantiene una línea continua en las esquinas redondeadas; los divisores entre cajas 3×3 miden exactamente `3px` (`--color-linea-fuerte`).
- Los divisores internos entre celdas miden exactamente `1px` (`--color-linea`).
- Al escalar responsivamente en móvil (`width: min(100%, 378px); aspect-ratio: 1 / 1;`), todas las celdas mantienen proporción cuadrada `1:1` sin desbordes ni desalineaciones.

## 4. Breakpoints definidos en estilos globales

| Rango | Comportamiento principal |
| --- | --- |
| `>= 1160px` | Layout completo de escritorio (`gap` fluido hasta `120px` en inicio, 3 columnas con `gap: 48px` en partida). |
| `901px – 1159px` | Reducción gradual de gaps y escalado proporcional del tablero (`min(100%, 39vw, 522px, 100dvh - 120px)`) para que entre completo sin cortes. |
| `<= 900px` | Apilado vertical (`.home-layout` y `.game-layout` pasan a `flex-direction: column`), panel de métricas expandido al ancho del tablero. |
| `<= 767px` | Activación de variantes móviles de `04 · Partida móvil`: tablero fluido (`<= 378px`), herramientas de `60px` de alto, teclado numérico en 1 fila de 9 teclas sin subtexto `"quedan N"`, barra superior compacta. |
