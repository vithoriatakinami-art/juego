/*
 * CONEXÕES DE MUNDO
 * Jogo educacional de Inglês e Espanhol com cenários culturais, eventos e viagem.
 */
(function () {
  "use strict";

  var CONFIG = {
    totalRodadas: 10,
    vidasIniciais: 3,
    nomeJogo: "conexoes-de-mundo",
  };

  // Cenários culturais, eventos típicos e monumentos de cada país
  var CENARIOS = {
    "México": {
      classe: "scenery-mexico",
      icone: "💀🌼",
      evento: "Día de los Muertos & Mariachi",
      desc: "Altares de flores cempasúchil, mariachis e pirâmides maias",
    },
    "Inglaterra": {
      classe: "scenery-inglaterra",
      icone: "👑🎡",
      evento: "Trooping the Colour & Chá das 5",
      desc: "Guarda Real, Big Ben, London Eye e ônibus de dois andares",
    },
    "Espanha": {
      classe: "scenery-espanha",
      icone: "💃🍅",
      evento: "La Tomatina & Noite de Flamenco",
      desc: "Sagrada Família, violão flamenco, tapas e praças históricas",
    },
    "Estados Unidos": {
      classe: "scenery-eua",
      icone: "🗽🎆",
      evento: "4th of July & Broadway",
      desc: "Estátua da Liberdade, teatros iluminados e fogos de artifício",
    },
    "Argentina": {
      classe: "scenery-argentina",
      icone: "🧉🎶",
      evento: "Festival de Tango & Feria de Mataderos",
      desc: "Caminito colorido, roda de mate, empanadas e tango nas ruas",
    },
    "Canadá": {
      classe: "scenery-canada",
      icone: "🍁⛸️",
      evento: "Festival Winterlude & Hóquei no Gelo",
      desc: "Esculturas de gelo, xarope de bordo e montanhas nevadas",
    },
    "Chile": {
      classe: "scenery-argentina",
      icone: "🏔️🪁",
      evento: "Fiestas Patrias & Cueca Chilena",
      desc: "Cordilheira dos Andes, Deserto do Atacama e dança folclórica",
    },
    "Austrália": {
      classe: "scenery-eua",
      icone: "🐨🎆",
      evento: "Vivid Sydney & Surfe em Bondi",
      desc: "Ópera de Sydney iluminada, cangurus e recifes de corais",
    },
    "Peru": {
      classe: "scenery-mexico",
      icone: "🦙☀️",
      evento: "Festa do Sol (Inti Raymi) em Cusco",
      desc: "Cidadela de Machu Picchu, tecidos andinos e flautas de pã",
    },
    "Irlanda": {
      classe: "scenery-inglaterra",
      icone: "☘️🎻",
      evento: "St. Patrick's Day & Música Celta",
      desc: "Desfiles verdes, violinos folclóricos e falésias de Moher",
    },
    "Colômbia": {
      classe: "scenery-espanha",
      icone: "🌺☕",
      evento: "Feria de las Flores & Cumbia",
      desc: "Desfile de silleteros em Medellín, café e muralhas de Cartagena",
    },
  };

  // Mensagens temporárias quando perde uma borboleta
  var MENSAGENS_BORBOLETA = [
    "Uma borboleta foi-se a voar... menos uma vida!",
    "Ops! Uma borboleta bateu asas e partiu... menos uma vida!",
    "Cuidado! Uma borboleta voou para longe... menos uma vida!",
    "Ah não! Uma borboleta escapou do passaporte... menos uma vida!",
  ];

  // Banco de perguntas (10 fáceis, 10 médias e 10 difíceis avançadas)
  var PERGUNTAS = {
    facil: [
      {
        pais: "México",
        bandeira: "🇲🇽",
        idioma: "espanhol",
        antes: "En el Día de los Muertos, la familia",
        depois: "flores amarillas en el altar.",
        dica: 'Tradução: "No Dia dos Mortos, a família coloca flores amarelas no altar."',
        correta: "pone",
        opcoesSolo: ["pone", "quita", "corta", "ponen", "pongo"],
        opcoesMisto: ["pone", "quita", "corta", "puts", "takes", "cuts"],
        explicacao: 'Em espanhol, "pone" (do verbo poner) significa coloca/põe.',
      },
      {
        pais: "Inglaterra",
        bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
        idioma: "ingles",
        antes: "People",
        depois: "hot tea with scones in London.",
        dica: 'Tradução: "As pessoas bebem chá quente com bolinhos em Londres."',
        correta: "drink",
        opcoesSolo: ["drink", "eat", "cook", "drinks", "drank"],
        opcoesMisto: ["drink", "eat", "cook", "beben", "comen", "cocinan"],
        explicacao: 'Em inglês, "drink" significa beber (tradição do chá das cinco na Inglaterra).',
      },
      {
        pais: "Espanha",
        bandeira: "🇪🇸",
        idioma: "espanhol",
        antes: "Los bailarines",
        depois: "flamenco en la fiesta de Sevilla.",
        dica: 'Tradução: "Os dançarinos dançam flamenco na festa de Sevilha."',
        correta: "bailan",
        opcoesSolo: ["bailan", "cantan", "tocan", "baila", "bailamos"],
        opcoesMisto: ["bailan", "cantan", "tocan", "dance", "sing", "play"],
        explicacao: 'Em espanhol, "bailan" vem do verbo "bailar" (dançar).',
      },
      {
        pais: "Estados Unidos",
        bandeira: "🇺🇸",
        idioma: "ingles",
        antes: "Families watch colorful",
        depois: "on the 4th of July.",
        dica: 'Tradução: "As famílias assistem a fogos de artifício coloridos no 4 de Julho."',
        correta: "fireworks",
        opcoesSolo: ["fireworks", "parades", "lanterns", "clouds", "balloons"],
        opcoesMisto: ["fireworks", "parades", "lanterns", "fuegos", "desfiles", "linternas"],
        explicacao: 'Em inglês, "fireworks" significa fogos de artifício.',
      },
      {
        pais: "Argentina",
        bandeira: "🇦🇷",
        idioma: "espanhol",
        antes: "En Buenos Aires, los amigos",
        depois: "mate en el parque.",
        dica: 'Tradução: "Em Buenos Aires, os amigos compartilham chimarrão no parque."',
        correta: "comparten",
        opcoesSolo: ["comparten", "compran", "guardan", "comparte", "compartimos"],
        opcoesMisto: ["comparten", "compran", "guardan", "share", "buy", "keep"],
        explicacao: 'Em espanhol, "comparten" significa compartilham (costume típico da roda de mate).',
      },
      {
        pais: "Canadá",
        bandeira: "🇨🇦",
        idioma: "ingles",
        antes: "Children",
        depois: "on the frozen canal in Ottawa.",
        dica: 'Tradução: "As crianças patinam no canal congelado em Ottawa."',
        correta: "skate",
        opcoesSolo: ["skate", "swim", "ski", "skated", "skates"],
        opcoesMisto: ["skate", "ski", "swim", "patinan", "esquían", "nadan"],
        explicacao: 'Em inglês, "skate" significa patinar no gelo (muito comum no festival Winterlude).',
      },
      {
        pais: "Peru",
        bandeira: "🇵🇪",
        idioma: "espanhol",
        antes: "Los músicos",
        depois: "la flauta andina en Cusco.",
        dica: 'Tradução: "Os músicos tocam a flauta andina em Cusco."',
        correta: "tocan",
        opcoesSolo: ["tocan", "escuchan", "cantan", "toca", "tocamos"],
        opcoesMisto: ["tocan", "escuchan", "cantan", "play", "listen", "sing"],
        explicacao: 'Para instrumentos musicais em espanhol, usamos o verbo "tocar" ("tocan").',
      },
      {
        pais: "Irlanda",
        bandeira: "🇮🇪",
        idioma: "ingles",
        antes: "Everyone wears",
        depois: "clothes on St. Patrick's Day.",
        dica: 'Tradução: "Todo mundo veste roupas verdes no Dia de São Patrício."',
        correta: "green",
        opcoesSolo: ["green", "gold", "white", "blue", "dark"],
        opcoesMisto: ["green", "gold", "white", "verdes", "doradas", "blancas"],
        explicacao: 'Em inglês, "green" significa verde, a cor símbolo da Irlanda.',
      },
      {
        pais: "Colômbia",
        bandeira: "🇨🇴",
        idioma: "espanhol",
        antes: "En Medellín, la gente",
        depois: "la Feria de las Flores.",
        dica: 'Tradução: "Em Medellín, as pessoas celebram a Feira das Flores."',
        correta: "celebra",
        opcoesSolo: ["celebra", "visita", "prepara", "celebran", "celebramos"],
        opcoesMisto: ["celebra", "visita", "prepara", "celebrates", "visits", "prepares"],
        explicacao: 'Em espanhol, "la gente" está no singular, por isso usamos "celebra".',
      },
      {
        pais: "Austrália",
        bandeira: "🇦🇺",
        idioma: "ingles",
        antes: "Bright lights",
        depois: "the Sydney Opera House at night.",
        dica: 'Tradução: "Luzes brilhantes iluminam a Ópera de Sydney à noite."',
        correta: "illuminate",
        opcoesSolo: ["illuminate", "paint", "cover", "illuminated", "illuminates"],
        opcoesMisto: ["illuminate", "paint", "cover", "iluminan", "pintan", "cubren"],
        explicacao: 'Em inglês, "illuminate" significa iluminam (como no festival Vivid Sydney).',
      },
    ],

    medio: [
      {
        pais: "Espanha",
        bandeira: "🇪🇸",
        idioma: "espanhol",
        antes: "En agosto, miles de personas",
        depois: "tomates en La Tomatina.",
        dica: 'Tradução: "Em agosto, milhares de pessoas lançam tomates em La Tomatina."',
        correta: "lanzan",
        opcoesSolo: ["lanzan", "recogen", "comen", "lanza", "lanzamos"],
        opcoesMisto: ["lanzan", "recogen", "comen", "throw", "gather", "eat"],
        explicacao: 'Em espanhol, "lanzan" significa atiram/lançam (festa tradicional de Buñol).',
      },
      {
        pais: "Inglaterra",
        bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
        idioma: "ingles",
        antes: "Tourists",
        depois: "the Changing of the Guard at the palace.",
        dica: 'Tradução: "Turistas assistem à Troca da Guarda no palácio."',
        correta: "watch",
        opcoesSolo: ["watch", "look", "see", "watched", "watches"],
        opcoesMisto: ["watch", "look", "see", "miran", "ven", "observan"],
        explicacao: 'Em inglês, "watch" é usado para assistir a uma cerimônia ou espetáculo.',
      },
      {
        pais: "México",
        bandeira: "🇲🇽",
        idioma: "espanhol",
        antes: "Los mariachis",
        depois: "canciones tradicionales en la plaza.",
        dica: 'Tradução: "Os mariachis cantam canções tradicionais na praça."',
        correta: "cantan",
        opcoesSolo: ["cantan", "gritan", "escriben", "canta", "cantamos"],
        opcoesMisto: ["cantan", "escriben", "escuchan", "sing", "write", "listen"],
        explicacao: 'Em espanhol, "cantan" vem do verbo "cantar" para eles (los mariachis).',
      },
      {
        pais: "Canadá",
        bandeira: "🇨🇦",
        idioma: "ingles",
        antes: "Visitors",
        depois: "sweet maple syrup on fresh snow.",
        dica: 'Tradução: "Visitantes provam xarope de bordo doce na neve fresca."',
        correta: "taste",
        opcoesSolo: ["taste", "pour", "cook", "tasted", "tastes"],
        opcoesMisto: ["taste", "pour", "cook", "prueban", "sirven", "cocinan"],
        explicacao: 'Em inglês, "taste" significa provar/degustar (doce típico canadense).',
      },
      {
        pais: "Argentina",
        bandeira: "🇦🇷",
        idioma: "espanhol",
        antes: "Una pareja",
        depois: "tango con mucha pasión en Caminito.",
        dica: 'Tradução: "Um casal dança tango com muita paixão no Caminito."',
        correta: "baila",
        opcoesSolo: ["baila", "camina", "salta", "bailan", "bailamos"],
        opcoesMisto: ["baila", "camina", "salta", "dances", "walks", "jumps"],
        explicacao: 'Em espanhol, "una pareja" (um casal) pede o verbo no singular: "baila".',
      },
      {
        pais: "Estados Unidos",
        bandeira: "🇺🇸",
        idioma: "ingles",
        antes: "People",
        depois: "with family during Thanksgiving dinner.",
        dica: 'Tradução: "As pessoas se reúnem com a família durante o jantar de Ação de Graças."',
        correta: "gather",
        opcoesSolo: ["gather", "travel", "leave", "gathered", "gathers"],
        opcoesMisto: ["gather", "travel", "leave", "se reúnen", "viajan", "salen"],
        explicacao: 'Em inglês, "gather" significa reunir-se ou juntar-se.',
      },
      {
        pais: "Chile",
        bandeira: "🇨🇱",
        idioma: "espanhol",
        antes: "En septiembre, los chilenos",
        depois: "volantines en las Fiestas Patrias.",
        dica: 'Tradução: "Em setembro, os chilenos empinam pipas nas Festas Pátrias."',
        correta: "elevan",
        opcoesSolo: ["elevan", "bajan", "guardan", "eleva", "elevamos"],
        opcoesMisto: ["elevan", "bajan", "guardan", "fly", "lower", "keep"],
        explicacao: 'No Chile, "elevar volantines" significa empinar pipas no mês da independência.',
      },
      {
        pais: "Irlanda",
        bandeira: "🇮🇪",
        idioma: "ingles",
        antes: "Local bands",
        depois: "traditional Celtic music in Dublin.",
        dica: 'Tradução: "Bandas locais tocam música celta tradicional em Dublin."',
        correta: "perform",
        opcoesSolo: ["perform", "listen", "record", "performed", "performs"],
        opcoesMisto: ["perform", "listen", "record", "interpretan", "escuchan", "graban"],
        explicacao: 'Em inglês, "perform" significa apresentar/tocar música ao vivo.',
      },
      {
        pais: "Peru",
        bandeira: "🇵🇪",
        idioma: "espanhol",
        antes: "Los artesanos",
        depois: "ponchos de lana de alpaca.",
        dica: 'Tradução: "Os artesãos tecem ponchos de lã de alpaca."',
        correta: "tejen",
        opcoesSolo: ["tejen", "cosen", "lavan", "teje", "tejemos"],
        opcoesMisto: ["tejen", "cosen", "lavan", "weave", "sew", "wash"],
        explicacao: 'Em espanhol, "tejen" vem do verbo "tejer" (tecer).',
      },
      {
        pais: "Austrália",
        bandeira: "🇦🇺",
        idioma: "ingles",
        antes: "Surfers",
        depois: "big ocean waves at Bondi Beach.",
        dica: 'Tradução: "Surfistas pegam/surfam grandes ondas do oceano na praia de Bondi."',
        correta: "ride",
        opcoesSolo: ["ride", "swim", "dive", "rode", "rides"],
        opcoesMisto: ["ride", "swim", "dive", "surfean", "nadan", "bucean"],
        explicacao: 'Em inglês, usamos "ride waves" para dizer surfar ou pegar ondas.',
      },
    ],

    dificil: [
      {
        pais: "México",
        bandeira: "🇲🇽",
        idioma: "espanhol",
        antes: "Si hubiéramos llegado antes, nosotros",
        depois: "el desfile completo de catrinas.",
        dica: 'Tradução: "Se tivéssemos chegado antes, nós teríamos visto o desfile completo de catrinas."',
        correta: "habríamos visto",
        opcoesSolo: ["habríamos visto", "hubiéramos visto", "hemos visto", "veríamos", "habíamos visto"],
        opcoesMisto: ["habríamos visto", "hubiéramos visto", "veríamos", "would have seen", "had seen", "would see"],
        explicacao: 'No condicional composto em espanhol (consequência de "si hubiéramos"), usamos "habríamos visto".',
      },
      {
        pais: "Inglaterra",
        bandeira: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
        idioma: "ingles",
        antes: "Had we known about the royal parade, we",
        depois: "our tickets months ago.",
        dica: 'Tradução: "Se soubéssemos do desfile real, teríamos reservado nossos ingressos meses atrás."',
        correta: "would have booked",
        opcoesSolo: ["would have booked", "had booked", "would book", "have booked", "will have booked"],
        opcoesMisto: ["would have booked", "had booked", "would book", "habríamos reservado", "hubiéramos reservado", "reservaríamos"],
        explicacao: 'A inversão "Had we known..." equivale a "If we had known", exigindo "would have booked" na segunda parte.',
      },
      {
        pais: "Espanha",
        bandeira: "🇪🇸",
        idioma: "espanhol",
        antes: "El guía nos pidió que no",
        depois: "fotos con flash dentro de la catedral.",
        dica: 'Tradução: "O guia nos pediu que não tirássemos fotos com flash dentro da catedral."',
        correta: "sacáramos",
        opcoesSolo: ["sacáramos", "saquemos", "sacábamos", "sacaremos", "sacaríamos"],
        opcoesMisto: ["sacáramos", "saquemos", "sacábamos", "took", "take", "had taken"],
        explicacao: 'Após verbo de pedido no passado ("pidió que"), usamos o pretérito imperfeito do subjuntivo: "sacáramos".',
      },
      {
        pais: "Estados Unidos",
        bandeira: "🇺🇸",
        idioma: "ingles",
        antes: "I felt so",
        depois: "when I mispronounced the Broadway actor's name.",
        dica: 'Tradução: "Eu me senti tão envergonhado quando pronunciei errado o nome do ator da Broadway."',
        correta: "embarrassed",
        opcoesSolo: ["embarrassed", "ashamed", "awkward", "embarrassing", "pregnant"],
        opcoesMisto: ["embarrassed", "ashamed", "embarrassing", "avergonzado", "embarazada", "incómodo"],
        explicacao: 'Cuidado com o falso cognato! "Embarrassed" significa envergonhado (já "embarazada" em espanhol significa grávida).',
      },
      {
        pais: "Argentina",
        bandeira: "🇦🇷",
        idioma: "espanhol",
        antes: "Aunque el bandoneón",
        depois: "difícil de tocar, el músico lo dominaba.",
        dica: 'Tradução: "Embora o bandoneón parecesse difícil de tocar, o músico o dominava."',
        correta: "pareciera",
        opcoesSolo: ["pareciera", "parece", "parecerá", "pareció", "pareciendo"],
        opcoesMisto: ["pareciera", "parece", "pareció", "seemed", "seems", "would seem"],
        explicacao: 'Com "Aunque" indicando hipótese ou concessão no passado, usa-se o subjuntivo "pareciera".',
      },
      {
        pais: "Canadá",
        bandeira: "🇨🇦",
        idioma: "ingles",
        antes: "The winter festival was",
        depois: "due to an unexpected snowstorm.",
        dica: 'Tradução: "O festival de inverno foi adiado devido a uma tempestade de neve inesperada."',
        correta: "put off",
        opcoesSolo: ["put off", "put out", "set off", "called off", "held on"],
        opcoesMisto: ["put off", "called off", "set off", "pospuesto", "cancelado", "iniciado"],
        explicacao: 'O phrasal verb "put off" significa adiar (enquanto "call off" é cancelar e "set off" é partir).',
      },
      {
        pais: "Peru",
        bandeira: "🇵🇪",
        idioma: "espanhol",
        antes: "Los incas construyeron Machu Picchu sin que nadie",
        depois: "cómo movieron las piedras.",
        dica: 'Tradução: "Os incas construíram Machu Picchu sem que ninguém soubesse como moveram as pedras."',
        correta: "supiera",
        opcoesSolo: ["supiera", "sabía", "sepa", "supo", "sabría"],
        opcoesMisto: ["supiera", "sabía", "sepa", "knew", "knows", "had known"],
        explicacao: 'A locução "sin que" no passado exige o imperfeito do subjuntivo irregular do verbo saber: "supiera".',
      },
      {
        pais: "Irlanda",
        bandeira: "🇮🇪",
        idioma: "ingles",
        antes: "By the time we reached Dublin, the parade",
        depois: "already.",
        dica: 'Tradução: "Quando chegamos a Dublin, o desfile já tinha começado."',
        correta: "had started",
        opcoesSolo: ["had started", "has started", "started", "was starting", "would start"],
        opcoesMisto: ["had started", "has started", "started", "había empezado", "ha empezado", "empezó"],
        explicacao: 'Uma ação que aconteceu antes de outra no passado ("reached") pede o Past Perfect: "had started".',
      },
      {
        pais: "Colômbia",
        bandeira: "🇨🇴",
        idioma: "espanhol",
        antes: "El café colombiano tiene un sabor tan",
        depois: "que conquista a todos.",
        dica: 'Tradução: "O café colombiano tem um sabor tão requintado/delicioso que conquista a todos."',
        correta: "exquisito",
        opcoesSolo: ["exquisito", "extraño", "raro", "amargo", "crudo"],
        opcoesMisto: ["exquisito", "extraño", "delicioso", "exquisite", "strange", "weird"],
        explicacao: 'Em espanhol, "exquisito" significa delicioso/requintado (e não esquisito como em português!).',
      },
      {
        pais: "Austrália",
        bandeira: "🇦🇺",
        idioma: "ingles",
        antes: "Tourists are strictly advised to",
        depois: "the safety flags at Bondi Beach.",
        dica: 'Tradução: "Os turistas são estritamente aconselhados a cumprir/respeitar as bandeiras de segurança em Bondi Beach."',
        correta: "abide by",
        opcoesSolo: ["abide by", "abide in", "rely on", "give up", "look after"],
        opcoesMisto: ["abide by", "rely on", "look after", "cumplir con", "confiar en", "cuidar de"],
        explicacao: 'A expressão formal "abide by" significa obedecer ou seguir regras e avisos.',
      },
    ],
  };

  // Estado atual da partida
  var estado = {
    modoIdioma: "misto",
    nivel: "facil",
    perguntasDaPartida: [],
    rodadaAtual: 0,
    pontos: 0,
    vidas: CONFIG.vidasIniciais,
    idiomaSelecionado: null,
    palavraSelecionada: null,
    rodadaRespondida: false,
    inicioEmMs: null,
    finalizado: false,
    toastTimer: null,
  };

  // Elementos da tela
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
    playAgain: document.getElementById("play-again"),
  };

  window.parent.postMessage({ type: "vrgame:ready" }, "*");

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

  function formatarTempo(ms) {
    return (ms / 1000).toFixed(1).replace(".", ",") + "s";
  }

  function atualizarVidas() {
    var texto = "";
    for (var i = 0; i < CONFIG.vidasIniciais; i++) {
      texto += i < estado.vidas ? "🦋" : "⚪";
    }
    els.butterflies.textContent = texto;
  }

  function mostrarAvisoBorboleta() {
    if (!els.lifeToast || !els.lifeToastText) return;
    if (estado.toastTimer) {
      window.clearTimeout(estado.toastTimer);
    }

    var idx = Math.floor(Math.random() * MENSAGENS_BORBOLETA.length);
    var vidasRestantes =
      estado.vidas > 0
        ? " (Restam " + estado.vidas + (estado.vidas === 1 ? " borboleta)" : " borboletas)")
        : " (Suas borboletas acabaram!)";

    els.lifeToastText.textContent = MENSAGENS_BORBOLETA[idx] + vidasRestantes;
    els.lifeToast.hidden = false;

    estado.toastTimer = window.setTimeout(function () {
      els.lifeToast.hidden = true;
    }, 3400);
  }

  function nomeDoNivel(nivel) {
    if (nivel === "medio") return "Médio";
    if (nivel === "dificil") return "Difícil";
    return "Fácil";
  }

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

    var bancoNivel = PERGUNTAS[nivel];
    var filtradas;

    if (estado.modoIdioma === "ingles") {
      filtradas = bancoNivel.filter(function (q) {
        return q.idioma === "ingles";
      });
    } else if (estado.modoIdioma === "espanhol") {
      filtradas = bancoNivel.filter(function (q) {
        return q.idioma === "espanhol";
      });
    } else {
      filtradas = bancoNivel.slice();
    }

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
    var cenario = CENARIOS[questao.pais] || {
      classe: "scenery-mexico",
      icone: "🗺️",
      evento: "Cultura Local",
      desc: "Pontos turísticos e tradições",
    };

    estado.idiomaSelecionado = null;
    estado.palavraSelecionada = null;
    estado.rodadaRespondida = false;

    els.roundDisplay.textContent = String(estado.rodadaAtual + 1);
    els.countryFlag.textContent = questao.bandeira;
    if (els.countryLandmark) els.countryLandmark.textContent = cenario.icone;
    els.countryName.textContent = questao.pais + " • " + cenario.evento;
    if (els.countryScenery) els.countryScenery.textContent = cenario.desc;

    if (els.destinationCard) {
      els.destinationCard.className = "destination-card " + cenario.classe;
    }

    els.stepHint.textContent = "Passo 1: Escolha o idioma falado neste destino.";
    els.sentenceClue.textContent = questao.dica;

    els.sentenceText.innerHTML =
      questao.antes +
      ' <span id="blank-slot" class="blank-slot" tabindex="0" aria-label="Espaço vazio da frase">______</span> ' +
      questao.depois;

    configurarEspacoVazio();

    var botoesIdioma = document.querySelectorAll(".btn-lang");
    botoesIdioma.forEach(function (btn) {
      btn.classList.remove("selected");
      btn.disabled = false;
    });

    var listaOpcoes =
      estado.modoIdioma === "misto" ? questao.opcoesMisto : questao.opcoesSolo;
    var opcoesEmbaralhadas = embaralhar(listaOpcoes);

    els.wordOptions.innerHTML = "";
    opcoesEmbaralhadas.forEach(function (palavra) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "word-chip";
      chip.textContent = palavra;
      chip.draggable = true;
      chip.dataset.word = palavra;

      chip.addEventListener("click", function () {
        selecionarPalavra(palavra);
      });

      chip.addEventListener("dragstart", function (event) {
        if (estado.rodadaRespondida) {
          event.preventDefault();
          return;
        }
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

    slot.addEventListener("dragover", function (event) {
      if (estado.rodadaRespondida) return;
      event.preventDefault();
      slot.classList.add("drag-over");
    });

    slot.addEventListener("dragleave", function () {
      slot.classList.remove("drag-over");
    });

    slot.addEventListener("drop", function (event) {
      event.preventDefault();
      slot.classList.remove("drag-over");
      if (estado.rodadaRespondida) return;
      var palavra = event.dataTransfer.getData("text/plain");
      if (palavra) {
        selecionarPalavra(palavra);
      }
    });
  }

  function selecionarIdioma(idioma) {
    if (estado.rodadaRespondida) return;
    estado.idiomaSelecionado = idioma;

    var botoesIdioma = document.querySelectorAll(".btn-lang");
    botoesIdioma.forEach(function (btn) {
      btn.classList.toggle("selected", btn.dataset.lang === idioma);
    });

    if (!estado.palavraSelecionada) {
      els.stepHint.textContent = "Passo 2: Agora arraste ou toque na palavra certa!";
    } else {
      verificarResposta();
    }
  }

  function selecionarPalavra(palavra) {
    if (estado.rodadaRespondida) return;
    estado.palavraSelecionada = palavra;

    var slot = document.getElementById("blank-slot");
    if (slot) {
      slot.textContent = palavra;
      slot.classList.add("filled");
    }

    var chips = els.wordOptions.querySelectorAll(".word-chip");
    chips.forEach(function (chip) {
      chip.classList.toggle("selected", chip.dataset.word === palavra);
    });

    if (!estado.idiomaSelecionado) {
      els.stepHint.textContent = "Falta escolher o idioma lá em cima (Inglês ou Espanhol)!";
    } else {
      verificarResposta();
    }
  }

  function verificarResposta() {
    estado.rodadaRespondida = true;
    var questao = estado.perguntasDaPartida[estado.rodadaAtual];

    var idiomaCerto = estado.idiomaSelecionado === questao.idioma;
    var palavraCerta = estado.palavraSelecionada === questao.correta;
    var acertouTudo = idiomaCerto && palavraCerta;

    document.querySelectorAll(".btn-lang, .word-chip").forEach(function (el) {
      el.disabled = true;
    });

    els.feedbackBox.hidden = false;

    if (acertouTudo) {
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

      var motivoErro = "";
      if (!idiomaCerto && !palavraCerta) {
        motivoErro =
          "O idioma correto era " +
          (questao.idioma === "ingles" ? "Inglês" : "Espanhol") +
          ' e a palavra certa era "' +
          questao.correta +
          '". ';
      } else if (!idiomaCerto) {
        motivoErro =
          "Você acertou a palavra, mas em " +
          questao.pais +
          " se fala " +
          (questao.idioma === "ingles" ? "Inglês" : "Espanhol") +
          "! ";
      } else {
        motivoErro =
          'O idioma está certo, mas a palavra correta era "' +
          questao.correta +
          '". ';
      }

      els.feedbackTitle.textContent = "🦋 Uma borboleta foi-se a voar... menos uma vida!";
      els.feedbackReason.textContent = motivoErro + questao.explicacao;
    }

    if (
      estado.vidas <= 0 ||
      estado.rodadaAtual + 1 >= estado.perguntasDaPartida.length
    ) {
      els.nextRound.textContent = "Ver resultado da viagem 🏁";
    } else {
      els.nextRound.textContent = "Próximo destino ✈️";
    }

    reportHeight();
  }

  function avancarRodada() {
    if (estado.vidas <= 0) {
      finalizarJogo(false);
      return;
    }

    estado.rodadaAtual += 1;
    if (estado.rodadaAtual >= estado.perguntasDaPartida.length) {
      finalizarJogo(true);
      return;
    }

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
      els.resultText.textContent =
        "Você acertou " +
        estado.pontos +
        " de " +
        maximo +
        " destinos no nível " +
        nomeDoNivel(estado.nivel) +
        " em " +
        formatarTempo(tempoEmMs) +
        "!";
    } else {
      els.resultIcon.textContent = "🦋";
      els.resultTitle.textContent = "Suas borboletas voaram!";
      els.resultText.textContent =
        "Você fez " +
        estado.pontos +
        " pontos antes de perder as 3 vidas. Que tal tentar de novo?";
    }

    window.parent.postMessage(
      {
        type: "vrgame:finish",
        score: estado.pontos,
        maxScore: maximo,
        timeMs: tempoEmMs,
        detail: {
          jogo: CONFIG.nomeJogo,
          nivel: estado.nivel,
          idioma: estado.modoIdioma,
        },
      },
      "*"
    );

    reportHeight();
  }

  function voltarAoInicio() {
    estado.finalizado = false;
    estado.rodadaAtual = 0;
    estado.pontos = 0;
    estado.vidas = CONFIG.vidasIniciais;

    if (els.lifeToast) els.lifeToast.hidden = true;

    els.roundDisplay.textContent = "0";
    els.scoreDisplay.textContent = "0";
    atualizarVidas();

    els.result.hidden = true;
    els.gameScreen.hidden = true;
    els.startScreen.hidden = false;
    reportHeight();
  }

  function applyTheme(theme) {
    if (theme === "dark" || theme === "light") {
      document.documentElement.dataset.theme = theme;
    }
  }

  function preferredTheme() {
    try {
      var fromQuery = new URLSearchParams(window.location.search).get("theme");
      if (fromQuery === "dark" || fromQuery === "light") return fromQuery;
    } catch (error) {
      // ignora
    }

    try {
      var saved = window.localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (error) {
      // ignora
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  var lastHeight = 0;
  function reportHeight() {
    var height = Math.ceil(document.body.getBoundingClientRect().height);
    if (Math.abs(height - lastHeight) < 4) return;
    lastHeight = height;
    window.parent.postMessage({ type: "vrgame:resize", height: height }, "*");
  }

  window.addEventListener("message", function (event) {
    if (!event.data) return;

    if (event.data.type === "vrgame:theme") {
      applyTheme(event.data.theme);
    }

    if (event.data.type === "vrgame:fullscreen") {
      document.documentElement.classList.toggle(
        "is-fullscreen",
        Boolean(event.data.fullscreen)
      );
    }
  });

  document.querySelectorAll(".btn-choice").forEach(function (btn) {
    btn.addEventListener("click", function () {
      escolherModoIdioma(btn.dataset.mode);
    });
  });

  document.querySelectorAll(".btn-level").forEach(function (btn) {
    btn.addEventListener("click", function () {
      iniciarJogo(btn.dataset.level);
    });
  });

  document.querySelectorAll(".btn-lang").forEach(function (btn) {
    btn.addEventListener("click", function () {
      selecionarIdioma(btn.dataset.lang);
    });
  });

  els.nextRound.addEventListener("click", avancarRodada);
  els.restart.addEventListener("click", voltarAoInicio);
  els.playAgain.addEventListener("click", voltarAoInicio);

  applyTheme(preferredTheme());

  if (window.self === window.top) {
    document.documentElement.classList.add("is-standalone");
  }

  window.addEventListener("storage", function (event) {
    if (event.key === "theme") applyTheme(event.newValue);
  });

  window.addEventListener("resize", reportHeight);
  if ("ResizeObserver" in window) {
    new ResizeObserver(reportHeight).observe(document.body);
  }
  window.requestAnimationFrame(reportHeight);
})();