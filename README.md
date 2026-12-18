# Crónicas de Acero

Roguelike táctico por turnos para móvil, con gráficos pixel art.

- Empiezas con 1000 de oro y contratas hasta 6 mercenarios.
- 12 clases con habilidades propias: Bárbaro, Pirata, Paladín, Brujo, Cazador, Caballero, Clérigo, Pícaro, Mago, Lancero, Monje y Druida.
- Cada héroe evoluciona dos veces (nivel 10 y nivel 20) en las tabernas del mapa, pagando 200 y 400 de oro; después siguen subiendo de nivel sin tope: p. ej. Pícaro → Asesino → Ninja.
- 7 héroes secretos que se desbloquean con retos (en el juego solo se ve su silueta y el reto, nunca el nombre): Espartano, Samurái, Ingeniero, Bardo (vuelve a hacer actuar a un aliado), Valquiria (vuela y cae en picado) y Alquimista (ácido que baja la DEF y destila pociones) y Cetrero (ver abajo).
- **Cetrero 🦅** (nuevo, secreto): se desbloquea domando 2 bestias salvajes, sumando todas las campañas. Lleva un halcón al hombro. Su habilidad **Halcón** ataca a 1–4 casillas sin necesitar línea de visión ni recibir contraataque, y marca al enemigo como **presa** ese turno (diana amarilla): toda la compañía le acierta un 20% más y le hace un 25% más de daño. Tiene **Cetrería** (+25% para domar bestias). Evoluciona a *Halconero mayor* (nueva habilidad **Bandada**: marca a todos los enemigos de un área en cruz) y a *Señor de las aves* (halcón blanco; Halcón cada 2 turnos, más fuerte, y la presa sigue marcada también el turno siguiente).
- Combate en cuadrícula con terreno (bosque, colina, agua, fortín, pantano, arena, lava, nieve profunda y hielo, y la marea de la Costa) en mapas aleatorios grandes (10×14 a 10×18) que se recorren arrastrando.
- Escenas de combate cara a cara al atacar, con el paisaje de la región y el terreno de cada luchador (se pueden desactivar en el menú; toca para acelerar).
- Mapas vivos: árboles que se mecen, nieve, ascuas, luciérnagas y arena según la región; los héroes respiran, saltan al andar y blanden el arma al atacar.
- Regiones de 10 etapas: Praderas, Ciénagas, Tundra helada, Desierto, Costa y Volcán. Cada una tiene sus propios enemigos y su jefe; algunos congelan, se regeneran, son anfibios o inmunes a la lava.
- Los caídos no vuelven. Avanzas por un mapa de rutas ramificadas que se cruzan (escaramuza, élite, taberna 🍺, santuario, tesoro y eventos ❓ con decisiones: altar de sangre, mercader, herrero, tahúr…) hasta el jefe de la región. Curar a fondo, evolucionar y contratar mercenarios solo se puede en las tabernas 🍺 del mapa. El mercader 🧳 vende pociones (poción, gran poción, fuerza y piedra) que se guardan en la mochila y se usan en combate con «Objeto» (gasta la acción) o en el campamento las curativas.

- Menú (☰) en combate y en el campamento: guardar, guía y salir. La partida se guarda sola en el campamento y se puede continuar desde la pantalla principal.

## Cómo jugar

Abre `index.html` en el navegador (también en el móvil). No necesita instalación.

### Instalarlo como app (GitHub Pages)

El juego es una app web instalable: con `manifest.webmanifest`, iconos (`icons/`) y un service worker (`sw.js`) que lo guarda en el móvil para jugar **sin conexión**.

1. En GitHub, en el repositorio: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, rama `main`, carpeta `/ (root)` y **Save**. Al minuto queda en `https://<usuario>.github.io/cronicas-de-acero/`. (Pages es gratis en repositorios públicos; en uno privado necesita un plan de pago).
2. Abre esa dirección en el móvil:
   - **Android (Chrome):** en la portada aparece «📲 Instalar como app» (o menú ⋮ → *Instalar aplicación*).
   - **iPhone (Safari):** botón Compartir → *Añadir a pantalla de inicio*.
3. Se abre a pantalla completa con su icono, como una app más, y funciona sin internet.

Si la dirección da error 404 justo después de activarlo, espera uno o dos minutos: GitHub tarda en publicar la primera vez. El estado se ve en la pestaña **Actions** del repositorio (tarea «pages build and deployment»).

**Actualizaciones:** cada vez que se publica una versión nueva, sube el número de `VERSION` en `sw.js` (p. ej. `cda-v42` → `cda-v43`). La app la descarga por detrás y muestra «✨ Hay una versión nueva · Actualizar». Si se olvida subir el número, la página igualmente se renueva en la siguiente apertura. Las partidas guardadas **no se pierden** al actualizar: viven en el almacenamiento del navegador, no en el archivo del juego (los cambios en el juego leen las partidas antiguas sin problema).
- **Primera partida guiada:** diez consejos cortos que salen una sola vez, justo cuando hacen falta (primer combate, terreno, mapa, campamento, taberna, primer jefe, ruinas, noche y niebla, campeones, compañeros). Se apagan con «No mostrar más consejos» o desde ☰ → Consejos (al volver a encenderlos empiezan de nuevo).
- **Toques rápidos:** con un héroe seleccionado, toca un **enemigo** y se marca en dorado la mejor casilla desde la que golpearle (terreno, cobertura, alcance) con el daño, el acierto y el crítico previstos; **otro toque sobre el enemigo** y el héroe va y ataca. **Doble toque sobre el propio héroe** (o sobre su casilla tras moverse): esperar. En la fase de ataque, tocar dos veces a un enemigo en rojo le ataca.
- **Deshacer:** tras mover a un héroe, «↶ Volver» lo devuelve a su casilla; y si ya le diste a «Esperar», aparece «↶ Deshacer» para que vuelva a moverse. No se puede deshacer si al moverse abrió un cofre, accionó una palanca o pisó una trampa.
- **Accesibilidad** en ☰: **Texto grande** (paneles, ventanas y campamento) y **modo daltónicos** (las casillas de ataque y de peligro llevan rayas además del color, y las barras de vida pasan a azul, amarillo y naranja).
- **Vibración** en el móvil (☰ para apagarla): al recibir un golpe, más fuerte con los críticos, al caer un héroe y cuando un jefe monta en cólera.
- **Velocidad de animación** en ☰: Normal, Rápida o Muy rápida (acelera movimientos, carteles y turnos enemigos).
- **Campeones:** algunos enemigos llevan rasgos, con su icono sobre la cabeza y su explicación en la ficha: 🩸 Vampírico (se cura la mitad del daño que hace), ⚡ Veloz (+2 MOV), 🛡 Blindado (mitad de daño a distancia), 💥 Explosivo (al morir hiere a los de al lado) y 👑 Capitán (+2 ATQ a los suyos a 2 casillas). Tienen +20% de vida. Las élites traen uno en las Praderas y dos después (uno con dos rasgos desde la Tundra), las ruinas uno y, desde la Tundra, a veces también los combates normales.
- **La compañía rival:** en cada partida de campaña o sin fin hay una banda rival (los Cuervos de Hierro, la Mano Negra…) con su capitán. Aparece desde las Ciénagas, como mucho una vez por región, en lugar de un combate normal o de élite, con mercenarios de las mismas clases que los héroes (+40% de oro). El capitán huye las dos primeras veces y se acuerda de todo: de quién mató, de si huyó, de cuántas veces os habéis visto. En el tercer encuentro se rinde: puede unirse a la compañía, ya evolucionado, o marcharse para siempre.
- **Charlas junto a la hoguera:** tras algunas victorias, dos héroes hablan en el campamento: frases propias de cada clase, diálogos entre parejas de clases (mago y bárbaro, clérigo y pícaro…), compañeros de armas que se dan las gracias, y quien perdió a su compañero guarda un sitio junto al fuego.
- **Compañeros de armas:** dos héroes que acaban turnos pegados en 3 batallas ganadas se hacen compañeros 🤝 (cada héroe, uno). Cuando están juntos ganan +1 DEF y +5% de crítico, y se suman a los ataques del otro (ver Ataques en pareja). Si uno cae, el otro entra en **duelo** 💔: +3 ATQ y −2 DEF hasta el final del combate. La ficha del héroe lo indica.
- Cuatro dificultades: **Fácil** (recupera un 20% de vida tras cada victoria, enemigos más débiles, más oro), **Normal** (solo te curas en tabernas, santuarios y con pociones), **Difícil** y **Pesadilla** (enemigos de más nivel y más numerosos, menos oro, curar y las pociones cuestan más, santuarios más débiles).

- Modo pruebas oculto: toca 5 veces el título para activarlo (oro, pociones, niveles, saltar de etapa, forzar lugares del mapa o eventos, ganar combates). Las partidas tocadas quedan marcadas como PRUEBA y no cuentan para desbloqueos. Para el juego final basta con poner `DEV_ENABLED=false` o borrar el bloque «MODO PRUEBAS» al final de `index.html`.
- Sonido propio generado en el navegador, sin archivos: un grupo de juglares (laúd, flauta, zanfoña, campanas, cuerno y tambor) con el «motivo de la Crónica» como firma; música distinta por región, taberna, combate, turno enemigo y jefe; efectos por arma, terreno, pociones, monedas y menús. Música y efectos se ajustan por separado en el menú ☰.
- Estética de crónica: cada partida tiene nombre de compañía (cámbialo con ↻ en la taberna inicial) y una crónica que se escribe sola, por libros (uno por región), con letras capitulares; léela en ☰ › La Crónica o al caer. Los héroes ganan apodos por sus hazañas (Rompefilas, Matagigantes, Siete Vidas, Manos Santas…), y las mejores compañías quedan en el 🏛 Salón de la Fama. El mapa de región está dibujado a tinta sobre pergamino, con rosa de los vientos.
- Aspecto de escritorio de cronista: fondo de madera a la luz de una vela, portada con las opciones en un pergamino enrollado, botones de cuero burdeos y pardo con filete dorado, paneles de cuero y un emblema propio (escudo de acero con libro, espada y pluma, y la divisa «Ferro et Calamo»: por el acero y la pluma).
- Equipo: cada héroe tiene arma, armadura y abalorio. Hay 30 piezas en 4 rangos (común, raro, épico y legendario), algunas con efectos especiales: robar vida, regenerarse, más oro o más experiencia. Se compran al mercader 🧳 (que también las compra a mitad de precio) y se ganan en emboscadas de élite, cofres y fortalezas; cada jefe guarda un objeto legendario. Lo que no se lleva puesto queda en el arsenal de la compañía, y el equipo de un héroe caído vuelve al arsenal.
- Mochila limitada: como mucho 2 de cada poción (3 si llevas un Alquimista, que carga su maletín).
- Gráficos en pixel art de alta definición, todos generados por código a partir de la ficha de aspecto de cada héroe y enemigo: 48×48 píxeles por casilla en el tablero y retratos a 96×112 (el doble de detalle). Los personajes tienen un estilo anguloso y frontal, sin formas redondas y con proporciones más adultas (cabeza más pequeña que el cuerpo y ojos estrechos): cráneo tallado con mandíbula propia de cada clase (cuadrada, alargada o afilada), cuencas en sombra, ojos con blanco y pupila, cejas fruncidas en los enemigos, nariz y pómulos con luz y sombra, y rasgos de carácter (cicatrices, barba de pocos días, trenzas con anillas, colmillos, ojos de reptil). Los cuerpos también llevan detalle: armaduras de placas con hombreras de láminas, remaches, gola y faldar; ropa con cuello en V, costuras, tahalí, remiendos y bolsa; túnicas con ribete bordado; músculos marcados y piel de animal en los bárbaros; columna y costillas en los esqueletos; botas con vuelta y cordones, y puños con nudillos o guanteletes. Cascos, capuchas, sombreros, coronas y tocados están rehechos con formas poligonales. Cada color tiene 5 tonos con sombras violáceas y luces doradas, hay líneas finas donde una pieza tapa a otra y un contorno que recorta cada figura; el terreno también se dibuja píxel a píxel (suelo de cada región, caminos enlazados, agua con orilla y zona profunda, pantano, nieve, hielo, arena y lava con bordes redondeados, y árboles, colinas y fortines con contorno). El tablero se pinta a la resolución exacta de la pantalla, sin reescalar, para que se vea nítido. Los rostros cambian con la acción: aprietan los dientes y entornan los ojos al atacar, cierran los ojos con fuerza y enseñan los dientes al recibir un golpe, y quedan con los ojos en cruz al caer (también en las escenas de ataque de cerca). Los lobos (también los de las nieves) y las máquinas de asedio (ballestas, catapultas y arietes) están redibujados con el mismo estilo anguloso. En ☰ se elige la paleta (cálida o terrosa) y el tramado (solo terreno, en todo o sin tramado).
- Zoom del mapa de batalla: pellizca con dos dedos para acercar o alejar (centrado entre los dedos), desde ver todo el ancho hasta unas 4 casillas. Con un dedo se arrastra el mapa en cualquier dirección. En ordenador, rueda del ratón o los botones + / −. El zoom salta a niveles en los que cada píxel del dibujo ocupa un número entero de píxeles de pantalla, al acercarse mucho los personajes se dibujan con el doble de detalle, la cámara sigue a quien actúa también en horizontal y el nivel de zoom se recuerda entre combates.

## Gráficos y rendimiento

En el menú, **Gráficos** tiene tres modos:
- **Auto** (por defecto): si durante un combate el móvil no llega a unos 35 fps, el juego pasa solo a modo ahorro y lo avisa.
- **Altos:** todo al máximo, siempre.
- **Ahorro:** dibuja a 30 fps, limita la resolución en pantallas muy densas y quita las partículas de ambiente, el agua y la lava animadas, el balanceo de los árboles y el halo de las antorchas.

Con la CPU simulada 6 veces más lenta y una pantalla de densidad 3, el modo alto daba 6–12 fps y el de ahorro 30 fps constantes.

## Simulador de equilibrio

`tools/simulador/` juega partidas completas con una IA sencilla (combates, mapa, tabernas, mercader y equipo), sin animaciones ni sonido, y resume los resultados: hasta dónde llega cada dificultad, en qué región cae la compañía, cuánto oro sobra y qué clases rinden más.

```
node tools/simulador/simular.js 200 facil,normal,dificil,pesadilla 3
```

Argumentos: partidas por dificultad, dificultades y páginas en paralelo. Un cuarto argumento opcional carga un archivo JS de «variante» para probar cambios de equilibrio sin tocar el juego. Necesita Playwright con Chromium. El último informe queda en `tools/simulador/informe.md`. La IA juega peor que una persona, así que sirven más las comparaciones entre versiones que los números absolutos.

## Pruebas automáticas

`tools/pruebas/` abre el juego en un Chromium sin ventana (con pantalla de móvil, 390×844) y comprueba de verdad las cosas que más se han roto o retocado: el despliegue con toques reales, los ataques en pareja (solo compañeros de armas pegados), que la escena de cerca muestre la vida real, los seis eventos de región, la huida del cabecilla, las bestias y las monturas, las heridas de Fácil, la regla contra el atasco, los talentos pospuestos, el Cetrero, la derrota, la guía, el séptimo señor, las cinco misiones, la Costa, los textos de la historia, el modo de gráficos y, al final, 24 partidas completas del simulador sin errores ni atascos. Cualquier error de JavaScript en la página hace fallar la prueba.

```
cd tools/pruebas
npm install && npx playwright install chromium
node ejecutar.js              # todas (unos 3 minutos)
node ejecutar.js pareja doma  # solo las que contengan esas palabras
```

Cada prueba es un archivo de `tools/pruebas/casos/`. En GitHub se lanzan solas en cada subida (`.github/workflows/pruebas.yml`, pestaña **Actions**).

## La Costa (región 5)

Entre el Desierto y el Volcán está la **Costa de los Naufragios** (etapas 41–50). El Volcán pasa a ser la región 6 y la campaña termina en la etapa 60.

- **Mapa:** el mar ocupa un lado del mapa, con agua profunda, bajíos y una franja de playa. Hay palmeras, niebla a menudo y su propia música.
- **La marea:** cada dos turnos sube y baja. La arena junto al agua se convierte en agua poco profunda (más lenta y peor para esquivar) y luego se seca.
- **Enemigos:**
  - **Marinero ahogado:** anfibio, con buen crítico.
  - **Tritón:** anfibio, con escudo.
  - **Arponero corsario:** ataca a 2–3 casillas.
  - **Sirena:** aparece en la segunda mitad de la región; usa magia y cura a sus aliados.
- **Jefe, el Capitán Ahogado:** anfibio y con mucho crítico. Espera en su galeón hundido. En su furia inunda el suelo junto a tus héroes y llama a dos ahogados. Guarda tres legendarios: Sable del Capitán Ahogado, Ancla del naufragio y Caracola de las mareas.
- **Historia:** el Capitán Ahogado tiene sus propias frases, su página perdida («V · El naufragio») y sus líneas para las Tierras salvajes.
- **Bestiario:** sus cinco enemigos tienen entrada propia.
- **Leyenda:** Brea, la Corsaria Libre, con su Brújula de la Corsaria.
- **Reliquia nueva:** el Barril de ron.

## Progreso de los héroes

- **Héroes y heroínas:** cada recluta es, al azar, héroe o heroína. El nombre sale de una lista masculina o femenina (28 y 28), y el aspecto y los textos le siguen. Las heroínas no tienen barba, llevan melena (con yelmo cerrado se les ven dos trenzas) y tienen rasgos más finos. Su clase va en femenino (Maga, Bárbara, Paladina, Suma sacerdotisa…), igual que la crónica («cayó herida», «la caballera»), el apodo «Brazo Hermana» y las charlas de la hoguera. La Valquiria siempre es heroína, y también lo son las leyendas Nyx, Ulfa, Brea y la Maestra Ascua. En la taberna ves ya el nombre y el aspecto de quien vas a contratar. En las partidas guardadas de antes, se deduce por el nombre.
- **Talentos:** a los niveles 5, 15, 25… cada héroe elige uno de tres talentos al azar (16 en total). Hay talentos de estadísticas (+2 ATQ, +2 DEF, +8 PV, +10 EVA, +10 crítico, +1 MOV, +1 alcance) y especiales:
  - Verdugo: más daño a enemigos heridos.
  - Sed de sangre: roba vida.
  - Represalia: contraataques más fuertes.
  - Aguante: sobrevive una vez con 1 PV.
  - Regeneración.
  - Guardián: +1 DEF a los aliados de al lado.
  - Sanador: cura más.
  - Botín: más oro.
  - Sabio: más experiencia.
- **Rasgos de carácter:** al contratar, muchos reclutas traen un rasgo que se ve antes de pagar. Los buenos encarecen al recluta y los malos lo abaratan.
  - Buenos: valiente, robusto, afortunado, avispado, leal.
  - Malos: cobarde, enfermizo, torpe, supersticioso, avaricioso, lento.

## Combate

- **Registro del combate 📜:** el botón 📜 de arriba (junto al menú) abre lo que ha pasado en **esta** batalla, turno a turno: cada golpe con su daño y la vida que le queda al objetivo, los fallos con su probabilidad de acierto, críticos, contraataques (↩), ataques en pareja (🤝), curas, habilidades, quemaduras, veneno y trampas, caídas y los avisos (eventos, refuerzos, marea…). Se vacía al empezar cada combate; lo importante de la partida sigue yendo a la Crónica.
- **IA enemiga:** cada enemigo puntúa las casillas desde las que puede atacar. Tiene en cuenta el daño esperado, si puede rematar (y prefiere rematar a quien cura o apoya: clérigos, druidas, bardos…), cebarse con el herido, la cobertura del terreno, no pisar lava ni veneno y el contraataque que va a recibir. Evita los contraataques que lo matarían si tiene otra opción. Arqueros, magos y chamanes no se quedan pegados a los héroes cuerpo a cuerpo. Cuando no llega a nadie, avanza prefiriendo bosques y colinas. En los tres primeros turnos, un enemigo que llegaría **solo** al alcance de tus héroes espera en el borde (muestra «…») a que lleguen los demás, para no ir cayendo de uno en uno. Los jefes y el cabecilla no esperan. En el simulador, la dificultad no cambia (Normal, 600 partidas: 68% pasa el primer jefe y 6% termina, frente a 69% y 5% antes); jugando a mano puede notarse algo más.
- **Despliegue:** antes del primer turno se puede recolocar a la compañía en las tres filas de abajo.
- **Ataques en pareja:** solo entre **compañeros de armas** 🤝. Si un héroe ataca con su compañero pegado a él (también en diagonal) y el compañero alcanza al enemigo desde donde está, en un 60% de los ataques se suma con medio golpe. Antes podía sumarse cualquier aliado pegado al enemigo, aunque estuviera al otro lado y no tuviera nada que ver con el atacante. Con las escenas de cerca activadas, el compañero entra en la escena para dar su golpe. En el simulador la dificultad no cambia (Normal: 67% pasa el primer jefe, igual que antes).
- **Misiones ⚑** (nuevo lugar del mapa). Cumplir el objetivo da +60% de oro y una recompensa propia:
  - Defender un fortín durante 6 turnos.
  - Rescatar a un prisionero, que se une a la compañía.
  - Cazar al cabecilla antes de que huya. Desde el turno 2 corre hacia una salida 🚪 marcada en un lateral del mapa, por la mitad de abajo y en el lado contrario a donde empieza, así que tiene que cruzar el campo cerca de tus héroes (antes huía por el borde de arriba y escapaba en 1 o 2 turnos; ahora tarda unos 4–8 si nadie le frena). Un héroe encima de la salida la tapa.
  - Derribar tres tótems.
  - Escoltar una carreta hasta el otro lado del mapa.
- **Contra el atasco:** si un combate llega al turno 15, el enemigo flaquea: no se cura y pierde 2 DEF. En el turno 20 se retiran todos menos el jefe (también los que aparezcan después), y el jefe se agota: pierde un 8% de su vida máxima cada turno. Así ningún combate se eterniza (en el simulador, 0 atascos en 400 partidas).
- **Eventos de región:** como mucho uno por región (un 22% de las escaramuzas y emboscadas al aire libre, desde la 3ª etapa de la región). Cambian las reglas de ese combate y, si se gana, dan **+50% de oro**:
  - ⛈ Praderas · Tormenta de verano: −20% de acierto a 2 casillas o más, para todos.
  - 🦟 Ciénagas · Miasma: los hechizos de curación curan la mitad.
  - 🌨 Tundra · Ventisca: −1 MOV para todos.
  - 🌪 Desierto · Tormenta de arena: el alcance máximo de los ataques a distancia baja en 1.
  - 🔥 Costa · Puerto en llamas: al empezar cada turno tuyo, tres combatientes al azar se queman (10% de su vida).
  - 🌑 Volcán · Eclipse: es de noche y los enemigos ganan +1 ATQ.
  - Cada evento se ve y se oye: lluvia con rayos y truenos, nubes de mosquitos, ventisca, arena, ascuas que suben del puerto y un sol negro en el cielo.
- **Heridas (solo en Fácil):** un héroe que cae queda herido y sale del combate. Si vuelve a caer antes de pasar por una taberna, muere. El médico de la taberna cura las heridas.

**Oro:** el botín por combate crece más despacio con las etapas (135 + 5,5 por etapa, antes 130 + 11), igual que los cofres y los tesoros de los lugares misteriosos. El equipo se encarece un 1,5% por etapa y evolucionar cuesta 250 y 550 de oro (antes 200 y 400). En las primeras etapas se cobra casi lo mismo, pero según el simulador el oro sin gastar al llegar a los jefes 3º, 4º y 5º baja a la mitad, sin que cambie cuántas partidas llegan al final.

**Ir y atacar** (tocar dos veces a un enemigo): si el héroe ya puede golpearle desde donde está, ataca sin moverse. Solo se mueve cuando hace falta para llegar, y entonces busca la mejor casilla (los que atacan a 2 casillas se quedan a 2, para no recibir contraataque).

**Talentos:** «Decidir más tarde» pospone de verdad el talento hasta la próxima vuelta al campamento. Mientras, se puede elegir cuando quieras con el botón ✨ de la compañía.

**Experiencia:** un héroe que supera en más de 5 niveles al enemigo que golpea o derrota gana menos experiencia: un 5% menos por cada nivel de más, hasta un mínimo del 20%. Así ningún héroe acapara toda la experiencia hasta niveles absurdos. Según el simulador, en Normal el 65–75% pasa el primer jefe y un 5–10% llega al final de la etapa 60. El Volcán (orcos, diablillos y gólems algo más débiles desde esta versión) sigue siendo donde más compañías caen, pero sobre todo porque llegan allí muy mermadas tras el jefe de la Costa.

## Monturas 🐎

Cada héroe tiene un 4º hueco de equipo, **Montura**. Las monturas son difíciles de conseguir: el mercader normal no las vende. Hay tres formas:

- **Mercader ambulante 🐎**: un lugar del mapa que sale en algo más de la mitad de las regiones (como mucho uno por región). Trae **una sola montura** de la región, al **doble de precio**. Si no la compras, se va y no vuelve.
- **Domar bestias salvajes 🐾**: desde la etapa 4, en un 14% de las escaramuzas y emboscadas al aire libre aparece una bestia salvaje (anillo dorado) en mitad del campo. No ataca a nadie salvo que la ataquen. Pon un héroe a su lado y pulsa **🐾 Domar**: la probabilidad va del 25% (sana) al 85% (casi muerta), con +15% para druidas y cazadores. Si falla, embiste. Si muere, se pierde, y si acaba el combate sin domarla, huye. El Caballo de las mareas y la Salamandra gigante **solo** se consiguen así.
- **El grifo**: a veces (10%) lo suelta un jefe.

| Montura | Región | Precio (ambulante: el doble) | Efecto |
|---|---|---|---|
| 🐴 Poni de montaña | Praderas, Ciénagas, Tundra | 110 | +1 MOV, las colinas le cuestan 1 |
| 🐎 Caballo de guerra | Praderas, Desierto, Costa | 190 | +1 MOV y **carga**: +30% de daño si avanza 3 casillas o más antes de atacar (no lo montan magos, brujos ni alquimistas) |
| 🦎 Lagarto de pantano | Ciénagas | 120 | Pantano y agua poco profunda a coste 1, y el pantano no le daña |
| 🐺 Huargo | Tundra, Volcán | 180 | +1 MOV, +1 ATQ, −5 EVA |
| 🐪 Camello | Desierto | 120 | +1 DEF, la arena le cuesta 1 |
| 🐎 Caballo de las mareas | Costa | solo domándolo | +1 MOV, arena y agua poco profunda a coste 1 |
| 🦎 Salamandra gigante | Volcán | solo domándola | +1 ATQ, cruza la lava a coste 1 y sin quemarse |
| 🦅 Grifo | — | no se vende | +1 MOV y vuela: todo el terreno le cuesta 1, cruza y se posa sobre el agua profunda (los muros y columnas siguen cerrando el paso) y no le dañan la lava ni el veneno. La Valquiria, que también vuela, cruza el agua igual. Lo suelta a veces un jefe (10%) |

- **Solo valen al aire libre.** En guaridas, ruinas y asedios el jinete desmonta.
- **Un golpe crítico recibido** tira al jinete de la silla hasta el final de ese combate.
- **En el tablero** el héroe aparece montado. Cada animal se dibuja con el mismo motor de pixel art que los personajes, con la misma luz, paleta y contorno: crin, riendas, silla con cincha, cascos o garras. El jinete va sentado a la altura de la silla de cada animal, con la pierna, la bota y el estribo en el costado y los colores de su ropa.
- **En las escenas de ataque cara a cara** el héroe también sale montado: el animal debajo, el jinete en la silla y la pierna por el costado. Si lo han desmontado o el combate es bajo techo, sale a pie.
- **Nombre y veteranía:** una montura que hace 4 combates seguidos con el mismo jinete recibe nombre («Trueno», «la Vieja», «Centella»…) y da +5 EVA a su jinete cuando va montado. A los 10 combates es veterana: +1 ATQ. Si se la das a otro héroe, empieza de cero con él.
- **Si el jinete cae**, la montura vuelve sola al campamento (al arsenal).
- Las monturas no salen en cofres ni como botín normal.

## Rejugabilidad: jefes, pactos y el Valle escondido

- **Jefes con variantes 👑:** cada señor de región tiene tres versiones, y en cada partida (campaña y corta) sale una al azar: la clásica o una de dos variantes con nombre propio, escolta distinta, estadísticas cambiadas y otra cólera.
  - Señor de la Guerra: el Jinete (más movimiento, lobos de escolta, cólera «¡La jauría!») o el Tirano (más vida y defensa).
  - Rey Lagarto: de la Corte de Huesos (levanta esqueletos) o el Envenenador.
  - Reina de Hielo: la Tormenta Blanca o de las Mil Lanzas.
  - Faraón: del Sol Negro o de las Arenas.
  - Capitán Ahogado: el Arponero (ataca a 2 casillas) o de las Sirenas.
  - Demonio: de las Cenizas o el Coloso.

  La ficha del jefe dice qué variante es y qué hace.
- **Señores que se recuerdan 💀:** si un señor acaba con tu compañía, la próxima vez te espera con rencor: +10% de vida y +1 ATQ por cada compañía que haya matado (hasta 3). Lo dice al empezar el combate y sale en su ficha. Cuando por fin cae, lo olvida.
- **Pactos en los altares:** tres eventos nuevos dan algo muy bueno ahora a cambio de una deuda que se cobra **dos regiones después**, al entrar en ella:
  - 💰 **El usurero del camino:** oro ahora. Luego vuelve a por un 60% más; si no pagas, te lanza a sus matones (combate de élite).
  - 🕯 **El ermitaño ciego:** una reliquia ahora. Luego pide un favor: que tu mejor héroe baje a la tumba de su hermano (combate de élite; si ganas, ese héroe sube 2 niveles), devolverle una reliquia o romper la promesa (−3 PV máx. a todos).
  - 🗿 **El altar del dios dormido:** cura total, y un héroe gana +2 ATQ y +2 DEF. Cuando el dios despierta, se los devuelves, le pagas en oro o luchas contra sus siervos (si ganas, una reliquia).

  Solo se ofrecen si queda partida para cobrarlos, y cada pacto solo una vez por partida.
- **🗝 El Valle escondido (región secreta):** para entrar hace falta una **Llave de ámbar**. Se encuentra pocas veces: en un cofre (12%), en unas ruinas (22%), tras una emboscada de élite (8%) o comprándosela al **cartógrafo ciego**, un evento raro. Con la llave, en el mapa de la siguiente región (desde la segunda) aparece una **grieta de ámbar 🗝**. Al cruzarla entras en un mapa aparte, dorado, con 3 paradas y su Guardián:
  - ⚔ **Guardianes del valle:** enemigos de **todas** las regiones mezclados, 2 niveles más que una élite y con un campeón más. +50% de oro, equipo de un nivel mejor y un 35% de reliquia.
  - ❂ **Prodigios del valle**, eventos que solo salen aquí: la fuente de ámbar (cura total o un héroe gana PV y ATQ para siempre), el relicario (eliges una de dos reliquias), un héroe dormido en el ámbar (se une gratis a tu nivel), el herrero sin sombra (eliges una pieza de equipo de un nivel mejor), las estatuas que susurran (toda la compañía sube un nivel) y el nido dorado (mucho oro… y su dueño).
  - 💎 **Tesoro de ámbar:** mucho oro, equipo mejor, pociones y casi siempre una reliquia.
  - 🕯 **Campamento perdido:** una taberna con mercenarios de 3 niveles más.
  - ☬ **El Guardián de ámbar:** combate final del valle, 4 niveles más, dos campeones y un Guardián con mucha más vida. Da el doble de oro y una reliquia segura. Al vencerlo vuelves a la región, junto a la grieta, en la misma etapa: el valle no gasta etapas.

  Hay un logro nuevo: «El valle que no sale en los mapas».
- **Reglas de los retos:** el **diario** también tiene ahora una regla fija (cambia cada día y se ve al elegir el modo), y el **semanal** tiene cuatro reglas nuevas: 🚫 Sin pociones, 🐺 Lobo solitario (un solo héroe de nivel 10 al empezar), ⚔ Acero y nada más (solo clases cuerpo a cuerpo en las tabernas) y 🗿 Tierra de gigantes (enemigos con +30% de vida y +50% de experiencia). La campaña no tiene reglas.
- **En el simulador** (Normal), con todo esto la dificultad apenas cambia: 68–69% pasa el primer jefe y 5–6% termina la campaña, igual que antes.

## Pendiente (ideas para más adelante)

- **Origen de la compañía:** elegir al empezar de dónde viene la compañía (mercenarios, exiliados, peregrinos…), con una ventaja y un inconveniente.
- **Maldiciones voluntarias:** aceptar una maldición durante la partida a cambio de más oro o mejores recompensas.

## Bestiario y Fortaleza

- **Bestiario** (en la guía): cada enemigo aparece como silueta hasta que lo derrotas. Después muestra cuántas veces lo has vencido y una línea de historia. Completarlo da un logro.
- **La Fortaleza** (pantalla de título, ⚜): cada partida da fama según lo lejos que llegues, los jefes vencidos, las misiones cumplidas y la dificultad. Con la fama se mejoran seis edificios:
  - Herrería: equipo inicial.
  - Biblioteca: reclutas iniciales con más nivel.
  - Tesorería: más oro inicial.
  - Capilla: pociones iniciales.
  - Cuartel: reclutas más baratos en el mapa.
  - Enfermería: curar más barato.

  Las mejoras se aplican a todas las partidas siguientes, salvo al reto diario y al semanal.

## Historia

La Corona de Acero se rompió en seis esquirlas, y cada una convirtió en tirano a quien la recogió: el Señor de la Guerra, el Rey Lagarto, la Reina del Hielo, el Faraón no muerto, el Capitán Ahogado y el Demonio de fuego. El Cronista, que escribe la crónica de cada compañía, encarga a la tuya reunir las esquirlas y deshacer la corona en la Forja del Volcán.

- **Intro** al empezar cada partida. La primera vez es completa; en las siguientes, el Cronista recuerda cómo acabó la compañía anterior (dónde cayó y a manos de quién), cuenta un rumor de taberna y presenta a la nueva compañía.
- **Escenas con cada jefe**, antes y después del combate. Lo que dicen cambia según lo que ya ha pasado: la primera vez, si ya mataron a una compañía anterior (y la nombran) o si ya fueron vencidos antes.
- **Una escena al entrar en cada región**, distinta la primera vez y las siguientes.
- **Páginas perdidas:** cada jefe vencido por primera vez y cada final desvelan una página del misterio (9 en total, más una secreta). Se leen en el Salón de la Fama.
- **El final cambia** las tres primeras veces que una compañía llega a la Forja, hasta desvelar quién es en realidad el Cronista. Después hay un epílogo que nombra a los héroes de la compañía y a los caídos.
- **Jefe secreto:** si la compañía derrota al Demonio de fuego sin haber perdido a ningún héroe en toda la campaña, el Cronista baja de su libro a pelear. Es un mago a distancia 1–2, inmune a la lava, y en su furia se cura y escribe dos cultistas a su lado. Derrotarlo desvela la página perdida «X · La pluma rota» y salta directamente al final libre; caer ante él no borra la victoria de la campaña («Victoria amarga»). En la guía aparece como ??? hasta que lo vences. Al terminar se elige entre cerrar la crónica (queda en el Salón con 👑) o seguir en las Tierras salvajes.
- **En el modo sin fin** (y en el diario) no hay historia, pero los jefes que vuelven en las Tierras salvajes te saludan con una frase propia: saben que ya han caído antes.
- Todas las escenas usan ilustraciones en pixel art y se pueden saltar con «Saltar».

## Modos y partidas guardadas

- **📜 Campaña:** la historia de la Corona de Acero, con escenas, jefes que hablan y un final en la etapa 60 (después se puede seguir en las Tierras salvajes).
- **⏱ Corta** (nuevo): la misma historia y las seis regiones, pero con la mitad de paradas. Cada lugar del mapa vale 2 etapas (en el mapa: 1, 3, 5, 7, 9 y el jefe en la 10), así que son unas 36 paradas en vez de 60. Para compensar, cada combate da un 60% más de oro y de experiencia. En el simulador (300 partidas en Normal) la dificultad queda igual que la campaña: pasan el primer jefe el 66% (campaña 67%) y llegan al final el 9% (campaña 6%), con 8,7 combates de media por partida frente a 14,1. No da grados de Acero; ganarla desbloquea el logro **A paso ligero**.
- **♾ Sin fin:** sin historia ni final. Las regiones no se acaban nunca y, pasada la etapa 60, en cada región nueva los enemigos ganan ataque, defensa y vida. Se guarda el récord de etapa de cada dificultad, y las partidas aparecen en el Salón de la Fama con ♾.
- **📅 Diario:** un desafío por día con la misma semilla para todos: la misma compañía, los mismos reclutas, mapas y enemigos (en Normal y sin final). Las tiradas de combate usan solo la semilla del día: los efectos visuales, el sonido y las frases tienen su propio azar, así que mirar una animación o hacer un ataque de cerca no cambia lo que sale después. Guarda la mejor etapa del día y los intentos.
- **⚒ Grados de Acero:** al ganar la campaña se desbloquea el siguiente grado (hasta Acero V), que se elige al empezar una campaña. Las reglas se suman: I, jefes con +25% de vida; II, enemigos de 1 nivel más; III, mercader un 25% más caro y santuarios más débiles; IV, los jefes montan en cólera dos veces (también al bajar del 25%); V, un enemigo más por batalla. Cada grado da +10% de oro y queda anotado en el Salón.
- **🗓 Semanal:** como el diario, pero con la semilla de la semana y una regla rara que cambia cada lunes: 🔮 Escuela de magia (solo clases mágicas en las tabernas), 🌙 Noche eterna, 👄 Cofres con dientes (la mitad de los cofres son mímicos), 💎 Héroes de cristal (−30% de vida, +3 ATQ), 👑 Temporada de campeones (dos campeones más por combate) y 💰 Fiebre del oro (doble de oro, enemigos de 1 nivel más). Guarda la mejor etapa de la semana y también se puede compartir.
- **📤 Compartir el reto diario:** al caer en el diario, un botón comparte (o copia) el resultado: fecha, regiones superadas, etapa, batallas, enemigos y caídos, con una imagen de la compañía si el móvil la acepta.
- **↺ Reiniciar la historia** (pantalla de título, hay que tocar dos veces): olvida las crónicas pasadas y la historia vuelve a empezar desde el principio.
- **📦 Copia de seguridad** (pantalla de título): guarda en un archivo `.json`, o en un código de texto que empieza por `CDA1:`, **todo** lo de ese dispositivo: las tres partidas, la Crónica, el Salón de la Fama, logros, desbloqueos, récords, grados de Acero y opciones. En otro móvil o navegador, «Abrir archivo» o «Pegar código» lo recupera (sustituye lo que hubiera, tras confirmar). Sirve también para no perder nada si se borran los datos del navegador.
- **Resumen de la partida:** al caer o al cerrar la crónica, cada héroe aparece con sus bajas, jefes derrotados, vida curada y, si cayó, en qué etapa y ante quién. Se elige un ★ MVP y se muestra el mejor golpe de toda la partida.
- **👁 El séptimo señor:** si ya has ganado la campaña en Pesadilla alguna vez, en las siguientes partidas de Pesadilla, tras el jefe final, aparece el Sin Nombre, un caballero negro que se regenera y llama a una guardia de sombras al montar en cólera. Enfrentarse a él es opcional, y caer ante él no quita la victoria. Derrotarlo da el logro «El séptimo señor».
- **Tres ranuras de guardado.** «Nueva partida» usa la primera ranura libre; si las tres están ocupadas, pregunta cuál sobrescribir. «Partidas guardadas» muestra cada ranura (compañía, modo, dificultad, etapa y fecha) para jugarla o borrarla. «Continuar» abre la partida más reciente. Una partida guardada con una versión anterior pasa sola a la ranura 1.

## Interiores

No todo se libra a campo abierto:

- **Guaridas de los jefes**: cada jefe espera en su trono, al fondo de su propia sala.
  - Señor de la Guerra: salón de tablas con mesas.
  - Rey Lagarto: templo hundido con estanques.
  - Reina del Hielo: palacio de hielo con estatuas.
  - Faraón: cámara con tabiques y sarcófagos.
  - Capitán Ahogado: la cubierta de su galeón hundido, con charcos en las bordas y barriles.
  - Demonio: forja con canales de lava.
- **★ Leyenda**: lugar raro del mapa (como mucho uno por región). Espera un héroe legendario de esa región, con historia, aspecto y abalorio propios, que llega ya evolucionado: **Bermudo el Viejo León** (caballero, Praderas), **Nyx, la Sombra del Pantano** (pícaro, Ciénagas), **Ulfa Rompehielos** (bárbara, Tundra), **Zahir, Ojo del Sol** (cazador, Desierto), **Brea, la Corsaria Libre** (pirata, Costa) y **Maestra Ascua** (maga, Volcán). Se une si le ganáis un combate de élite o si le pagáis; con la compañía llena, os deja su abalorio.
- **🏰 Ruinas**: lugar nuevo del mapa. Es una mazmorra de salas y pasillos con puertas, con el aspecto de la región. Tiene un enemigo más, da +40% de oro y siempre suelta una pieza de equipo (y a veces una reliquia). Esconde **cofres** (oro, pociones, equipo o una reliquia: termina el movimiento encima) y **trampas** ocultas que hieren e inmovilizan al héroe que las pisa. Muchas ruinas guardan además una **bóveda**: una sala cerrada por una **reja** (no se puede cruzar ni ver a través) con un **cofre del tesoro** dentro. Para abrirla hay que llegar a la **palanca**, que levanta todas las rejas y desarma las trampas que queden; el cofre del tesoro da equipo de un nivel superior, mucho oro y a veces una reliquia.
- **Asedios**: algunas emboscadas de élite (~38%) consisten en asaltar un fuerte. La muralla tiene **portones** que hay que derribar a golpes (o una brecha), un adarve para los arqueros y torres en el patio. Los portones no cuentan para la victoria.

**Línea de visión:** en interiores y asedios, muros y columnas tapan los ataques a distancia y la magia. Desde un estrado o adarve (o hacia él) se dispara por encima. El Salto del dragontino la ignora.

**Furia de los jefes:** al bajar de la mitad de vida, al empezar el turno enemigo, cada jefe monta en cólera:

| Jefe | Furia |
|---|---|
| Señor de la Guerra | +2 ATQ y llama a su guardia (un bandido y un arquero) |
| Rey Lagarto | La sala se inunda (agua poco profunda) y aparece un hombre lagarto |
| Reina del Hielo | El suelo junto a tus héroes se hiela, congela a los cercanos y se cura un 10% |
| Faraón | De los sarcófagos salen dos momias |
| Capitán Ahogado | El suelo junto a tus héroes se inunda y suben a bordo dos marineros ahogados |
| Demonio | +1 ATQ y la lava crece por la forja cada turno |

Casillas nuevas:

| Casilla | Efecto |
|---|---|
| Suelo | Neutro |
| Alfombra | +1 MOV al empezar sobre ella |
| Estrado / adarve | Coste 2, DEF +1, EVA +10, acierto +10, +1 alcance a distancia |
| Puerta | DEF +1, EVA +10 |
| Columna / mesa / sarcófago… | Infranqueable; tapa la línea de visión y quien está pegado a ella gana +10 EVA (cobertura) |
| Brasero | Infranqueable |
| Cofre | Se abre al terminar el movimiento encima (solo en ruinas) |
| Reja | Infranqueable; tapa la línea de visión hasta que se acciona la palanca |
| Palanca | Termina el movimiento encima para levantar las rejas y desarmar las trampas |
| Cofre del tesoro | Dentro de la bóveda: equipo de nivel superior, oro y quizá una reliquia |
| Muro | Infranqueable; tapa la línea de visión |

Las antorchas y braseros parpadean, la sala devuelve más eco, las ruinas y los asedios tienen su propia música, y las escenas de ataque muestran el salón, la mazmorra o la muralla.

**Noche y niebla:** algunos combates al aire libre son de noche (solo ves a los enemigos a 3 casillas de tus héroes o a los que acaban de atacar) o con niebla (los ataques a distancia pierden 1 de alcance).

## Reliquias y logros

Las **reliquias** duran toda la partida (máximo una de cada). Salen siempre de los jefes, a veces de ruinas, élites, tesoros y cofres, y de sucesos como el ermitaño del relicario, el pacto en la encrucijada o la caravana de prisioneros.

| Reliquia | Efecto | Se desbloquea con |
|---|---|---|
| 🪨 Piedra de afilar del abuelo | +1 DEF a los héroes | — |
| 🪶 Pluma de grifo | +5% de evasión | — |
| 🩹 Vendas de lino bendito | +12% de vida tras cada victoria | — |
| 🏆 Cáliz de los peregrinos | Fortines y santuarios curan el doble | — |
| 📯 Cuerno de carga | +1 MOV en el primer turno | — |
| 🚩 Estandarte capturado | +1 ATQ a los héroes | Matarreyes |
| 👁 Ojo del cazador | El primer golpe de cada combate es crítico | Centenar |
| 🧭 Brújula del saqueador | Ves las trampas y no te dañan | Explorador |
| 💰 Bolsa sin fondo | +20% de oro por victoria | Cazatesoros |
| 🦎 Escama de salamandra | Sin daño de lava ni pantano | Más allá de la furia |
| 🦷 Diente de dragón | +10% de crítico | Sin bajas |
| 🗿 Tótem del último aliento | El primer héroe que caería en cada combate aguanta con 1 PV | Los seis señores |
| 🛢 Barril de ron del naufragio | Al empezar cada combate, los héroes recuperan un 10% de vida | — |
| ⏳ Reloj de arena roto | Los enemigos empiezan con un 10% menos de vida | Tierras salvajes |

Los **logros** (28, en la pestaña «Logros» de la guía) se guardan en el dispositivo y dan premios permanentes: desbloquear reliquias, oro extra al empezar cada partida o, al completar la campaña, empezar cada partida con una reliquia al azar. Entre ellos, **Ladrón de tumbas** (abre 3 cámaras del tesoro, +50 de oro), **Hermanos de armas** (forma una pareja de compañeros, +40), **Leyenda viva** (recluta a un héroe legendario, +60), **Templado en acero** (gana la campaña en un grado de Acero, +100), **Ajuste de cuentas** (vence a la compañía rival en su tercer encuentro, +80) y un logro oculto por derrotar al jefe secreto (+100 de oro). Nuevos: **Domador** (doma 3 bestias salvajes), **Viejos amigos** (una montura veterana), **Contra viento y marea** (gana con los seis eventos de región), **Por agotamiento** (el enemigo se retira en el turno 20), **Golpe de leyenda** (100 de daño de un golpe) y el del séptimo señor.

La guía tiene una pestaña nueva, **Reglas**, que explica los lugares del mapa, las reglas del combate, los eventos de región, las monturas y los secretos.

## Equipo

Hay 108 objetos en tres huecos: arma, armadura y abalorio. Rangos: común, raro, épico y legendario (solo de jefes).

- **Armaduras por tipo:** 🧵 tela (vida y crítico), 🦌 cuero (evasión), ⛓️ malla (equilibrada) y 🛡️ placas (mucha defensa, menos evasión). Hay 2 comunes, 2 raras y 2 épicas de cada tipo.
- **Armas por tipo:** espadas, hachas, mazas, dagas, lanzas, puños, arcos y bastones, también con 2 comunes, 2 raras y 2 épicas de cada tipo.
- **Abalorios:** 14, y los puede llevar cualquier héroe.
- **Cada héroe solo lleva ciertos tipos** (en la guía, pestaña Héroes y pestaña Equipo):

| Héroe | Armadura | Armas |
|---|---|---|
| Mago, Brujo | Tela | Bastones |
| Clérigo | Tela | Mazas, Bastones |
| Alquimista | Tela | Dagas, Bastones |
| Druida | Tela, Cuero | Bastones |
| Bardo | Tela, Cuero | Espadas, Dagas |
| Cazador | Cuero | Arcos, Dagas |
| Cetrero | Cuero | Dagas |
| Pícaro | Cuero | Dagas |
| Pirata | Cuero | Espadas, Dagas |
| Monje | Cuero | Puños, Bastones |
| Ingeniero | Cuero, Malla | Mazas |
| Bárbaro | Cuero, Malla | Hachas, Mazas |
| Lancero | Malla | Lanzas |
| Samurái | Malla | Espadas |
| Valquiria | Malla, Placas | Lanzas, Espadas, Hachas |
| Espartano | Placas | Lanzas, Espadas |
| Paladín | Placas | Espadas, Mazas |
| Caballero | Placas | Espadas, Mazas, Lanzas |

- **Legendarios:** cada jefe guarda tres (el Señor de la Guerra, Matarreyes, el Hacha del Señor de la Guerra y la Lanza del Primer Acero; el Rey Lagarto, su Colmillo, la Cota y el Remo del Barquero; etc.) y suelta uno que alguien de la compañía pueda usar.
- **Botín y mercader:** se inclinan hacia lo que puede usar tu compañía. En el mercader y en el arsenal se indica quién puede llevar cada objeto.
- **Partidas antiguas:** al cargar una partida de una versión anterior, el equipo que un héroe ya no puede llevar vuelve al arsenal.

