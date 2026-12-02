<p align="center">
  <img src="docs/img/logo.png" width="110" alt="Locke Tracker">
</p>

<h1 align="center">Locke Tracker</h1>

<p align="center">
  <b>Tu Locke, en orden.</b><br>
  App gratuita para Windows que lleva tus capturas, muertes, vidas, zonas y level caps en Nuzlockes y Randomlockes.<br>
  Y si juegas en emulador, se rellena sola.
</p>

<p align="center">
  <a href="../../releases/latest"><b>⬇ Descargar la última versión</b></a> ·
  <a href="docs/GUIA.md">📖 Guía completa</a> ·
  <a href="docs/Locke_Tracker_Guia.pdf">📄 Guía en PDF</a> ·
  <a href="https://ko-fi.com/ntata">☕ Apoyar en Ko-fi</a>
</p>

<p align="center"><i>Creado por Ntata_ · Gratis y hecho por fans</i></p>

![Equipo](docs/img/equipo.jpg)

## Qué hace

- **Se rellena sola:** vincula la partida de tu emulador y, cada vez que guardas en el juego, se actualizan tu equipo, tu caja y el cementerio.
- **Level caps listos:** niveles de rivales, líderes, Alto Mando y Campeón de cada juego, de la Gen 1 a la Gen 9.
- **Mapa de zonas:** todas las zonas en orden, con las que ya capturaste, las que fallaste y la siguiente.
- **Vidas y muertes:** una muerte se registra con un toque, resta una vida y se puede deshacer.
- **Varios Lockes a la vez:** cambia entre tus partidas con un clic.
- **Pokédex y movimientos** filtrados al juego de tu partida.
- **Español e inglés:** cambia el idioma con la bandera de arriba (🇪🇸 / 🇬🇧).

![Barra superior](docs/img/barra-superior.jpg)

## Instalación

La app **no se instala**: se descomprime y se abre.

1. Ve a [Releases](../../releases/latest) y descarga `Locke_Tracker_vX.X.zip`.
2. Haz clic derecho sobre el zip → **Extraer todo** y elige una carpeta (por ejemplo, Documentos). No la abras desde dentro del zip.
3. Abre **`Locke Tracker.exe`**.
4. Si Windows muestra **"Windows protegió tu PC"**, pulsa **Más información → Ejecutar de todas formas**.

**Requisitos:** Windows 10 u 11 (64 bits) y conexión a internet para ver los sprites.

**Para actualizar:** borra la carpeta vieja y descomprime la nueva. Tus partidas no se pierden: se guardan en tu usuario de Windows, fuera de la carpeta de la app.

## Cómo jugar en 1 minuto

1. **Crea tu partida.** La primera vez aparece *Nueva partida*: elige el juego, ponle nombre, elige las vidas y, si quieres, una plantilla de reglas (Nuzlocke, Randomlocke, Soul Link).
2. **Apunta tus capturas.** Botón **+ Captura** (tecla `N`): Pokémon, mote, nivel y dónde lo atrapaste. La zona se marca en el mapa.
3. **Cuando muera un Pokémon**, pulsa la lápida de su tarjeta. Pasa al cementerio y resta una vida. Si fue sin querer, pulsa **Deshacer**.
4. **Al vencer a un líder**, márcalo en la pestaña **Líderes**. El LVL CAP pasa solo al siguiente.
5. Todo se **guarda solo**. Con **📂 Partidas** (tecla `P`) cambias de Locke.

| Mapa de zonas | Líderes y level caps |
|---|---|
| ![Mapa](docs/img/mapa.jpg) | ![Líderes](docs/img/lideres.jpg) |

## Vincular con el emulador

Si juegas en emulador, la app lee tu partida (sin modificarla nunca) y se actualiza cada vez que **guardas dentro del juego**.

1. **⚙ Ajustes → 🔗 Vincular con el juego → Elegir archivo de guardado** (o arrastra el archivo a la ventana).
2. Juega y guarda como siempre. En unos 2 segundos se actualizan equipo, caja, cementerio, vidas, zonas y medallas.
3. Pon el nombre **MUERTOS** a una caja del PC: lo que metas ahí va al cementerio.

| Consola | Juegos | Emulador | Archivo |
|---|---|---|---|
| GBA | Rojo Fuego, Verde Hoja, Esmeralda, Rubí, Zafiro | mGBA, VBA-M | `.sav` (junto a la ROM) |
| DS | Diamante, Perla, Platino, HeartGold, SoulSilver | melonDS, DeSmuME | `.sav` (junto a la ROM) |
| DS | Negro, Blanco, Negro 2, Blanco 2 | melonDS, DeSmuME | `.sav` (junto a la ROM) |
| 3DS | X/Y, Rubí Omega/Zafiro Alfa, Sol/Luna, Ultrasol/Ultraluna | Lime3DS, Citra, Azahar | `main` |
| Switch | Espada / Escudo | Ryujinx, Yuzu | `main` |
| Switch | Diamante Brillante / Perla Reluciente | Ryujinx, Yuzu | `SaveData.bin` |

Funciona con randomizers y ROMs en inglés. Para encontrar el archivo en Lime3DS, Ryujinx o Yuzu: clic derecho sobre el juego → *Abrir ubicación de los datos de guardado*. Los juegos que no están en la tabla se pueden llevar a mano.

<p align="center"><img src="docs/img/vincular.jpg" width="420" alt="Vincular con el juego"></p>

## Más capturas

| Cementerio | Movimientos |
|---|---|
| ![Cementerio](docs/img/cementerio.jpg) | ![Movimientos](docs/img/movimientos.jpg) |

| Panel del equipo | Varias partidas |
|---|---|
| ![Panel del equipo](docs/img/panel-equipo.jpg) | ![Partidas](docs/img/partidas.jpg) |

## Problemas frecuentes

| Problema | Solución |
|---|---|
| Sale "Windows protegió tu PC" | **Más información → Ejecutar de todas formas.** |
| La ventana se cae o deja de responder | La app prueba sola el modo seguro y el modo compatible. También puedes abrir `Locke Tracker (modo compatible).bat`. |
| La app no se actualiza al jugar | Guarda **dentro del juego**, no con el guardado rápido del emulador. |
| Un muerto no pasa al cementerio | Revisa que la caja se llame MUERTOS o elígela en **Ajustes → Caja del cementerio**. |
| Sigue fallando | Abre un [issue](../../issues) y adjunta `errores.log` (pega `%APPDATA%\Locke Tracker` en la barra del Explorador). |

Todo lo demás está en la [guía completa](docs/GUIA.md).

---

## Para desarrolladores

Requiere Node.js 22.

```bash
npm ci
npm start            # abre la app en modo desarrollo
npm run package:win  # genera dist/Locke Tracker-win32-x64
```

- `src/solo.html`: la app (HTML + JS). `scripts/build.js` incrusta los datos de `src/` y genera `app/index.html`.
- `src/savparse.js`: lectura de los archivos de guardado.
- `app/`: envoltorio de Electron (`main.js`, `preload.js`).

Las versiones publicadas se compilan con GitHub Actions (`.github/workflows/build.yml`) al crear una etiqueta `v*`.

## Firma de código

Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org).
Los binarios de Windows publicados en Releases se firman con el certificado de SignPath Foundation. Ver [CODE_SIGNING_POLICY.md](CODE_SIGNING_POLICY.md).

## Apoyar el proyecto

Locke Tracker es y será siempre gratis, sin anuncios y de código abierto. Si te ayuda en tus Lockes, puedes invitarme un café en **[Ko-fi](https://ko-fi.com/ntata)**: ayuda a pagar la firma de código y a sacar nuevas funciones, como el lector de partidas de Game Boy.

## Licencia

GPL-3.0-or-later. Ver [LICENSE](LICENSE) y [THIRD_PARTY.md](THIRD_PARTY.md).

Pokémon y los nombres de los personajes son marcas de Nintendo, Creatures Inc. y GAME FREAK inc. Este es un proyecto de fans sin ánimo de lucro, sin relación con ellos. La app no incluye ROMs ni imágenes del juego: los sprites se cargan desde internet.
