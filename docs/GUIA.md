# Locke Tracker — Guía de uso

[← Volver al inicio](../README.md) · [Guía en PDF](Locke_Tracker_Guia.pdf)

1. [Qué es Locke Tracker](#qué-es-locke-tracker)
2. [Descarga, instalación y primer inicio](#descarga-instalación-y-primer-inicio)
3. [Crear, cambiar y eliminar partidas](#crear-cambiar-y-eliminar-partidas)
4. [Pantalla principal: vidas, LVL CAP y contadores](#pantalla-principal-vidas-lvl-cap-y-contadores)
5. [Pokémon: equipo, caja, cementerio y capturas](#pokémon-equipo-caja-cementerio-y-capturas)
6. [Mapa de zonas](#mapa-de-zonas)
7. [Líderes, medallas y niveles de entrenadores](#líderes-medallas-y-niveles-de-entrenadores)
8. [Pokédex y buscador de movimientos](#pokédex-y-buscador-de-movimientos)
9. [Vincular con el emulador](#vincular-con-el-emulador)
10. [Utilidades: reglas, historial, guardado y Showdown](#utilidades-reglas-historial-guardado-y-showdown)
11. [Ajustes, apariencia y atajos de teclado](#ajustes-apariencia-y-atajos-de-teclado)
12. [Problemas frecuentes](#problemas-frecuentes)
13. [Créditos y aviso legal](#créditos-y-aviso-legal)

## Qué es Locke Tracker

Locke Tracker es una app gratuita para Windows que lleva el seguimiento de tus retos Locke de Pokémon: Nuzlocke, Randomlocke, Soul Link y similares. Apunta tus capturas, muertes, vidas, zonas y líderes en un solo sitio, y puede rellenarse sola leyendo la partida de tu emulador.

- **Para quién:** cualquier jugador de Lockes, desde quien hace su primer Nuzlocke hasta quien lleva varios Randomlockes a la vez.
- **Qué cubre:** todos los juegos principales de la Gen 1 a la Gen 9, con los niveles de líderes, rivales y Alto Mando ya incluidos.
- **Cómo se guarda:** todo se guarda solo en tu PC. Cada partida se puede exportar a un archivo `.txt` para compartirla o hacer una copia.
- **Gratis y hecha por fans:** creada por Ntata_ para la comunidad.

## Descarga, instalación y primer inicio

La app no se instala: se descomprime y se abre.

1. Descarga `Locke_Tracker_vX.X.zip` desde [Releases](../../../releases/latest).
2. Haz clic derecho → **Extraer todo** y elige una carpeta, por ejemplo Documentos. No la abras desde dentro del zip.
3. Abre `Locke Tracker.exe`.
4. Si Windows muestra **"Windows protegió tu PC"**, pulsa **Más información → Ejecutar de todas formas**.

**Para actualizar a una versión nueva:** borra la carpeta vieja y descomprime la nueva. Tus partidas no se pierden, porque se guardan en tu usuario de Windows y no dentro de la carpeta.

## Crear, cambiar y eliminar partidas

Puedes llevar varios Lockes a la vez. Cada uno es una partida independiente que se guarda sola.

- **Crear:** la primera vez que abres la app aparece **Nueva partida**. Elige el juego, ponle un nombre (por ejemplo "Main Espada"), elige las vidas iniciales y, si quieres, una plantilla de reglas. Al terminar sale **"¿Listo para tu aventura?"** para confirmar. Las vidas iniciales no se pueden cambiar después.
- **Cambiar de partida:** botón **📂 Partidas** (o tecla `P`). Cada tarjeta muestra el juego, los Pokémon vivos y muertos, las vidas, las medallas y cuándo jugaste por última vez. Pulsa **▶ Jugar**.
- **Eliminar:** el icono 🗑 de cada partida, o en **Ajustes → Guardado**. Siempre pide confirmación y no se puede deshacer.
- **Abrir una partida de otra persona:** en **📂 Partidas → Abrir archivo .txt**.

![Partidas](img/partidas.jpg)

## Pantalla principal: vidas, LVL CAP y contadores

La barra de arriba resume el estado de tu partida de un vistazo.

- **LVL CAP (izquierda):** el nivel máximo permitido hasta el próximo líder, su nombre y una barra con tu nivel más alto. Si algún Pokémon lo supera, aparece un aviso.
- **Vidas (centro):** los botones − y + restan o suman una vida, y los corazones muestran cuántas quedan. Al llegar a 0 aparece el aviso de partida perdida.
- **Contadores (derecha):** Pokémon capturados y Pokémon caídos.

Debajo están las pestañas principales: **Pokémon, Mapa, Líderes, Pokédex y Utilidades**. En el móvil o con la ventana estrecha, van en una barra fija abajo.

![Barra superior](img/barra-superior.jpg)

## Pokémon: equipo, caja, cementerio y capturas

La pestaña **Pokémon** tiene tres vistas: **Equipo** (hasta 6), **Caja** y **Cementerio**.

**Añadir una captura:** botón **+ Captura** (o tecla `N`). Los campos son:

- **Pokémon:** se busca por nombre en español.
- **Mote y nivel.**
- **Dónde lo atrapaste:** una zona del mapa, o un origen especial (Inicial, Intercambio, Fósil, Huevo, Regalo, o Zona diferente para las zonas añadidas por la ROM).
- **Shiny (opcional):** marca la casilla y se muestra su sprite shiny. Con la cláusula shiny puedes registrarlo aunque la zona ya esté ocupada.
- **Más detalles (opcional, plegable):** naturaleza, habilidad, objeto, movimientos y notas.

**En cada tarjeta del equipo:** iconos para editar, mandar a la caja y marcar como muerto, además de −/+ nivel y evolucionar.

**Cuando un Pokémon muere:** pulsa la lápida. Pasa al cementerio al instante, se resta una vida (si tienes activado "Restar vida automáticamente") y aparece **Deshacer** por si fue sin querer. La causa se puede escribir después en el cementerio.

![Equipo](img/equipo.jpg)

![Cementerio](img/cementerio.jpg)

## Mapa de zonas

El mapa muestra todas las zonas del juego en orden, conectadas por un camino, para que sepas en cuáles ya tienes encuentro.

- **Colores de estado:** Siguiente (amarillo), Pendiente, Capturado (verde), Fallido (rojo) y Murió (gris).
- **Una zona, un Pokémon:** cada zona guarda el Pokémon que capturaste allí, con su sprite.
- **Zonas extra:** las que no vienen en el juego (regalos, estaciones o zonas de una ROM modificada) aparecen en la sección **Extras**. Puedes crearlas a mano, o se crean solas al vincular el emulador.

![Mapa](img/mapa.jpg)

## Líderes, medallas y niveles de entrenadores

La pestaña **Líderes** trae ya cargados los niveles de los combates importantes de cada juego: rivales, jefes, líderes de gimnasio, Alto Mando y Campeón.

- **Fila de medallas:** muestra a los líderes de gimnasio con su sprite. Están en oscuro hasta que los vences, y el próximo lleva un aro amarillo.
- **Lista de entrenadores:** cada uno muestra los niveles de su equipo, con el más alto en amarillo. No se muestran sus Pokémon, porque en Randomlocke son aleatorios.
- **Marcar como vencido:** la casilla de cada entrenador. Así el LVL CAP pasa al siguiente líder.
- **Ocultar vencidos y buscador:** para encontrar rápido el próximo combate.

![Líderes](img/lideres.jpg)

## Pokédex y buscador de movimientos

La pestaña **Pokédex** tiene dos vistas, que se cambian con el selector **Pokémon | Movimientos**. Las dos solo muestran lo que existe en el juego de tu partida.

- **Pokémon:** búsqueda por nombre o número, con filtros por tipo y generación. Al tocar uno se abre su ficha con tipos, estadísticas, habilidades y evoluciones.
- **Movimientos:** los 920 movimientos en español, con tipo, categoría (Físico, Especial o Estado), potencia, precisión, PP, prioridad y descripción. Se pueden filtrar por tipo y categoría, y ordenar por potencia, precisión o PP.
- **Desde tu equipo:** los movimientos de cada Pokémon llevan el color de su tipo; al tocarlos se abre su ficha.

Los datos son los de la última generación. Algunos movimientos cambiaron con los años, y los randomizers pueden modificar potencias, tipos y estadísticas base.

![Movimientos](img/movimientos.jpg)

## Vincular con el emulador

Si juegas en emulador, la app puede leer tu partida y rellenarse sola cada vez que guardas dentro del juego: equipo, cajas, motes, niveles, shiny, naturaleza, movimientos, dónde atrapaste cada Pokémon y medallas.

**Cómo se hace:**

1. Ve a **Ajustes → 🔗 Vincular con el juego** y pulsa **Elegir archivo de guardado**. También puedes arrastrar el archivo a la ventana.
2. Elige el archivo de tu emulador (tabla de abajo).
3. Juega con normalidad. Cada vez que **guardes dentro del juego**, la app se actualiza en unos 2 segundos. Arriba aparece **🔗 Juego** con la hora de la última lectura.

| Consola | Juegos | Emulador | Archivo |
|---|---|---|---|
| GBA | Rojo Fuego, Verde Hoja, Esmeralda, Rubí, Zafiro | mGBA, VBA-M | `.sav` (junto a la ROM) |
| DS | Diamante, Perla, Platino, HeartGold, SoulSilver | melonDS, DeSmuME | `.sav` (junto a la ROM) |
| DS | Negro, Blanco, Negro 2, Blanco 2 | melonDS, DeSmuME | `.sav` (junto a la ROM) |
| 3DS | X/Y, Rubí Omega/Zafiro Alfa, Sol/Luna, Ultrasol/Ultraluna | Lime3DS, Citra, Azahar | `main` |
| Switch | Espada / Escudo | Ryujinx, Yuzu | `main` |
| Switch | Diamante Brillante / Perla Reluciente | Ryujinx, Yuzu | `SaveData.bin` |

**Para encontrar el archivo:** en GBA y DS (mGBA, melonDS, DeSmuME) el `.sav` está junto a la ROM, con el mismo nombre. En Lime3DS, Ryujinx y Yuzu, clic derecho sobre el juego → **Abrir ubicación de los datos de guardado**.

**El cementerio:** renombra una caja del PC como **MUERTOS** (o CEMENTERIO, DEAD o RIP). Lo que metas ahí pasa al cementerio y resta una vida. Si no quieres renombrar ninguna, elige la caja en **Ajustes → Caja del cementerio**.

**Cosas a tener en cuenta:**

- **Solo cuenta el guardado del juego.** Los estados guardados del emulador (savestates) no se leen.
- **Los muertos no resucitan:** aunque saques un Pokémon de la caja MUERTOS, sigue en el cementerio.
- **Regalos y lugares fuera del mapa** (Estación de Par, Pueblo Paleta, zonas de una ROM) se añaden solos como zona extra.
- **La app nunca modifica tu partida:** solo la lee.
- **Los randomizers y las ROMs en inglés funcionan igual.** No son compatibles los hacks que cambian el formato (Radical Red, Unbound) ni las ROMs japonesas.
- **Aún no compatibles:** Game Boy (Rojo/Azul/Amarillo, Oro/Plata/Cristal), Let's Go, Leyendas Arceus y Escarlata/Púrpura. Esos se siguen apuntando a mano.

![Vincular con el juego](img/vincular.jpg)

## Utilidades: reglas, historial, guardado y Showdown

- **Reglas:** las reglas de tu reto, editables. Puedes partir de una plantilla (Nuzlocke, Randomlocke, Soul Link) y añadir las tuyas.
- **Historial:** todo lo que pasa en la partida, con fecha: capturas, muertes, vidas, medallas y cambios.
- **Guardado automático:** cada cambio se guarda solo. Además se guardan 5 copias anteriores, una cada 10 minutos, que puedes recuperar en **Ajustes → Guardado**.
- **Archivos de respaldo:** la app también escribe una copia en `Documentos\Locke Tracker`, con un archivo por partida en la carpeta `partidas`.
- **💾 Guardar:** descarga tu partida como `.txt` para compartirla o guardarla aparte.
- **Imagen resumen:** una imagen de tu equipo para compartir en redes.
- **Panel del equipo y Showdown:** el panel avisa de los tipos que tu equipo no cubre y recomienda uno. **Exportar a Showdown** copia el equipo en el formato del simulador.

![Panel del equipo](img/panel-equipo.jpg)

## Ajustes, apariencia y atajos de teclado

En **⚙ Ajustes** están el juego, el nombre de la partida, el entrenador, "Restar vida automáticamente", el guardado y las copias, y la vinculación con el emulador.

**Idioma:** el botón con la bandera, arriba junto a la ayuda, cambia la app entre español e inglés. Se queda guardado para la próxima vez.

**Apariencia:**

- **Carcasa:** 8 colores (roja, azul, amarilla, verde, morada, naranja, rosa y negra).
- **Tema claro u oscuro:** los dos se tiñen con el color de la carcasa. Por ejemplo, la rosa da un oscuro rosado.
- **Sonidos opcionales:** al capturar, al salir un shiny, al ganar una medalla y al perder o ganar vidas. Vienen apagados.

**Atajos de teclado:**

| Tecla | Acción |
|---|---|
| `N` | Nueva captura |
| `P` | Partidas |
| `1` a `5` | Cambiar de pestaña |
| `Ctrl + S` | Guardar como .txt |
| `Ctrl + Z` / `Ctrl + Y` | Deshacer / rehacer (hasta 40 pasos) |
| `?` | Ayuda |
| `Esc` | Cerrar ventanas |

## Problemas frecuentes

| Problema | Solución |
|---|---|
| Sale "Windows protegió tu PC" | **Más información → Ejecutar de todas formas.** |
| La ventana se cae o sale "La ventana dejó de responder" | La app se reinicia sola probando el modo seguro (sin tarjeta gráfica) y luego el modo compatible. También puedes abrir `Locke Tracker (modo compatible).bat`. |
| Sigue fallando | Envía el registro de errores: pega `%APPDATA%\Locke Tracker` en la barra del Explorador y busca `errores.log`. Puedes adjuntarlo en un [issue](../../../issues). |
| Al vincular sale "Sin vincular" o un aviso en rojo | Comprueba que el juego sea compatible (tabla de [Vincular con el emulador](#vincular-con-el-emulador)) y que elegiste el archivo correcto, no un savestate. |
| La app no se actualiza al jugar | Guarda **dentro del juego**, no con el guardado rápido del emulador. Pulsa **🔗 Juego** para forzar la lectura. |
| Un Pokémon muerto no pasa al cementerio | Revisa que la caja se llame MUERTOS o que esté elegida en **Ajustes → Caja del cementerio**. |
| Al subir un `.sav` para pedir ayuda llega dañado | Comprímelo en `.zip` antes de enviarlo. |

## Créditos y aviso legal

**Locke Tracker**, creado por **Ntata_**. Gratis y para la comunidad.

- **Datos y sprites de Pokémon:** [PokeAPI](https://pokeapi.co).
- **Sprites de entrenadores:** [Pokémon Showdown](https://play.pokemonshowdown.com).
- **Formatos de las partidas de emulador:** documentados por el proyecto [PKHeX](https://github.com/kwsch/PKHeX).
- **Tipografías:** Titan One, Chakra Petch y Press Start 2P, con licencia SIL Open Font License 1.1.

App hecha por fans, sin relación con Nintendo, Game Freak, Creatures ni The Pokémon Company. Pokémon y sus nombres son marcas de sus respectivos dueños.
