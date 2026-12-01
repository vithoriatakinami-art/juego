/* CONEXÕES DE MUNDO - Cenários culturais de fundo por país + 10 rodadas */
(function () {
  "use strict";

  var CONFIG = { totalRodadas: 10, vidasIniciais: 3, nomeJogo: "conexoes-de-mundo" };

  function criarFundoSVG(corCeu1, corCeu2, silhueta, detalhes) {
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice">' +
      '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + corCeu1 + '" stop-opacity="0.32"/>' +
      '<stop offset="100%" stop-color="' + corCeu2 + '" stop-opacity="0.55"/>' +
      '</linearGradient></defs>' +
      '<rect width="1200" height="700" fill="url(#sky)"/>' +
      silhueta + detalhes + '</svg>';
    return 'url("data:image/svg+xml;utf8,' + encodeURIComponent(svg) + '")';
  }

  var FUNDOS_PAISES = {
    "México": {
      classeBody: "bg-mexico",
      imagem: criarFundoSVG("#f472b6", "#9333ea",
        '<polygon points="160,700 320,450 480,700" fill="#581c87" opacity="0.22"/><rect x="275" y="425" width="90" height="28" fill="#581c87" opacity="0.26"/><path d="M880,700 L880,520 Q880,500 895,500 Q910,500 910,520 L910,700 M850,580 L850,545 Q850,535 860,535 Q870,535 870,545 L870,580 L880,580 M910,565 L935,565 L935,530 Q935,520 945,520 Q955,520 955,530 L955,580 L910,580" fill="#be185d" opacity="0.2"/>',
        '<circle cx="980" cy="150" r="55" fill="#f472b6" opacity="0.25"/><path d="M0,60 Q150,110 300,60 T600,60 T900,60 T1200,60" fill="none" stroke="#db2777" stroke-width="6" stroke-dasharray="18 12" opacity="0.28"/>')
    },
    "Inglaterra": {
      classeBody: "bg-inglaterra",
      imagem: criarFundoSVG("#818cf8", "#c084fc",
        '<rect x="210" y="340" width="64" height="360" fill="#1e1b4b" opacity="0.22"/><polygon points="205,340 242,250 279,340" fill="#1e1b4b" opacity="0.26"/><circle cx="242" cy="395" r="22" fill="#ffffff" opacity="0.45"/><circle cx="910" cy="490" r="135" fill="none" stroke="#4c1d95" stroke-width="10" opacity="0.2"/><line x1="910" y1="490" x2="830" y2="700" stroke="#4c1d95" stroke-width="10" opacity="0.22"/><line x1="910" y1="490" x2="990" y2="700" stroke="#4c1d95" stroke-width="10" opacity="0.22"/>',
        '<ellipse cx="560" cy="140" rx="90" ry="26" fill="#ffffff" opacity="0.4"/><ellipse cx="620" cy="150" rx="70" ry="22" fill="#ffffff" opacity="0.35"/>')
    },
    "Espanha": {
      classeBody: "bg-espanha",
      imagem: criarFundoSVG("#fb7185", "#a855f7",
        '<path d="M220,700 L235,340 L250,700 M265,700 L282,300 L299,700 M315,700 L330,340 L345,700" fill="#831843" opacity="0.22"/><path d="M760,700 L760,540 Q820,470 880,540 L880,700 M880,700 L880,540 Q940,470 1000,540 L1000,700" fill="#581c87" opacity="0.18"/>',
        '<circle cx="950" cy="160" r="65" fill="#fb7185" opacity="0.25"/>')
    },
    "Estados Unidos": {
      classeBody: "bg-eua",
      imagem: criarFundoSVG("#60a5fa", "#e879f9",
        '<rect x="130" y="420" width="75" height="280" fill="#0f172a" opacity="0.18"/><rect x="220" y="350" width="90" height="350" fill="#1e1b4b" opacity="0.22"/><polygon points="265,270 255,350 275,350" fill="#1e1b4b" opacity="0.22"/><rect x="330" y="460" width="80" height="240" fill="#0f172a" opacity="0.16"/><polygon points="890,700 915,470 955,470 980,700" fill="#4c1d95" opacity="0.24"/><rect x="880" y="400" width="14" height="80" fill="#4c1d95" opacity="0.24"/><circle cx="887" cy="390" r="14" fill="#f472b6" opacity="0.45"/>',
        '<circle cx="240" cy="140" r="6" fill="#ec4899" opacity="0.4"/><circle cx="275" cy="115" r="8" fill="#a855f7" opacity="0.4"/><circle cx="310" cy="145" r="6" fill="#f472b6" opacity="0.4"/>')
    },
    "Argentina": {
      classeBody: "bg-argentina",
      imagem: criarFundoSVG("#38bdf8", "#c084fc",
        '<polygon points="575,700 590,310 610,310 625,700" fill="#1e1b4b" opacity="0.24"/><polygon points="590,310 600,275 610,310" fill="#1e1b4b" opacity="0.28"/><rect x="170" y="510" width="130" height="190" fill="#db2777" opacity="0.18"/><rect x="300" y="480" width="120" height="220" fill="#7e22ce" opacity="0.18"/><rect x="780" y="500" width="140" height="200" fill="#be185d" opacity="0.18"/>',
        '<circle cx="220" cy="145" r="52" fill="#f9a8d4" opacity="0.3"/>')
    },
    "Canadá": {
      classeBody: "bg-canada",
      imagem: criarFundoSVG("#f472b6", "#818cf8",
        '<polygon points="80,700 320,360 560,700" fill="#3b0764" opacity="0.2"/><polygon points="320,360 265,438 300,425 320,445 345,425 375,438" fill="#ffffff" opacity="0.55"/><polygon points="620,700 890,330 1160,700" fill="#1e1b4b" opacity="0.22"/><polygon points="890,330 830,412 870,398 890,420 915,398 950,412" fill="#ffffff" opacity="0.55"/>',
        '<circle cx="180" cy="160" r="8" fill="#ffffff" opacity="0.55"/><circle cx="480" cy="120" r="10" fill="#ffffff" opacity="0.55"/><circle cx="760" cy="180" r="7" fill="#ffffff" opacity="0.55"/>')
    },
    "Chile": {
      classeBody: "bg-chile",
      imagem: criarFundoSVG("#38bdf8", "#a855f7",
        '<polygon points="0,700 260,390 520,700" fill="#1e1b4b" opacity="0.2"/><polygon points="420,700 720,340 1020,700" fill="#4c1d95" opacity="0.22"/><polygon points="720,340 660,412 780,412" fill="#ffffff" opacity="0.5"/>',
        '<polygon points="940,150 970,120 1000,150 970,180" fill="#ec4899" opacity="0.35"/>')
    },
    "Austrália": {
      classeBody: "bg-australia",
      imagem: criarFundoSVG("#f472b6", "#6366f1",
        '<path d="M180,640 Q240,460 320,640 Z" fill="#ffffff" opacity="0.55"/><path d="M270,640 Q340,420 430,640 Z" fill="#ffffff" opacity="0.65"/><path d="M380,640 Q440,490 510,640 Z" fill="#ffffff" opacity="0.5"/><path d="M0,640 Q300,610 600,640 T1200,640 L1200,700 L0,700 Z" fill="#312e81" opacity="0.24"/>',
        '<circle cx="960" cy="150" r="58" fill="#f472b6" opacity="0.28"/>')
    },
    "Peru": {
      classeBody: "bg-peru",
      imagem: criarFundoSVG("#fb7185", "#9333ea",
        '<polygon points="120,700 340,330 560,700" fill="#4c1d95" opacity="0.24"/><polygon points="480,700 760,440 1060,700" fill="#831843" opacity="0.2"/><rect x="580" y="580" width="260" height="22" fill="#581c87" opacity="0.25"/><rect x="540" y="615" width="340" height="24" fill="#581c87" opacity="0.25"/>',
        '<circle cx="930" cy="145" r="56" fill="#f472b6" opacity="0.3"/>')
    },
    "Irlanda": {
      classeBody: "bg-irlanda",
      imagem: criarFundoSVG("#34d399", "#a855f7",
        '<path d="M0,700 L0,520 Q320,420 650,550 T1200,490 L1200,700 Z" fill="#15803d" opacity="0.18"/><rect x="860" y="370" width="52" height="230" fill="#1e1b4b" opacity="0.22"/><polygon points="855,370 886,315 917,370" fill="#1e1b4b" opacity="0.26"/>',
        '<path d="M180,260 Q360,110 540,260" fill="none" stroke="#ec4899" stroke-width="10" opacity="0.25"/><path d="M195,260 Q360,130 525,260" fill="none" stroke="#a855f7" stroke-width="10" opacity="0.25"/>')
    },
    "Colômbia": {
      classeBody: "bg-colombia",
      imagem: criarFundoSVG("#f472b6", "#7e22ce",
        '<path d="M0,700 L0,500 Q280,380 580,510 T1200,450 L1200,700 Z" fill="#581c87" opacity="0.2"/><rect x="200" y="570" width="320" height="130" fill="#9d174d" opacity="0.2"/>',
        '<circle cx="940" cy="155" r="54" fill="#f9a8d4" opacity="0.32"/>')
    }
  };

  var CENARIOS = {
    "México": { classe: "scenery-mexico", icone: "💀🌼", evento: "Día de los Muertos & Mariachi", desc: "Altares de flores cempasúchil, mariachis e pirâmides maias" },
    "Inglaterra": { classe: "scenery-inglaterra", icone: "👑🎡", evento: "Trooping the Colour & Chá das 5", desc: "Guarda Real, Big Ben, London Eye e ônibus de dois andares" },
    "Espanha": { classe: "scenery-espanha", icone: "💃🍅", evento: "La Tomatina & Noite de Flamenco", desc: "Sagrada Família, violão flamenco, tapas e praças históricas" },
    "Estados Unidos": { classe: "scenery-eua", icone: "🗽🎆", evento: "4th of July & Broadway", desc: "Estátua da Liberdade, teatros iluminados e fogos de artifício" },
    "Argentina": { classe: "scenery-argentina", icone: "🧉🎶", evento: "Festival de Tango & Feria de Mataderos", desc: "Caminito colorido, roda de mate, empanadas e tango nas ruas" },
    "Canadá": { classe: "scenery-canada", icone: "🍁⛸️", evento: "Festival Winterlude & Hóquei no Gelo", desc: "Esculturas de gelo, xarope de bordo e montanhas nevadas" },
    "Chile": { classe: "scenery-argentina", icone: "🏔️🪁", evento: "Fiestas Patrias & Cueca Chilena", desc: "Cordilheira dos Andes, Deserto do Atacama e dança folclórica" },
    "Austrália": { classe: "scenery-eua", icone: "🐨🎆", evento: "Vivid Sydney & Surfe em Bondi", desc: "Ópera de Sydney iluminada, cangurus e recifes de corais" },
    "Peru": { classe: "scenery-mexico", icone: "🦙☀️", evento: "Festa do Sol (Inti Raymi) em Cusco", desc: "Cidadela de Machu Picchu, tecidos andinos e flautas de pã" },
    "Irlanda": { classe: "scenery-inglaterra", icone: "☘️🎻", evento: "St. Patrick's Day & Música Celta", desc: "Desfiles verdes, violinos folclóricos e falésias de Moher" },
    "Colômbia": { classe: "scenery-espanha", icone: "🌺☕", evento: "Feria de las Flores & Cumbia", desc: "Desfile de silleteros em Medellín, café e muralhas de Cartagena" }
  };

  var MENSAGENS_BORBOLETA = [
    "Uma borboleta foi-se a voar... menos uma vida!",
    "Ops! Uma borboleta bateu asas e partiu... menos uma vida!",
    "Cuidado! Uma borboleta voou para longe... menos uma vida!",
    "Ah não! Uma borboleta escapou do passaporte... menos uma vida!"
  ];

  var PERGUNTAS = {
    facil: [
      { pais: "México", bandeira: "🇲🇽", idioma: "espanhol", antes: "En el Día de los Muertos, la familia", depois: "flores amarillas en el altar.", dica: 'Tradução: "No Dia dos Mortos, a família coloca flores amarelas no altar."', correta: "pone", opcoesSolo: ["pone", "quita", "corta", "ponen", "pongo"], opcoesMisto: ["pone", "quita", "corta", "puts", "takes", "cuts"], explicacao: 'Em espanhol, "pone" (do verbo poner) significa coloca/põe.' },
      { pais: "Espanha", bandeira: "🇪🇸", idioma: "espanhol", antes: "Los bailarines", depois: "flamenco en la fiesta de Sevilla.", dica: 'Tradução: "Os dançarinos dançam flamenco na festa de Sevilha."', correta: "bailan", opcoesSolo: ["bailan", "cantan", "tocan", "baila", "bailamos"], opcoesMisto: ["bailan", "cantan", "tocan", "dance", "sing", "play"], explicacao: 'Em espanhol, "bailan" vem do verbo "bailar" (dançar).' },
      { pais: "Argentina", bandeira: "🇦🇷", idioma: "espanhol", antes: "En Buenos Aires, los amigos", depois: "mate en el parque.", dica: 'Tradução: "Em Buenos Aires, os amigos compartilham chimarrão no parque."', correta: "comparten", opcoesSolo: ["comparten", "compran", "guardan", "comparte", "compartimos"], opcoesMisto: ["comparten", "compran", "guardan", "share", "buy", "keep"], explicacao: 'Em espanhol, "comparten" significa compartilham.' },
      { pais: "Peru", bandeira: "🇵🇪", idioma: "espanhol", antes: "Los músicos", depois: "la flauta andina en Cusco.", dica: 'Tradução: "Os músicos tocam a flauta andina em Cusco."', correta: "tocan", opcoesSolo: ["tocan", "escuchan", "cantan", "toca", "tocamos"], opcoesMisto: ["tocan", "escuchan", "cantan", "play", "listen", "sing"], explicacao: 'Para instrumentos musicais em espanhol, usamos "tocan".' },
      { pais: "Colômbia", bandeira: "🇨🇴", idioma: "espanhol", antes: "En Medellín, la gente", depois: "la Feria de las Flores.", dica: 'Tradução: "Em Medellín, as pessoas celebram a Feira das Flores."', correta: "celebra", opcoesSolo: ["celebra", "visita", "prepara", "celebran", "celebramos"], opcoesMisto: ["celebra", "visita", "prepara", "celebrates", "visits", "prepares"], explicacao: 'Em espanhol, "la gente" pede o verbo no singular: "celebra".' },
      { pais: "Chile", bandeira: "🇨🇱", idioma: "espanhol", antes: "En el desierto de Atacama, nosotros", depois: "las estrellas.", dica: 'Tradução: "No deserto do Atacama, nós olhamos as estrelas."', correta: "miramos", opcoesSolo: ["miramos", "buscamos", "cerramos", "mira", "miran"], opcoesMisto: ["miramos", "buscamos", "cerramos", "watch", "look", "close"], explicacao: 'Em espanhol, "miramos" vem de "mirar" (olhar).' },
      { pais: "México", bandeira: "🇲🇽", idioma: "espanhol", antes: "Yo", depois: "tacos con salsa en el mercado.", dica: 'Tradução: "Eu como tacos com molho no mercado."', correta: "como", opcoesSolo: ["como", "bebo", "cocino", "come", "comemos"], opcoesMisto: ["como", "bebo", "cocino", "eat", "drink", "cook"], explicacao: 'Em espanhol, "como" significa "eu como".' },
      { pais: "Espanha", bandeira: "🇪🇸", idioma: "espanhol", antes: "El tren rápido", depois: "de Madrid a Barcelona.", dica: 'Tradução: "O trem rápido viaja de Madri a Barcelona."', correta: "viaja", opcoesSolo: ["viaja", "llega", "sale", "viajan", "viajamos"], opcoesMisto: ["viaja", "llega", "sale", "travels", "arrives", "leaves"], explicacao: 'Em espanhol, "el tren" pede "viaja".' },
      { pais: "Argentina", bandeira: "🇦🇷", idioma: "espanhol", antes: "Las casas de Caminito", depois: "muy coloridas.", dica: 'Tradução: "As casas do Caminito são muito coloridas."', correta: "son", opcoesSolo: ["son", "están", "es", "está", "somos"], opcoesMisto: ["son", "están", "es", "are", "is", "were"], explicacao: 'Para características permanentes em espanhol, usamos "son".' },
      { pais: "Peru", bandeira: "🇵🇪", idioma: "espanhol", antes: "La llama", depois: "por las montañas de Machu Picchu.", dica: 'Tradução: "A lhama caminha pelas montanhas de Machu Picchu."', correta: "camina", opcoesSolo: ["camina", "corre", "salta", "caminan", "caminamos"], opcoesMisto: ["camina", "corre", "salta", "walks", "runs", "jumps"], explicacao: 'Em espanhol, "camina" significa caminha.' },
      { pais: "Inglaterra", bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", idioma: "ingles", antes: "People", depois: "hot tea with scones in London.", dica: 'Tradução: "As pessoas bebem chá quente com bolinhos em Londres."', correta: "drink", opcoesSolo: ["drink", "eat", "cook", "drinks", "drank"], opcoesMisto: ["drink", "eat", "cook", "beben", "comen", "cocinan"], explicacao: 'Em inglês, "drink" significa beber.' },
      { pais: "Estados Unidos", bandeira: "🇺🇸", idioma: "ingles", antes: "Families watch colorful", depois: "on the 4th of July.", dica: 'Tradução: "As famílias assistem a fogos de artifício coloridos no 4 de Julho."', correta: "fireworks", opcoesSolo: ["fireworks", "parades", "lanterns", "clouds", "balloons"], opcoesMisto: ["fireworks", "parades", "lanterns", "fuegos", "desfiles", "linternas"], explicacao: 'Em inglês, "fireworks" significa fogos de artifício.' },
      { pais: "Canadá", bandeira: "🇨🇦", idioma: "ingles", antes: "Children", depois: "on the frozen canal in Ottawa.", dica: 'Tradução: "As crianças patinam no canal congelado em Ottawa."', correta: "skate", opcoesSolo: ["skate", "swim", "ski", "skated", "skates"], opcoesMisto: ["skate", "ski", "swim", "patinan", "esquían", "nadan"], explicacao: 'Em inglês, "skate" significa patinar no gelo.' },
      { pais: "Irlanda", bandeira: "🇮🇪", idioma: "ingles", antes: "Everyone wears", depois: "clothes on St. Patrick's Day.", dica: 'Tradução: "Todo mundo veste roupas verdes no Dia de São Patrício."', correta: "green", opcoesSolo: ["green", "gold", "white", "blue", "dark"], opcoesMisto: ["green", "gold", "white", "verdes", "doradas", "blancas"], explicacao: 'Em inglês, "green" significa verde.' },
      { pais: "Austrália", bandeira: "🇦🇺", idioma: "ingles", antes: "Bright lights", depois: "the Sydney Opera House at night.", dica: 'Tradução: "Luzes brilhantes iluminam a Ópera de Sydney à noite."', correta: "illuminate", opcoesSolo: ["illuminate", "paint", "cover", "illuminated", "illuminates"], opcoesMisto: ["illuminate", "paint", "cover", "iluminan", "pintan", "cubren"], explicacao: 'Em inglês, "illuminate" significa iluminam.' },
      { pais: "Inglaterra", bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", idioma: "ingles", antes: "A red", depois: "stops near Big Ben.", dica: 'Tradução: "Um ônibus vermelho para perto do Big Ben."', correta: "bus", opcoesSolo: ["bus", "train", "taxi", "boat", "plane"], opcoesMisto: ["bus", "train", "taxi", "autobús", "tren", "barco"], explicacao: 'Em inglês, "bus" significa ônibus.' },
      { pais: "Estados Unidos", bandeira: "🇺🇸", idioma: "ingles", antes: "Actors", depois: "and dance on Broadway stages.", dica: 'Tradução: "Atores cantam e dançam nos palcos da Broadway."', correta: "sing", opcoesSolo: ["sing", "speak", "read", "sings", "sang"], opcoesMisto: ["sing", "speak", "read", "cantan", "hablan", "leen"], explicacao: 'Em inglês, "sing" significa cantar.' },
      { pais: "Canadá", bandeira: "🇨🇦", idioma: "ingles", antes: "The red", depois: "leaf is on the Canadian flag.", dica: 'Tradução: "A folha de bordo vermelha está na bandeira canadense."', correta: "maple", opcoesSolo: ["maple", "pine", "oak", "palm", "apple"], opcoesMisto: ["maple", "pine", "oak", "arce", "pino", "roble"], explicacao: 'Em inglês, "maple" é a árvore bordo.' },
      { pais: "Irlanda", bandeira: "🇮🇪", idioma: "ingles", antes: "She", depois: "the violin at the Celtic festival.", dica: 'Tradução: "Ela toca violino no festival celta."', correta: "plays", opcoesSolo: ["plays", "play", "played", "hears", "holds"], opcoesMisto: ["plays", "play", "hears", "toca", "escucha", "sostiene"], explicacao: 'Com "She" no presente, o verbo ganha "s": "plays".' },
      { pais: "Austrália", bandeira: "🇦🇺", idioma: "ingles", antes: "A baby", depois: "jumps across the grass.", dica: 'Tradução: "Um filhote de canguru pula pela grama."', correta: "kangaroo", opcoesSolo: ["kangaroo", "koala", "bear", "tiger", "eagle"], opcoesMisto: ["kangaroo", "koala", "bear", "canguro", "oso", "águila"], explicacao: 'Em inglês, canguru se escreve "kangaroo".' }
    ],
    medio: [
      { pais: "Espanha", bandeira: "🇪🇸", idioma: "espanhol", antes: "En agosto, miles de personas", depois: "tomates en La Tomatina.", dica: 'Tradução: "Em agosto, milhares de pessoas lançam tomates em La Tomatina."', correta: "lanzan", opcoesSolo: ["lanzan", "recogen", "comen", "lanza", "lanzamos"], opcoesMisto: ["lanzan", "recogen", "comen", "throw", "gather", "eat"], explicacao: 'Em espanhol, "lanzan" significa atiram/lançam.' },
      { pais: "México", bandeira: "🇲🇽", idioma: "espanhol", antes: "Los mariachis", depois: "canciones tradicionales en la plaza.", dica: 'Tradução: "Os mariachis cantam canções tradicionais na praça."', correta: "cantan", opcoesSolo: ["cantan", "gritan", "escriben", "canta", "cantamos"], opcoesMisto: ["cantan", "escriben", "escuchan", "sing", "write", "listen"], explicacao: 'Em espanhol, "cantan" vem do verbo "cantar".' },
      { pais: "Argentina", bandeira: "🇦🇷", idioma: "espanhol", antes: "Una pareja", depois: "tango con mucha pasión en Caminito.", dica: 'Tradução: "Um casal dança tango com muita paixão no Caminito."', correta: "baila", opcoesSolo: ["baila", "camina", "salta", "bailan", "bailamos"], opcoesMisto: ["baila", "camina", "salta", "dances", "walks", "jumps"], explicacao: 'Em espanhol, "una pareja" pede o verbo no singular: "baila".' },
      { pais: "Chile", bandeira: "🇨🇱", idioma: "espanhol", antes: "En septiembre, los chilenos", depois: "volantines en las Fiestas Patrias.", dica: 'Tradução: "Em setembro, os chilenos empinam pipas nas Festas Pátrias."', correta: "elevan", opcoesSolo: ["elevan", "bajan", "guardan", "eleva", "elevamos"], opcoesMisto: ["elevan", "bajan", "guardan", "fly", "lower", "keep"], explicacao: 'No Chile, "elevar volantines" significa empinar pipas.' },
      { pais: "Peru", bandeira: "🇵🇪", idioma: "espanhol", antes: "Los artesanos", depois: "ponchos de lana de alpaca.", dica: 'Tradução: "Os artesãos tecem ponchos de lã de alpaca."', correta: "tejen", opcoesSolo: ["tejen", "cosen", "lavan", "teje", "tejemos"], opcoesMisto: ["tejen", "cosen", "lavan", "weave", "sew", "wash"], explicacao: 'Em espanhol, "tejen" vem do verbo "tejer" (tecer).' },
      { pais: "Colômbia", bandeira: "🇨🇴", idioma: "espanhol", antes: "Los silleteros", depois: "arreglos florales en sus espaldas.", dica: 'Tradução: "Os silleteros carregam arranjos florais nas costas."', correta: "cargan", opcoesSolo: ["cargan", "dejan", "pintan", "carga", "cargamos"], opcoesMisto: ["cargan", "dejan", "pintan", "carry", "leave", "paint"], explicacao: 'Em espanhol, "cargan" vem de "cargar" (carregar).' },
      { pais: "Espanha", bandeira: "🇪🇸", idioma: "espanhol", antes: "Nosotros", depois: "paella valenciana frente al mar.", dica: 'Tradução: "Nós pedimos paella valenciana de frente para o mar."', correta: "pedimos", opcoesSolo: ["pedimos", "servimos", "pagamos", "piden", "pido"], opcoesMisto: ["pedimos", "servimos", "pagamos", "order", "serve", "pay"], explicacao: 'Em espanhol, "pedimos" significa pedimos.' },
      { pais: "México", bandeira: "🇲🇽", idioma: "espanhol", antes: "Los visitantes", depois: "las pirámides de Teotihuacán.", dica: 'Tradução: "Os visitantes sobem as pirâmides de Teotihuacán."', correta: "suben", opcoesSolo: ["suben", "bajan", "cruzan", "sube", "subimos"], opcoesMisto: ["suben", "bajan", "cruzan", "climb", "descend", "cross"], explicacao: 'Em espanhol, "suben" vem de "subir".' },
      { pais: "Argentina", bandeira: "🇦🇷", idioma: "espanhol", antes: "El público", depois: "al final del espectáculo de tango.", dica: 'Tradução: "O público aplaude no final do espetáculo de tango."', correta: "aplaude", opcoesSolo: ["aplaude", "grita", "sale", "aplauden", "aplaudimos"], opcoesMisto: ["aplaude", "grita", "sale", "applauds", "shouts", "leaves"], explicacao: 'Em espanhol, "el público" pede "aplaude".' },
      { pais: "Chile", bandeira: "🇨🇱", idioma: "espanhol", antes: "Tú", depois: "el jugo natural de chirimoya.", dica: 'Tradução: "Você experimenta o suco natural de cherimoia."', correta: "pruebas", opcoesSolo: ["pruebas", "bebes", "compras", "prueba", "probamos"], opcoesMisto: ["pruebas", "bebes", "compras", "taste", "drink", "buy"], explicacao: 'Em espanhol, "pruebas" vem de "probar" para "tú".' },
      { pais: "Inglaterra", bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", idioma: "ingles", antes: "Tourists", depois: "the Changing of the Guard at the palace.", dica: 'Tradução: "Turistas assistem à Troca da Guarda no palácio."', correta: "watch", opcoesSolo: ["watch", "look", "see", "watched", "watches"], opcoesMisto: ["watch", "look", "see", "miran", "ven", "observan"], explicacao: 'Em inglês, "watch" é usado para assistir a uma cerimônia.' },
      { pais: "Canadá", bandeira: "🇨🇦", idioma: "ingles", antes: "Visitors", depois: "sweet maple syrup on fresh snow.", dica: 'Tradução: "Visitantes provam xarope de bordo doce na neve fresca."', correta: "taste", opcoesSolo: ["taste", "pour", "cook", "tasted", "tastes"], opcoesMisto: ["taste", "pour", "cook", "prueban", "sirven", "cocinan"], explicacao: 'Em inglês, "taste" significa provar/degustar.' },
      { pais: "Estados Unidos", bandeira: "🇺🇸", idioma: "ingles", antes: "People", depois: "with family during Thanksgiving dinner.", dica: 'Tradução: "As pessoas se reúnem com a família durante o jantar de Ação de Graças."', correta: "gather", opcoesSolo: ["gather", "travel", "leave", "gathered", "gathers"], opcoesMisto: ["gather", "travel", "leave", "se reúnen", "viajan", "salen"], explicacao: 'Em inglês, "gather" significa reunir-se.' },
      { pais: "Irlanda", bandeira: "🇮🇪", idioma: "ingles", antes: "Local bands", depois: "traditional Celtic music in Dublin.", dica: 'Tradução: "Bandas locais tocam música celta tradicional em Dublin."', correta: "perform", opcoesSolo: ["perform", "listen", "record", "performed", "performs"], opcoesMisto: ["perform", "listen", "record", "interpretan", "escuchan", "graban"], explicacao: 'Em inglês, "perform" significa apresentar música ao vivo.' },
      { pais: "Austrália", bandeira: "🇦🇺", idioma: "ingles", antes: "Surfers", depois: "big ocean waves at Bondi Beach.", dica: 'Tradução: "Surfistas pegam/surfam grandes ondas do oceano na praia de Bondi."', correta: "ride", opcoesSolo: ["ride", "swim", "dive", "rode", "rides"], opcoesMisto: ["ride", "swim", "dive", "surfean", "nadan", "bucean"], explicacao: 'Em inglês, usamos "ride waves" para surfar ondas.' },
      { pais: "Inglaterra", bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", idioma: "ingles", antes: "We", depois: "a guided tour inside the Tower of London.", dica: 'Tradução: "Nós fazemos um passeio guiado dentro da Torre de Londres."', correta: "take", opcoesSolo: ["take", "make", "give", "took", "takes"], opcoesMisto: ["take", "make", "give", "hacemos", "tomamos", "damos"], explicacao: 'Em inglês, a expressão correta é "take a tour".' },
      { pais: "Estados Unidos", bandeira: "🇺🇸", idioma: "ingles", antes: "The parade", depois: "down Fifth Avenue in New York.", dica: 'Tradução: "O desfile marcha pela Quinta Avenida em Nova York."', correta: "marches", opcoesSolo: ["marches", "march", "walks", "marched", "marching"], opcoesMisto: ["marches", "walks", "runs", "marcha", "camina", "corre"], explicacao: 'Com "The parade" no singular, usamos "marches".' },
      { pais: "Canadá", bandeira: "🇨🇦", idioma: "ingles", antes: "Artists", depois: "giant ice sculptures in February.", dica: 'Tradução: "Artistas esculpem esculturas gigantes de gelo em fevereiro."', correta: "carve", opcoesSolo: ["carve", "melt", "draw", "carved", "carves"], opcoesMisto: ["carve", "melt", "draw", "esculpen", "derriten", "dibujan"], explicacao: 'Em inglês, "carve" significa esculpir.' },
      { pais: "Irlanda", bandeira: "🇮🇪", idioma: "ingles", antes: "Travelers", depois: "the steep Cliffs of Moher.", dica: 'Tradução: "Viajantes admiram as íngremes Falésias de Moher."', correta: "admire", opcoesSolo: ["admire", "ignore", "build", "admired", "admires"], opcoesMisto: ["admire", "ignore", "build", "admiran", "ignoran", "construyen"], explicacao: 'Em inglês, "admire" significa admirar.' },
      { pais: "Austrália", bandeira: "🇦🇺", idioma: "ingles", antes: "Divers", depois: "colorful corals in the Great Barrier Reef.", dica: 'Tradução: "Mergulhadores exploram corais coloridos na Grande Barreira de Corais."', correta: "explore", opcoesSolo: ["explore", "avoid", "hide", "explored", "explores"], opcoesMisto: ["explore", "avoid", "hide", "exploran", "evitan", "esconden"], explicacao: 'Em inglês, "explore" significa explorar.' }
    ],
    dificil: [
      { pais: "México", bandeira: "🇲🇽", idioma: "espanhol", antes: "Si hubiéramos llegado antes, nosotros", depois: "el desfile completo de catrinas.", dica: 'Tradução: "Se tivéssemos chegado antes, nós teríamos visto o desfile completo de catrinas."', correta: "habríamos visto", opcoesSolo: ["habríamos visto", "hubiéramos visto", "hemos visto", "veríamos", "habíamos visto"], opcoesMisto: ["habríamos visto", "hubiéramos visto", "veríamos", "would have seen", "had seen", "would see"], explicacao: 'No condicional composto em espanhol, usamos "habríamos visto".' },
      { pais: "Espanha", bandeira: "🇪🇸", idioma: "espanhol", antes: "El guía nos pidió que no", depois: "fotos con flash dentro de la catedral.", dica: 'Tradução: "O guia nos pediu que não tirássemos fotos com flash dentro da catedral."', correta: "sacáramos", opcoesSolo: ["sacáramos", "saquemos", "sacábamos", "sacaremos", "sacaríamos"], opcoesMisto: ["sacáramos", "saquemos", "sacábamos", "took", "take", "had taken"], explicacao: 'Após "pidió que", usamos o imperfeito do subjuntivo: "sacáramos".' },
      { pais: "Argentina", bandeira: "🇦🇷", idioma: "espanhol", antes: "Aunque el bandoneón", depois: "difícil de tocar, el músico lo dominaba.", dica: 'Tradução: "Embora o bandoneón parecesse difícil de tocar, o músico o dominava."', correta: "pareciera", opcoesSolo: ["pareciera", "parece", "parecerá", "pareció", "pareciendo"], opcoesMisto: ["pareciera", "parece", "pareció", "seemed", "seems", "would seem"], explicacao: 'Com "Aunque" indicando hipótese no passado, usa-se "pareciera".' },
      { pais: "Peru", bandeira: "🇵🇪", idioma: "espanhol", antes: "Los incas construyeron Machu Picchu sin que nadie", depois: "cómo movieron las piedras.", dica: 'Tradução: "Os incas construíram Machu Picchu sem que ninguém soubesse como moveram as pedras."', correta: "supiera", opcoesSolo: ["supiera", "sabía", "sepa", "supo", "sabría"], opcoesMisto: ["supiera", "sabía", "sepa", "knew", "knows", "had known"], explicacao: 'A locução "sin que" no passado exige o subjuntivo irregular "supiera".' },
      { pais: "Colômbia", bandeira: "🇨🇴", idioma: "espanhol", antes: "El café colombiano tiene un sabor tan", depois: "que conquista a todos.", dica: 'Tradução: "O café colombiano tem um sabor tão requintado/delicioso que conquista a todos."', correta: "exquisito", opcoesSolo: ["exquisito", "extraño", "raro", "amargo", "crudo"], opcoesMisto: ["exquisito", "extraño", "delicioso", "exquisite", "strange", "weird"], explicacao: 'Falso cognato: em espanhol, "exquisito" significa delicioso/requintado.' },
      { pais: "Chile", bandeira: "🇨🇱", idioma: "espanhol", antes: "Dudábamos que la expedición", depois: "cruzar los Andes antes del invierno.", dica: 'Tradução: "Duvidávamos que a expedição conseguisse cruzar os Andes antes do inverno."', correta: "pudiera", opcoesSolo: ["pudiera", "puede", "podrá", "pudo", "podría"], opcoesMisto: ["pudiera", "puede", "pudo", "could", "can", "would"], explicacao: 'O verbo "dudar" no passado exige o subjuntivo irregular "pudiera".' },
      { pais: "Espanha", bandeira: "🇪🇸", idioma: "espanhol", antes: "En cuanto", depois: "el espectáculo flamenco, iremos a cenar tapas.", dica: 'Tradução: "Assim que terminar o espetáculo de flamenco, iremos jantar tapas."', correta: "termine", opcoesSolo: ["termine", "termina", "terminó", "terminará", "terminaba"], opcoesMisto: ["termine", "termina", "terminó", "ends", "ended", "will end"], explicacao: 'A locução "en cuanto" com ideia de futuro pede subjuntivo: "termine".' },
      { pais: "México", bandeira: "🇲🇽", idioma: "espanhol", antes: "Nos sorprendió que los artesanos", depois: "el altar en tan pocas horas.", dica: 'Tradução: "Nos surpreendeu que os artesãos fizessem o altar em tão poucas horas."', correta: "hicieran", opcoesSolo: ["hicieran", "hacían", "hagan", "hicieron", "harían"], opcoesMisto: ["hicieran", "hacían", "hicieron", "made", "make", "had made"], explicacao: 'Expressão de emoção no passado exige o subjuntivo irregular "hicieran".' },
      { pais: "Argentina", bandeira: "🇦🇷", idioma: "espanhol", antes: "Si yo", depois: "más tiempo en Patagonia, visitaría los glaciares.", dica: 'Tradução: "Se eu tivesse mais tempo na Patagônia, visitaria as geleiras."', correta: "tuviera", opcoesSolo: ["tuviera", "tengo", "tendré", "tuve", "tendría"], opcoesMisto: ["tuviera", "tengo", "tuve", "had", "have", "would have"], explicacao: 'Na oração hipotética ("Si yo..."), usa-se o subjuntivo "tuviera".' },
      { pais: "Peru", bandeira: "🇵🇪", idioma: "espanhol", antes: "Es imprescindible que los turistas", depois: "agua para evitar el mal de altura.", dica: 'Tradução: "É imprescindível que os turistas bebam água para evitar o mal de altitude."', correta: "beban", opcoesSolo: ["beban", "beben", "bebieron", "beberán", "bebían"], opcoesMisto: ["beban", "beben", "bebieron", "drink", "drank", "will drink"], explicacao: 'Após "Es imprescindible que", usa-se o presente do subjuntivo: "beban".' },
      { pais: "Inglaterra", bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", idioma: "ingles", antes: "Had we known about the royal parade, we", depois: "our tickets months ago.", dica: 'Tradução: "Se soubéssemos do desfile real, teríamos reservado nossos ingressos meses atrás."', correta: "would have booked", opcoesSolo: ["would have booked", "had booked", "would book", "have booked", "will have booked"], opcoesMisto: ["would have booked", "had booked", "would book", "habríamos reservado", "hubiéramos reservado", "reservaríamos"], explicacao: 'A inversão "Had we known..." exige "would have booked".' },
      { pais: "Estados Unidos", bandeira: "🇺🇸", idioma: "ingles", antes: "I felt so", depois: "when I mispronounced the Broadway actor's name.", dica: 'Tradução: "Eu me senti tão envergonhado quando pronunciei errado o nome do ator da Broadway."', correta: "embarrassed", opcoesSolo: ["embarrassed", "ashamed", "awkward", "embarrassing", "pregnant"], opcoesMisto: ["embarrassed", "ashamed", "embarrassing", "avergonzado", "embarazada", "incómodo"], explicacao: 'Falso cognato: "embarrassed" significa envergonhado.' },
      { pais: "Canadá", bandeira: "🇨🇦", idioma: "ingles", antes: "The winter festival was", depois: "due to an unexpected snowstorm.", dica: 'Tradução: "O festival de inverno foi adiado devido a uma tempestade de neve inesperada."', correta: "put off", opcoesSolo: ["put off", "put out", "set off", "called off", "held on"], opcoesMisto: ["put off", "called off", "set off", "pospuesto", "cancelado", "iniciado"], explicacao: 'O phrasal verb "put off" significa adiar.' },
      { pais: "Irlanda", bandeira: "🇮🇪", idioma: "ingles", antes: "By the time we reached Dublin, the parade", depois: "already.", dica: 'Tradução: "Quando chegamos a Dublin, o desfile já tinha começado."', correta: "had started", opcoesSolo: ["had started", "has started", "started", "was starting", "would start"], opcoesMisto: ["had started", "has started", "started", "había empezado", "ha empezado", "empezó"], explicacao: 'Ação anterior a outra no passado pede o Past Perfect: "had started".' },
      { pais: "Austrália", bandeira: "🇦🇺", idioma: "ingles", antes: "Tourists are strictly advised to", depois: "the safety flags at Bondi Beach.", dica: 'Tradução: "Os turistas são estritamente aconselhados a cumprir/respeitar as bandeiras de segurança em Bondi Beach."', correta: "abide by", opcoesSolo: ["abide by", "abide in", "rely on", "give up", "look after"], opcoesMisto: ["abide by", "rely on", "look after", "cumplir con", "confiar en", "cuidar de"], explicacao: 'A expressão "abide by" significa obedecer ou seguir regras.' },
      { pais: "Inglaterra", bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", idioma: "ingles", antes: "Not only", depois: "London have historic palaces, but also modern galleries.", dica: 'Tradução: "Londres não apenas tem palácios históricos, mas também galerias modernas."', correta: "does", opcoesSolo: ["does", "do", "is", "has", "did"], opcoesMisto: ["does", "has", "is", "tiene", "es", "hace"], explicacao: 'Inversão após "Not only": "Not only does London have...".' },
      { pais: "Estados Unidos", bandeira: "🇺🇸", idioma: "ingles", antes: "She", depois: "up the opportunity to perform at Carnegie Hall.", dica: 'Tradução: "Ela deixou passar a oportunidade de se apresentar no Carnegie Hall."', correta: "passed", opcoesSolo: ["passed", "gave", "took", "turned", "made"], opcoesMisto: ["passed", "gave", "turned", "dejó pasar", "aprovechó", "rechazó"], explicacao: 'O phrasal verb "pass up" significa deixar passar uma oportunidade.' },
      { pais: "Canadá", bandeira: "🇨🇦", idioma: "ingles", antes: "We", depois: "at dawn to catch the first ferry to Vancouver Island.", dica: 'Tradução: "Nós partimos ao amanhecer para pegar a primeira balsa para a Ilha de Vancouver."', correta: "set off", opcoesSolo: ["set off", "set up", "put on", "gave in", "called on"], opcoesMisto: ["set off", "set up", "put on", "partimos", "armamos", "pusimos"], explicacao: 'O phrasal verb "set off" significa iniciar viagem ou partir.' },
      { pais: "Irlanda", bandeira: "🇮🇪", idioma: "ingles", antes: "Scarcely", depois: "the Celtic concert begun when it started to rain.", dica: 'Tradução: "Mal havia começado o concerto celta quando começou a chover."', correta: "had", opcoesSolo: ["had", "has", "was", "did", "would"], opcoesMisto: ["had", "has", "was", "había", "ha", "estaba"], explicacao: '"Scarcely" no início pede inversão no Past Perfect: "Scarcely had...".' },
      { pais: "Austrália", bandeira: "🇦🇺", idioma: "ingles", antes: "The indigenous guide", depois: "the ancient rock paintings to the visitors.", dica: 'Tradução: "O guia indígena apontou/mostrou as antigas pinturas rupestres aos visitantes."', correta: "pointed out", opcoesSolo: ["pointed out", "pointed at", "looked up", "made out", "brought up"], opcoesMisto: ["pointed out", "looked up", "made out", "señaló", "buscó", "distinguió"], explicacao: 'O phrasal verb "point out" significa indicar ou apontar.' }
    ]
  };

  function inicializarJogo() {
    var estado = { modoIdioma: "misto", nivel: "facil", perguntasDaPartida: [], rodadaAtual: 0, pontos: 0, vidas: CONFIG.vidasIniciais, idiomaSelecionado: null, palavraSelecionada: null, rodadaRespondida: false, inicioEmMs: null, finalizado: false, toastTimer: null };

    var els = {
      startScreen: document.getElementById("start-screen"),
      gameScreen: document.getElementById("game-screen"),
      roundDisplay: document.getElementById("round-display"),
      totalRounds: document.getElementById("total-rounds"),
      scoreDisplay: document.getElementById("score-display"),
      butterflies: document.getElementById("butterflies"),
      destinationCard: document.getElementById("destination-card"),
      countryFlag: document.getElementById("country-flag"),
      countryLandmark: document.getElementById("country-landmark"),
      countryName: document.getElementById("country-name"),
      countryScenery: document.getElementById("country-scenery"),
      levelBadge: document.getElementById("level-badge"),
      stepHint: document.getElementById("step-hint"),
      sentenceText: document.getElementById("sentence-text"),
      sentenceClue: document.getElementById("sentence-clue"),
      wordOptions: document.getElementById("word-options"),
      feedbackBox: document.getElementById("feedback-box"),
      feedbackTitle: document.getElementById("feedback-title"),
      feedbackReason: document.getElementById("feedback-reason"),
      nextRound: document.getElementById("next-round"),
      restart: document.getElementById("restart"),
      lifeToast: document.getElementById("life-toast"),
      lifeToastText: document.getElementById("life-toast-text"),
      result: document.getElementById("result"),
      resultIcon: document.getElementById("result-icon"),
      resultTitle: document.getElementById("result-title"),
      resultText: document.getElementById("result-text"),
      playAgain: document.getElementById("play-again")
    };

    window.parent.postMessage({ type: "vrgame:ready" }, "*");

    function aplicarFundoDoPais(pais) {
      var fundo = pais ? FUNDOS_PAISES[pais] : null;
      document.body.className = "";
      if (fundo) {
        document.body.classList.add("has-country-bg", fundo.classeBody);
        document.body.style.backgroundImage = fundo.imagem;
      } else {
        document.body.style.backgroundImage = "";
      }
    }

    function embaralhar(lista) {
      var copia = lista.slice();
      for (var i = copia.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = copia[i];
        copia[i] = copia[j];
        copia[j] = temp;
      }
      return copia;
    }

    function formatarTempo(ms) { return (ms / 1000).toFixed(1).replace(".", ",") + "s"; }

    function atualizarVidas() {
      var texto = "";
      for (var i = 0; i < CONFIG.vidasIniciais; i++) texto += i < estado.vidas ? "🦋" : "⚪";
      if (els.butterflies) els.butterflies.textContent = texto;
    }

    function mostrarAvisoBorboleta() {
      if (!els.lifeToast || !els.lifeToastText) return;
      if (estado.toastTimer) window.clearTimeout(estado.toastTimer);
      var idx = Math.floor(Math.random() * MENSAGENS_BORBOLETA.length);
      var vidasRestantes = estado.vidas > 0 ? " (Restam " + estado.vidas + (estado.vidas === 1 ? " borboleta)" : " borboletas)") : " (Suas borboletas acabaram!)";
      els.lifeToastText.textContent = MENSAGENS_BORBOLETA[idx] + vidasRestantes;
      els.lifeToast.hidden = false;
      estado.toastTimer = window.setTimeout(function () { els.lifeToast.hidden = true; }, 3400);
    }

    function nomeDoNivel(nivel) { return nivel === "medio" ? "Médio" : nivel === "dificil" ? "Difícil" : "Fácil"; }

    function escolherModoIdioma(modo) {
      estado.modoIdioma = modo;
      document.querySelectorAll(".btn-choice").forEach(function (btn) {
        btn.classList.toggle("selected", btn.dataset.mode === modo);
      });
    }

    function iniciarJogo(nivel) {
      estado.nivel = nivel;
      estado.rodadaAtual = 0;
      estado.pontos = 0;
      estado.vidas = CONFIG.vidasIniciais;
      estado.finalizado = false;
      estado.inicioEmMs = Date.now();

      var bancoNivel = PERGUNTAS[nivel] || PERGUNTAS.facil;
      var filtradas = estado.modoIdioma === "ingles" ? bancoNivel.filter(function (q) { return q.idioma === "ingles"; })
        : estado.modoIdioma === "espanhol" ? bancoNivel.filter(function (q) { return q.idioma === "espanhol"; })
        : bancoNivel.slice();

      estado.perguntasDaPartida = embaralhar(filtradas).slice(0, CONFIG.totalRodadas);
      els.totalRounds.textContent = String(estado.perguntasDaPartida.length);
      els.scoreDisplay.textContent = "0";
      els.levelBadge.textContent = nomeDoNivel(nivel);
      atualizarVidas();

      els.startScreen.hidden = true;
      els.gameScreen.hidden = false;
      els.result.hidden = true;

      carregarRodada();
      reportHeight();
    }

    function carregarRodada() {
      var questao = estado.perguntasDaPartida[estado.rodadaAtual];
      var cenario = CENARIOS[questao.pais] || { classe: "scenery-mexico", icone: "🗺️", evento: "Cultura Local", desc: "Pontos turísticos e tradições" };

      aplicarFundoDoPais(questao.pais);

      estado.idiomaSelecionado = null;
      estado.palavraSelecionada = null;
      estado.rodadaRespondida = false;

      els.roundDisplay.textContent = String(estado.rodadaAtual + 1);
      els.countryFlag.textContent = questao.bandeira;
      if (els.countryLandmark) els.countryLandmark.textContent = cenario.icone;
      els.countryName.textContent = questao.pais + " • " + cenario.evento;
      if (els.countryScenery) els.countryScenery.textContent = cenario.desc;
      if (els.destinationCard) els.destinationCard.className = "destination-card " + cenario.classe;

      els.stepHint.textContent = "Passo 1: Escolha o idioma falado neste destino.";
      els.sentenceClue.textContent = questao.dica;
      els.sentenceText.innerHTML = questao.antes + ' <span id="blank-slot" class="blank-slot" tabindex="0" aria-label="Espaço vazio da frase">______</span> ' + questao.depois;

      configurarEspacoVazio();

      document.querySelectorAll(".btn-lang").forEach(function (btn) {
        btn.classList.remove("selected");
        btn.disabled = false;
      });

      var listaOpcoes = estado.modoIdioma === "misto" ? questao.opcoesMisto : questao.opcoesSolo;
      var opcoesEmbaralhadas = embaralhar(listaOpcoes);

      els.wordOptions.innerHTML = "";
      opcoesEmbaralhadas.forEach(function (palavra) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "word-chip";
        chip.textContent = palavra;
        chip.draggable = true;
        chip.dataset.word = palavra;
        chip.addEventListener("click", function () { selecionarPalavra(palavra); });
        chip.addEventListener("dragstart", function (event) {
          if (estado.rodadaRespondida) { event.preventDefault(); return; }
          event.dataTransfer.setData("text/plain", palavra);
        });
        els.wordOptions.appendChild(chip);
      });

      els.feedbackBox.hidden = true;
      els.feedbackBox.className = "feedback-box";
      reportHeight();
    }

    function configurarEspacoVazio() {
      var slot = document.getElementById("blank-slot");
      if (!slot) return;
      slot.addEventListener("dragover", function (e) { if (!estado.rodadaRespondida) { e.preventDefault(); slot.classList.add("drag-over"); } });
      slot.addEventListener("dragleave", function () { slot.classList.remove("drag-over"); });
      slot.addEventListener("drop", function (e) {
        e.preventDefault();
        slot.classList.remove("drag-over");
        if (estado.rodadaRespondida) return;
        var palavra = e.dataTransfer.getData("text/plain");
        if (palavra) selecionarPalavra(palavra);
      });
    }

    function selecionarIdioma(idioma) {
      if (estado.rodadaRespondida) return;
      estado.idiomaSelecionado = idioma;
      document.querySelectorAll(".btn-lang").forEach(function (btn) {
        btn.classList.toggle("selected", btn.dataset.lang === idioma);
      });
      if (!estado.palavraSelecionada) els.stepHint.textContent = "Passo 2: Agora arraste ou toque na palavra certa!";
      else verificarResposta();
    }

    function selecionarPalavra(palavra) {
      if (estado.rodadaRespondida) return;
      estado.palavraSelecionada = palavra;
      var slot = document.getElementById("blank-slot");
      if (slot) { slot.textContent = palavra; slot.classList.add("filled"); }
      els.wordOptions.querySelectorAll(".word-chip").forEach(function (chip) {
        chip.classList.toggle("selected", chip.dataset.word === palavra);
      });
      if (!estado.idiomaSelecionado) els.stepHint.textContent = "Falta escolher o idioma lá em cima (Inglês ou Espanhol)!";
      else verificarResposta();
    }

    function verificarResposta() {
      estado.rodadaRespondida = true;
      var questao = estado.perguntasDaPartida[estado.rodadaAtual];
      var idiomaCerto = estado.idiomaSelecionado === questao.idioma;
      var palavraCerta = estado.palavraSelecionada === questao.correta;

      document.querySelectorAll(".btn-lang, .word-chip").forEach(function (el) { el.disabled = true; });
      els.feedbackBox.hidden = false;

      if (idiomaCerto && palavraCerta) {
        estado.pontos += 1;
        els.scoreDisplay.textContent = String(estado.pontos);
        els.feedbackBox.classList.add("is-correct");
        els.feedbackTitle.textContent = "✅ Muito bem! Você acertou o destino e a palavra!";
        els.feedbackReason.textContent = questao.explicacao;
      } else {
        estado.vidas -= 1;
        atualizarVidas();
        mostrarAvisoBorboleta();
        els.feedbackBox.classList.add("is-wrong");
        var motivoErro = !idiomaCerto && !palavraCerta ? "O idioma correto era " + (questao.idioma === "ingles" ? "Inglês" : "Espanhol") + ' e a palavra certa era "' + questao.correta + '". '
          : !idiomaCerto ? "Você acertou a palavra, mas em " + questao.pais + " se fala " + (questao.idioma === "ingles" ? "Inglês" : "Espanhol") + "! "
          : 'O idioma está certo, mas a palavra correta era "' + questao.correta + '". ';
        els.feedbackTitle.textContent = "🦋 Uma borboleta foi-se a voar... menos uma vida!";
        els.feedbackReason.textContent = motivoErro + questao.explicacao;
      }

      els.nextRound.textContent = (estado.vidas <= 0 || estado.rodadaAtual + 1 >= estado.perguntasDaPartida.length) ? "Ver resultado da viagem 🏁" : "Próximo destino ✈️";
      reportHeight();
    }

    function avancarRodada() {
      if (estado.vidas <= 0) { finalizarJogo(false); return; }
      estado.rodadaAtual += 1;
      if (estado.rodadaAtual >= estado.perguntasDaPartida.length) { finalizarJogo(true); return; }
      carregarRodada();
    }

    function finalizarJogo(completou) {
      estado.finalizado = true;
      var tempoEmMs = estado.inicioEmMs ? Date.now() - estado.inicioEmMs : 0;
      var maximo = estado.perguntasDaPartida.length;
      els.result.hidden = false;

      if (completou) {
        els.resultIcon.textContent = "🏆🦋";
        els.resultTitle.textContent = "Viagem concluída!";
        els.resultText.textContent = "Você acertou " + estado.pontos + " de " + maximo + " destinos no nível " + nomeDoNivel(estado.nivel) + " em " + formatarTempo(tempoEmMs) + "!";
      } else {
        els.resultIcon.textContent = "🦋";
        els.resultTitle.textContent = "Suas borboletas voaram!";
        els.resultText.textContent = "Você fez " + estado.pontos + " pontos antes de perder as 3 vidas. Que tal tentar de novo?";
      }

      window.parent.postMessage({ type: "vrgame:finish", score: estado.pontos, maxScore: maximo, timeMs: tempoEmMs, detail: { jogo: CONFIG.nomeJogo, nivel: estado.nivel, idioma: estado.modoIdioma } }, "*");
      reportHeight();
    }

    function voltarAoInicio() {
      estado.finalizado = false;
      estado.rodadaAtual = 0;
      estado.pontos = 0;
      estado.vidas = CONFIG.vidasIniciais;
      aplicarFundoDoPais(null);
      if (els.lifeToast) els.lifeToast.hidden = true;
      els.roundDisplay.textContent = "0";
      els.scoreDisplay.textContent = "0";
      atualizarVidas();
      els.result.hidden = true;
      els.gameScreen.hidden = true;
      els.startScreen.hidden = false;
      reportHeight();
    }

    function applyTheme(theme) { if (theme === "dark" || theme === "light") document.documentElement.dataset.theme = theme; }

    function preferredTheme() {
      try { var q = new URLSearchParams(window.location.search).get("theme"); if (q === "dark" || q === "light") return q; } catch (e) {}
      try { var s = window.localStorage.getItem("theme"); if (s === "dark" || s === "light") return s; } catch (e) {}
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    var lastHeight = 0;
    function reportHeight() {
      var height = Math.ceil(document.body.getBoundingClientRect().height);
      if (Math.abs(height - lastHeight) < 4) return;
      lastHeight = height;
      window.parent.postMessage({ type: "vrgame:resize", height: height }, "*");
    }

    window.addEventListener("message", function (e) {
      if (!e.data) return;
      if (e.data.type === "vrgame:theme") applyTheme(e.data.theme);
      if (e.data.type === "vrgame:fullscreen") document.documentElement.classList.toggle("is-fullscreen", Boolean(e.data.fullscreen));
    });

    document.querySelectorAll(".btn-choice").forEach(function (btn) { btn.addEventListener("click", function () { escolherModoIdioma(btn.dataset.mode); }); });
    document.querySelectorAll(".btn-level").forEach(function (btn) { btn.addEventListener("click", function () { iniciarJogo(btn.dataset.level); }); });
    document.querySelectorAll(".btn-lang").forEach(function (btn) { btn.addEventListener("click", function () { selecionarIdioma(btn.dataset.lang); }); });

    if (els.nextRound) els.nextRound.addEventListener("click", avancarRodada);
    if (els.restart) els.restart.addEventListener("click", voltarAoInicio);
    if (els.playAgain) els.playAgain.addEventListener("click", voltarAoInicio);

    applyTheme(preferredTheme());
    if (window.self === window.top) document.documentElement.classList.add("is-standalone");
    window.addEventListener("storage", function (e) { if (e.key === "theme") applyTheme(e.newValue); });
    window.addEventListener("resize", reportHeight);
    if ("ResizeObserver" in window) new ResizeObserver(reportHeight).observe(document.body);
    window.requestAnimationFrame(reportHeight);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inicializarJogo);
  else inicializarJogo();
})();