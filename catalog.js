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
  }
];
