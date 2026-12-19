# Componentes y Estados

Especificación de los componentes reutilizables y sus variantes extraídas del archivo Figma (`0:1 · Sudoku Web`), junto con las clases globales equivalentes definidas en [src/styles/_surfaces.css](../src/styles/_surfaces.css) y [src/styles/_sudoku.css](../src/styles/_sudoku.css).

---

## 1. `Celda` (Node `2:32`)

Componente maestro de `62×62px` en partida de escritorio (`56×56px` en preview de inicio, `40×40px` en partida móvil). Cuenta con **8 variantes de estado**:

| Estado Figma          | Node ID | Clase CSS                | Fondo                             | Color de texto                 | Tipografía / Peso                                         |
| --------------------- | ------- | ------------------------ | --------------------------------- | ------------------------------ | --------------------------------------------------------- |
| `Estado=Dada`         | `2:16`  | `.sudoku-cell--given`    | `--color-superficie` (`#ffffff`)  | `--color-texto` (`#1f3029`)    | `Space Grotesk`, `700` (Bold)                             |
| `Estado=Usuario`      | `2:18`  | `.sudoku-cell--user`     | `--color-superficie` (`#ffffff`)  | `--color-primario` (`#2f7d5b`) | `Space Grotesk`, `500` (Medium)                           |
| `Estado=Vacía`        | `2:20`  | `.sudoku-cell--empty`    | `--color-superficie` (`#ffffff`)  | `--color-texto` (`#1f3029`)    | `Space Grotesk`, `500` (Medium)                           |
| `Estado=Seleccionada` | `2:22`  | `.sudoku-cell--selected` | `--color-primario` (`#2f7d5b`)    | `--color-blanco` (`#ffffff`)   | `Space Grotesk`, `700` (Bold)                             |
| `Estado=Relacionada`  | `2:24`  | `.sudoku-cell--related`  | `--color-relacionada` (`#fdedf2`) | `--color-texto` (`#1f3029`)*   | `Space Grotesk`, `700` / `500`*                           |
| `Estado=Igual`        | `2:26`  | `.sudoku-cell--same`     | `--color-igual` (`#f8cedc`)       | `--color-texto` (`#1f3029`)*   | `Space Grotesk`, `700` / `500`*                           |
| `Estado=Error`        | `2:28`  | `.sudoku-cell--error`    | `--color-error-suave` (`#ffc4bc`) | `--color-error` (`#a8121f`)    | `Space Grotesk`, `700` (Bold)                             |
| `Estado=Notas`        | `2:30`  | `.sudoku-cell--notes`    | `--color-superficie` (`#ffffff`)  | `--color-suave` (`#5e6e66`)    | `Inter`, `500` (Medium), `11px` (desktop) / `8px` (móvil) |

> **Nota sobre precedencia de color en celdas:** cuando una celda es ingresada por el usuario (`--color-primario`) y al mismo tiempo está en fila/columna/caja relacionada (`.sudoku-cell--related`), conserva el fondo `--color-relacionada` con el texto en `--color-primario` (ejemplo visible en la celda `F5C2` = `2` en la pantalla `02 · Partida`). Si se combinan clases, `.sudoku-cell--selected` y `.sudoku-cell--error` tienen prioridad visual sobre `--related` y `--same`.

---

## 2. Botones (`Botón/Primario` y `Botón/Secundario`)

| Componente         | Node ID           | Clases CSS            | Medidas base                            | Estilo                                                                                                                          |
| ------------------ | ----------------- | --------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `Botón/Primario`   | `2:33`            | `.btn .btn-primary`   | `h: 52px`, `w: 240px` (o `.btn--block`) | Fondo `--color-primario`, texto `--color-blanco`, `Inter` `16px` `600`, `border-radius: 14px`                                   |
| `Botón/Secundario` | `2:35`            | `.btn .btn-secondary` | `h: 52px`, `w: 240px` (o `.btn--block`) | Fondo `--color-superficie`, borde `1px solid --color-linea`, texto `--color-texto`, `Inter` `16px` `600`, `border-radius: 14px` |
| `Pausa`            | `2:293` / `2:793` | `.btn-pause`          | `44×44px` (desktop) / `40×40px` (móvil) | Fondo `--color-primario-suave`, `border-radius: 12px`, icono `icon/pause` (`22×22` desktop / `20×20` móvil)                     |

---

## 3. `Tecla número` (Node `2:37`) y Teclado móvil (`2:1036`)

- **Escritorio (`Tecla número`, `2:37`)**:
  - Contenedor `.numpad-key`: `96×80px`, fondo `--color-superficie`, borde `1px solid --color-linea`, `border-radius: 14px`, disposición en columna centrada.
  - Número (`.numpad-key__number`): `Space Grotesk`, `30px`, `700`, color `--color-primario`.
  - Contador restante (`.numpad-key__remaining`): texto `"quedan N"`, `Inter`, `11px`, `400`, color `--color-suave`.
  - En la grilla `.numpad`: `3×3` con `gap: 12px` (`w: 312px`).
- **Móvil (`Teclado`, `2:1036`)**:
  - Grilla de `9` columnas en una sola fila con `gap: 4px`.
  - Cada tecla mide `38×56px` (`border-radius: 10px`), número en `Space Grotesk` `26px` `700` color `--color-primario`, y oculta el subtexto `"quedan N"`.

---

## 4. `Barra superior` (Node `2:41` / `2:278`)

- **Altura**: `72px` (`padding: 16px 48px`), fondo `--color-superficie`.
- **Logo (`.brand`)**: cuadrado `.brand-mark` (`36×36px`, `border-radius: 10px`, fondo `--color-primario`, dígito `"9"` en `Space Grotesk` `20px` `700` blanco) + texto `"Sudoku"` (`Inter` `20px` `700`, `--color-texto`), separados por `10px`.
- **Navegación (`.topbar-nav`)**: enlaces `"Jugar"`, `"Reto diario"`, `"Estadísticas"`, `"Cómo jugar"` (`gap: 32px`, `Inter` `14px`). El enlace activo usa `.is-active` (`600`, `--color-primario`); los demás usan `500` y `--color-suave`.
- **Menú de cuenta (`.account-menu`)**: botón circular `40×40px` con icono de usuario y menú desplegable con `"Iniciar sesión"` y `"Registrarse"`. Se cierra al elegir una opción, hacer clic fuera o pulsar `Escape`. `"Registrarse"` abre un formulario conectado a Supabase; `"Iniciar sesión"` queda expuesto como evento para conectar su flujo.

---

## 5. `Dificultad` (Node `2:58` en `01 · Inicio`)

Lista vertical de 4 tarjetas (`.difficulty-list`, `gap: 10px`, ancho `480px`):

- **Fácil**: `40 pistas · ~5 min`
- **Medio** (seleccionada por defecto): `32 pistas · ~10 min`
- **Difícil**: `26 pistas · ~20 min`
- **Experto**: `22 pistas · 30+ min`

Estado normal (`.difficulty-option`): fondo `--color-superficie`, borde `1px solid --color-linea`, `padding: 16px 20px`, `border-radius: 14px`.
Estado activo (`.difficulty-option.is-selected`): fondo `--color-primario-suave`, borde `1px solid --color-primario`, título en `--color-primario`.

---

## 6. `Panel de partida` (Node `2:291`) y `Herramientas` (Node `2:515`)

- **Panel lateral izquierdo (`.stat-panel`)**: ancho `248px`, `padding: 24px`, `gap: 16px`, `border-radius: 20px`, borde `1px solid --color-linea`, fondo `--color-superficie`.
  - Encabezado con `Tiempo` (`04:32`) + botón `Pausa` (`44×44px`).
  - Bloques verticales: `Dificultad`, `Errores` (`1 / 3`), `Puntos` (`1 240`).
  - `Progreso · 37 de 81` seguido de `.progress-track` (`200×8px`, `border-radius: 4px`, fondo `--color-primario-suave`) y `.progress-fill` (fondo `--color-primario`).
- **Fila de herramientas (`.tools-row`)**: 4 botones (`Deshacer`, `Borrar`, `Notas`, `Pista · 3`) con iconos de `22×22px` (`icon/undo`, `icon/erase`, `icon/pencil`, `icon/bulb`).
  - Desktop: `72×72px`, `gap: 8px` entre botones, `border-radius: 14px`, borde `1px solid --color-linea`. El modo `Notas` activo (`.tool-btn--active`) aplica fondo `--color-primario-suave` y borde `1px solid --color-primario`.
  - Móvil: `80×60px`, `border-radius: 12px`, sin borde visible, fondo `--color-superficie` (o `--color-primario-suave` cuando `Notas` está activo).

---

## 7. `Modal de victoria` (Node `2:767`)

- **Backdrop (`.modal-backdrop`)**: `rgba(20, 38, 30, 0.55)` cubriendo todo el viewport.
- **Tarjeta modal (`.modal-card`)**: `440px` de ancho máximo, `padding: 32px 24px`, `gap: 16px`, `border-radius: 20px`, borde `1px solid --color-linea`, fondo `--color-superficie`.
- **Elementos internos**:
  1. Círculo `.badge-trophy` (`72×72px`, fondo `--color-primario-suave`) con icono `icon/trophy` (`36×36px`).
  2. Título `"¡Tablero completado!"` (`Inter` `28px` `700`).
  3. Subtítulo `"Nivel medio · nuevo mejor tiempo"` (`Inter` `14px` `400`, `--color-suave`).
  4. Resumen horizontal (`.victory-summary`, `gap: 40px`, `padding: 8px 0`) con `Tiempo`, `Errores` y `Puntos`.
  5. Botones a ancho completo (`376×52px`): `"Jugar otra vez"` (`.btn-primary`) y `"Volver al inicio"` (`.btn-secondary`).

---

## 8. Flujo de interacciones prototipadas en Figma

Extraído mediante `get_interaction_context`:

- **`01 · Inicio` (`2:40`)**:
  - Clic en `Botón/Primario` (`"Jugar partida"`, `2:71`) → Navega a `02 · Partida` (`2:277`).
  - Clic en `Botón/Secundario` (`"Continuar partida · 04:32"`, `2:73`) → Navega a `02 · Partida` (`2:277`).
- **`02 · Partida` (`2:277`)**:
  - Clic en `Tablero` (`2:300`) → Navega a `03 · Victoria` (`2:571`) (simulación de partida completada).
  - Clic en `Botón/Secundario` (`"Nueva partida"`, `2:569`) → Navega a `01 · Inicio` (`2:40`).
- **`03 · Victoria` (`2:571`)**:
  - Clic en `Botón/Primario` (`"Jugar otra vez"`, `2:785`) → Navega a `02 · Partida` (`2:277`).
  - Clic en `Botón/Secundario` (`"Volver al inicio"`, `2:787`) → Navega a `01 · Inicio` (`2:40`).
