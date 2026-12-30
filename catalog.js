/* ÁlvaroRPG catalog — edit only confirmed public information.
 * Direct release assets: add {platform:"Windows", version:"...", url:"https://github.com/.../releases/download/.../file.zip", sha256:"..."} to releases.
 * Local releases: put an approved HTML in downloads/ and set url to its relative path.
 * Never link a private repository or an unreleased test build.
 */
window.PORTFOLIO = [
  {
    id:"distrito", title:"Distrito Financiero", genre:"jrpg", status:"available", featured:true,
    image:"assets/distrito-combate.webp", images:[
      {src:"assets/distrito-combate.webp",es:"Combate por turnos",en:"Turn-based combat"},
      {src:"assets/distrito-ciudad.webp",es:"Exploración del distrito",en:"Exploring the district"},
      {src:"assets/distrito-interior.webp",es:"Interiores y terminales",en:"Interiors and terminals"},
      {src:"assets/distrito-cover.webp",es:"Portada",en:"Cover art"}
    ],
    short:{es:"Una sátira RPG sobre las finanzas y la burocracia en una ciudad pixel art.",en:"A satirical pixel-art RPG about finance and bureaucracy."},
    long:{es:"Un contrato de trabajo aparentemente corriente te lleva a recorrer una ciudad dominada por el poder financiero. Explora sus oficinas, descubre personajes singulares y enfrenta enemigos insólitos en un RPG de combate por turnos, con humor y crítica social.",en:"A seemingly ordinary job draws you into a city governed by financial power. Explore corporate offices, meet unusual characters and battle unlikely enemies in a turn-based RPG with humor and social satire."},
    details:{es:["Combate por turnos","Pixel art","Dos finales","Versión 4.0.2 · HTML"],en:["Turn-based combat","Pixel art","Two endings","Version 4.0.2 · HTML"]},
    platform:{es:"Navegador · Windows · Android",en:"Browser · Windows · Android"},
    note:{es:"Capturas de la edición remasterizada. La versión HTML 4.0.2 está disponible gratis en Google Drive.",en:"Screenshots from the remastered edition. The version 4.0.2 HTML download is available for free on Google Drive."},
    itch:"https://alvarorpg.itch.io/distrito-financiero", trailer:"https://youtu.be/3JRIhJAByaY?is=YLY3Of5ouQv8O5cW",
    releases:[{platform:"HTML · Google Drive",version:"4.0.2",url:"https://drive.google.com/uc?export=download&id=14wBzJRcY-j7pBs2H3SScWiHycHhbnQ2M"}]
  },
  {
    id:"linea",title:"Linea Sol: Arcade Racing",genre:"racing",status:"soon",featured:true,
    image:"assets/linea-titulo.webp",images:[
      {src:"assets/linea-titulo.webp",es:"Pantalla de título · 0.23.4",en:"Title screen artwork · 0.23.4"},
      {src:"assets/linea-icho.webp",es:"Colina Icho · 0.7.1",en:"Icho Hill · 0.7.1"},
      {src:"assets/linea-madriz.webp",es:"Madriz · 0.6.1",en:"Madriz · 0.6.1"},
      {src:"assets/linea-kanjo.webp",es:"Kanjō, autopista nocturna (desarrollo)",en:"Kanjō, night expressway (development)"},
      {src:"assets/linea-aokiri.webp",es:"Paso Aokiri (desarrollo)",en:"Aokiri Pass (development)"},
      {src:"assets/linea-seul.webp",es:"Seúl Namsan (desarrollo)",en:"Seoul Namsan (development)"}
    ],
    short:{es:"Carreras arcade de inspiración clásica, derrapes y circuitos de gran personalidad.",en:"Classic-inspired arcade racing, drifts and distinctive circuits."},
    long:{es:"El placer de dominar una curva, ajustar el derrape y mejorar una décima. Un juego de carreras arcade centrado en la conducción, con trazados urbanos, montañosos y costeros, y modalidades para competir o batir tus propios tiempos.",en:"The satisfaction of mastering a corner, perfecting a drift and shaving off a tenth. A driving-focused arcade racer with urban, mountain and coastal tracks, race modes and time trials."},
    details:{es:["11 circuitos","22 recorridos","8 coches","3 copas","Contrarreloj"],en:["11 circuits","22 layouts","8 cars","3 cups","Time trials"]},
    platform:{es:"PC · Windows",en:"PC · Windows"},
    note:{es:"Arte de título de la versión 0.23.4 y capturas reales de versiones anteriores. Lanzamiento comercial previsto para PC; no hay fecha confirmada.",en:"Title artwork from version 0.23.4 and actual screenshots from earlier builds. A commercial PC launch is planned; no date has been confirmed."},
    releases:[]
  },
  {
    id:"neon",title:"Calle de Neón",genre:"jrpg",status:"dev",
    image:"assets/neon-ciudad.webp",images:[
      {src:"assets/neon-ciudad.webp",es:"Exploración urbana · 0.8.4",en:"City exploration · 0.8.4"},
      {src:"assets/neon-combate.webp",es:"Combate lateral · 0.8.4",en:"Side-view battle · 0.8.4"},
      {src:"assets/neon-puerto.webp",es:"Puerto Óxido",en:"Rust Harbor"},
      {src:"assets/neon-bosque.webp",es:"Exploración del bosque",en:"Forest exploration"}
    ],
    short:{es:"Un RPG futurista de estética HD-2D con exploración y combate lateral por turnos.",en:"A futuristic HD-2D RPG with exploration and side-view turn-based combat."},
    long:{es:"Una aventura en un mundo de luces artificiales, secretos y escenarios industriales. Combina exploración, personajes y combate por turnos con una atmósfera de ciencia ficción.",en:"An adventure through artificial lights, secrets and industrial environments. Exploration, characters and turn-based battles combine in a science-fiction setting."},
    platform:{es:"PC · Android (en desarrollo)",en:"PC · Android (in development)"},
    details:{es:["Ciencia ficción","HD-2D","Combate por turnos"],en:["Science fiction","HD-2D","Turn-based combat"]},
    note:{es:"Capturas reales de las versiones de desarrollo 0.8.4 y 0.8.5.",en:"Actual screenshots from development builds 0.8.4 and 0.8.5."},
    releases:[]
  },
  {
    id:"fantasia",title:"Un poco más lejos",genre:"jrpg",status:"dev",
    image:"assets/fantasia-esclusas.webp",images:[
      {src:"assets/fantasia-esclusas.webp",es:"Las Esclusas",en:"The Locks"},
      {src:"assets/fantasia-combate.webp",es:"Combate en mazmorra",en:"Dungeon battle"}
    ],
    short:{es:"Fantasía medieval, mazmorras y aventura de inspiración JRPG clásica.",en:"Medieval fantasy, dungeons and a classic JRPG-inspired adventure."},
    long:{es:"Un viaje por un mundo de fantasía medieval con lugares por descubrir, mazmorras que explorar y combates estratégicos por turnos. Una aventura centrada en la progresión y el descubrimiento.",en:"A journey through a medieval fantasy world, with places to discover, dungeons to explore and strategic turn-based combat. An adventure focused on progression and discovery."},
    platform:{es:"En desarrollo",en:"In development"},
    details:{es:["Fantasía medieval","Mazmorras","Combate estratégico"],en:["Medieval fantasy","Dungeons","Strategic combat"]},
    note:{es:"Fotogramas del vídeo de la versión de desarrollo 0.10.0.",en:"Frames from the version 0.10.0 development video."},
    releases:[]
  },
  {
    id:"lumbre",title:"La lumbre velada",genre:"jrpg",status:"dev",
    image:"assets/lumbre-portada.webp",images:[
      {src:"assets/lumbre-portada.webp",es:"Portada conceptual de estilo Saturn europeo",en:"European Saturn-style concept cover"},
      {src:"assets/lumbre-arte.webp",es:"Arte de personajes",en:"Character artwork"}
    ],
    short:{es:"Un JRPG de fantasía oscura en desarrollo para Sega Saturn.",en:"A dark fantasy JRPG in development for Sega Saturn."},
    long:{es:"Una historia de fantasía oscura concebida con las limitaciones y el espíritu de una consola clásica. Un proyecto narrativo con identidad propia, exploración y combate por turnos.",en:"A dark fantasy story conceived with the constraints and spirit of a classic console. A narrative project with its own identity, exploration and turn-based combat."},
    platform:{es:"Sega Saturn (en desarrollo)",en:"Sega Saturn (in development)"},
    details:{es:["Fantasía oscura","JRPG clásico","Sega Saturn"],en:["Dark fantasy","Classic JRPG","Sega Saturn"]},
    note:{es:"Portada conceptual y arte de personajes; no son capturas del juego ejecutándose en Saturn.",en:"Concept cover and character art; not screenshots of the game running on Saturn."},
    releases:[]
  },
  {
    id:"raiz", title:"Distrito Financiero · Raíz", genre:"jrpg", status:"dev", featured:false,
    image:"assets/raiz-plaza.webp", images:[
      {src:"assets/raiz-plaza.webp",es:"La plaza del Distrito bajo la lluvia",en:"Rain falling on the district square"},
      {src:"assets/raiz-combate.webp",es:"Combate contra el toro, el oso y el tiburón de las finanzas",en:"A turn-based battle against a bull, a bear and a financial shark"},
      {src:"assets/raiz-mercado.webp",es:"Los terminales de la Torre Mercado tras el cierre de la sesión",en:"Trading terminals in Torre Mercado after the closing bell"}
    ],
    short:{
      es:"Te toca el 48. Para pedir un certificado, te exigen ese mismo certificado. Así empieza esta sátira en HD-2D.",
      en:"Number 48, please. You’re here to get a certificate. They want to see it first. An HD-2D satire about red tape."
    },
    long:{
      es:"Sin el anexo 14-C sellado, la Administración dice que no existes. ¿Tu respuesta? «Insistir en que existo». Esta reimaginación de Distrito Financiero te lleva de la cola de la Delegación al parqué de la Torre Mercado. Sigue las pistas de tu expediente, resuelve los puzles de las torres y enfréntate por turnos al toro alcista y al oso bajista.",
      en:"Without a stamp on form 14-C, the government says you don’t exist. Your reply? “Insist that I exist.” This reimagining of Distrito Financiero takes you from the queue at a government office to the trading floor of Torre Mercado. Follow the clues in your case file, solve puzzles across the towers and take on the bull and the bear in turn-based battles."
    },
    details:{
      es:["10 misiones","4 torres con 20 plantas en total","Combate por turnos","Plano con rutas a pie","Nuevo desenlace"],
      en:["10 missions","20 floors across 4 towers","Turn-based battles","Map with walking routes","A new ending"]
    },
    platform:{es:"Plataformas por confirmar",en:"Platforms to be confirmed"},
    note:{
      es:"Exploración de la versión 0.9.6.1 y combate de la 0.9.5. La edición web original sigue disponible en la ficha de Distrito Financiero.",
      en:"Exploration from build 0.9.6.1 and combat from 0.9.5. You can still find the original web edition under Distrito Financiero."
    },
    releases:[]
  },
  {
    id:"linea2", title:"Línea Sol 2", genre:"racing", status:"dev", featured:false,
    image:"assets/linea2-singapur.webp", images:[
      {src:"assets/linea2-singapur.webp",es:"Curva junto a las gradas de Singapur de noche",en:"A night bend by the grandstands in Singapore"},
      {src:"assets/linea2-londres.webp",es:"Asfalto mojado junto a la fuente de Londres",en:"Wet tarmac by the fountain in London"},
      {src:"assets/linea2-monaco.webp",es:"Recta de Mónaco entre palmeras a plena luz del día",en:"A palm-lined straight in Monaco in daylight"}
    ],
    short:{
      es:"De la lluvia de Londres a la noche de Singapur. ¿Prefieres apurar el agarre o salir de lado?",
      en:"From rainy London to Singapore by night, will you hold the racing line or slide through the turn?"
    },
    long:{
      es:"En Londres, una curva desemboca en la siguiente. Cruza el coche, mantén el ángulo y endereza sin rozar el muro para ganar impulso a la salida. En esta secuela de Linea Sol: Arcade Racing puedes elegir entre tres coches de derrape y tres de agarre. Sube al podio para abrir la siguiente copa o compite contra el fantasma de tu mejor vuelta.",
      en:"In London, one corner leads straight into the next. Hold your drift and straighten out without brushing the wall for a burst of speed on exit. This sequel to Linea Sol: Arcade Racing gives you three drift cars and three grip cars. Earn a podium finish to unlock the next cup or chase the ghost of your fastest lap."
    },
    details:{
      es:["12 circuitos","6 coches","4 copas","Contrarreloj con fantasma","Cambio manual opcional","9 idiomas"],
      en:["12 circuits","6 cars","4 cups","Time trials with a ghost","Optional manual shifting","9 languages"]
    },
    platform:{es:"PC · Windows (en desarrollo)",en:"PC · Windows (in development)"},
    note:{
      es:"Vistas del selector de circuitos de la versión 0.14. Descubre el primer juego de la serie en la ficha de Linea Sol: Arcade Racing para PC.",
      en:"Track previews from the circuit selection menu in build 0.14. For a look at the first game in the series, see Linea Sol: Arcade Racing for PC."
    },
    releases:[]
  }
];
