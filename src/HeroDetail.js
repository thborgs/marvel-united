import { useParams, useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { heroes } from "./Home";
import "./styles.css";
import { useEffect } from "react";

const detailsByHero = {
  "Ant-Man": {
    ptName: "Homem-Formiga",
    enName: "Ant-Man",
    blurb:
      "Alterna entre encolher para se proteger e crescer para atacar com força.",
    abilities: [
      {
        title: "Crescer",
        text: "Movimente-se uma vez e dê 3 socos contra um único alvo.",
      },
      {
        title: "Encolher",
        text: "Você não pode receber nenhum dano até o início do seu próximo turno.",
      },
      {
        title: "Salto Quântico",
        text: "Troque esta carta por qualquer uma das suas cartas viradas para cima no Enredo. Essa carta passa a ser a que você jogou neste turno.",
      },
    ],
    equipment: [
      {
        name: "Traje do Homem-Formiga",
        use: "Na sua etapa de Comprar Carta: em vez de comprar a carta do topo do seu baralho, procure uma carta de <em>Crescer</em> ou <em>Encolher</em> e compre-a. Embaralhe o baralho. Depois, vire esta carta para baixo.",
        recharge:
          "No final do seu turno, se você tiver jogado uma carta de Herói sem Efeito Especial, vire esta carta para cima.",
      },
      {
        name: "Manoplas de Pulso do Homem-Formiga",
        use: "Dois Socos divididos como quiser entre sua Localização e Localizações adjacentes. Depois, vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
    ],
  },
  Beast: {
    ptName: "Fera",
    enName: "Beast",
    blurb:
      "Permite usar ações heróicas para realizar qualquer efeito necessário e possui autocura.",
    abilities: [
      {
        title: "Fator de Regeneração (2x)",
        text: "Você pode comprar cartas até ter 3 na sua mão.",
      },

      {
        title: "Inteligência Genial (2x)",
        text: "Neste turno, você pode tratar Heroísmo como Coringa.",
      },
    ],
    equipment: [],
  },

  "Black Panther": {
    ptName: "Pantera Negra",
    enName: "Black Panther",
    blurb: "Tem cartas exclusivas com ações extras só para ele.",
    abilities: [
      {
        title: "Traje do Black Panther",
        text: "Heroísmo e Soco.",
      },
      {
        title: "Traje do Black Panther",
        text: "Movimento e Soco.",
      },
      {
        title: "Traje do Black Panther",
        text: "Movimento e Heroísmo.",
      },
    ],
    equipment: [
      {
        name: "Escudo de Luz Sólida",
        use: "No turno de um Vilão: Ignore 1 de dano causado a qualquer herói na sua Localização. Depois, vire esta carta para baixo.",
        recharge: "Quando você for Nocauteado (KO), vire esta carta para cima.",
      },
      {
        name: "Lança de Bashenga",
        use: "Derrote 1 bandido na sua Localização ou em uma Localização adjacente. Depois, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de heroísmo ou 1 ficha coringa para virar esta carta para cima.",
      },
    ],
  },
  "Black Panther (Shuri)": {
    ptName: "Pantera Negra (Shuri)",
    enName: "Black Panther (Shuri)",
    blurb: "Cura aliados e prevê ações do vilão.",
    abilities: [
      {
        title: "Estrategista Talentosa",
        text: "Revele as 2 cartas do topo do deck de Plano Mestre. Você pode colocar 1 no fundo do deck ou devolvê-las em qualquer ordem.",
      },
      {
        title: "Gênio de Laboratório",
        text: "Dê 1 token coringa da reserva para outro Herói. Em seguida, ele compra cartas até ter 3 na mão.",
      },
      {
        title: "Proteção (2x)",
        text: "Compre 1 carta <strong>OU</strong> trate o Heroísmo desta carta como coringa e recarregue seu equipamento <em>Escudo de Luz Sólida</em> no final do seu turno.",
      },
    ],
    equipment: [
      {
        name: "Escudo de Luz Sólida",
        use: "No turno de um Vilão: Ignore 1 de dano causado a qualquer herói na sua Localização. Depois, vire esta carta para baixo.",
        recharge: "Quando você for Nocauteado (KO), vire esta carta para cima.",
      },
      {
        name: "Lança de Bashenga",
        use: "Derrote 1 bandido na sua Localização ou em uma Localização adjacente. Depois, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de heroísmo ou 1 ficha coringa para virar esta carta para cima.",
      },
    ],
  },
  "Black Widow": {
    ptName: "Viúva Negra",
    enName: "BLACK WIDOW",
    blurb: "Espiã mortal que revela planos inimigos e atrasa suas ações.",
    abilities: [
      {
        title: "Interrogatório (3x)",
        text: "Olhe a carta do topo do deck de Plano Mestre. Você pode colocá-la no fundo do deck.",
      },
    ],
    equipment: [
      {
        name: "Bastões da Viúva Negra",
        use: "No seu turno, soco na sua Localização. Depois, se você derrotou 1 ou mais bandidos neste turno, realize um soco extra. Em seguida, vire esta carta para baixo.",
        recharge:
          "Durante o seu turno, descarte 2 fichas de movimento ou 1 ficha de heroísmo para virar esta carta para cima.",
      },
      {
        name: "Mordida da Viúva",
        use: "No seu turno, coloque um marcador de Atordoado em um Vilão ou Capanga na sua Localização. No próximo turno do Vilão, o BAM! dele é cancelado e o marcador é descartado. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 2 fichas de ação para virar esta carta para cima.",
      },
    ],
  },
  "Bob, Agent of Hydra": {
    ptName: "Bob, Agente da Hidra",
    enName: "Bob, Agent of Hydra",
    blurb: "Herói atrapalhado que causa mais confusão do que ajuda.",
    abilities: [
      {
        title: "Plano Z",
        text: "Adicione 2 Civis, 2 Capangas ou 1 Ameaça a uma carta de Missão à sua escolha. Avance o turno do Vilão.",
      },
      {
        title: "Fugir",
        text: "Até o início do seu próximo turno, se um Vilão terminar o movimento na sua Localização, você <strong>DEVE</strong> se mover para a próxima Localização no sentido horário.",
      },
      {
        title: "Heróico Acidentalmente",
        text: "Remova uma carta de Ameaça da sua Localização. Depois, descarte todas as cartas da mão para o fundo do deck.",
      },
      {
        title: "Queria ter Entrado na A.I.M.",
        text: "Ganhe 1 token coringa. Cada outro herói descarta 1 token de Ação, se tiver.",
      },
      {
        title: "Bicho de Estimação do Deadpool",
        text: "Até o início do seu próximo turno, se precisar descartar cartas, o Deadpool descarta por você.",
      },
      {
        title: "Perdendo as Coisas",
        text: "Coringa (2x). Compre 1 carta de Plano Mestre e coloque virada para baixo no Enredo <strong>OU</strong> dê 1 token de Crise a cada herói, se houver efeitos usando-os.",
      },
      {
        title: "Lançar Desajeitadamente",
        text: "Dê 2 tokens de Soco a outro herói na sua Localização. Acelere o Vilão.",
      },
    ],
    equipment: [],
  },
  "Captain America": {
    ptName: "Capitão América",
    enName: "Captain America",
    blurb: "Líder nato que protege aliados e distribui tokens coringas.",
    abilities: [
      {
        title: "Liderança (3x)",
        text: "Dê 1 token Coringa da reserva para outro herói.",
      },
    ],
    equipment: [
      {
        name: "Escudo do Capitão América",
        use: "No seu turno, soco em uma Localização adjacente <strong>OU</strong> no turno de um Vilão, ignore 1 de dano causado a qualquer Herói na sua Localização. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima.",
      },
    ],
  },
  "Captain America (Classic)": {
    ptName: "Capitão América (Clássico)",
    enName: "Captain America (Classic)",
    blurb:
      "Protege aliados, distribui ações fora de turno e ataca com escudo ricocheteante.",
    abilities: [
      {
        title: "Posso fazer isso o dia todo",
        text: "2 Heroísmos. Só pode ser usado para resgatar civis.",
      },
      {
        title: "Herói do Povo",
        text: "Enquanto esta carta estiver virada para cima no Enredo, ao se recuperar de um Nocaute, ganhe 1 ficha de Heroísmo ou 1 de Soco.",
      },
      {
        title: "Mestre do Escudo",
        text: "Soco. Se derrotar um capanga, ataque um local adjacente. Se derrotar outro capanga lá, ataque o outro local adjacente.",
      },
      {
        title: "Estrategista Supremo",
        text: "Cada outro herói pode imediatamente usar uma ação Coringa.",
      },
    ],
    equipment: [
      {
        name: "Escudo do Capitão América",
        use: "No seu turno, soco em uma Localização adjacente <strong>OU</strong> no turno de um Vilão, ignore 1 de dano causado a qualquer Herói na sua Localização. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima.",
      },
    ],
  },
  "Captain Carter": {
    ptName: "Capitã Carter",
    enName: "Captain Carter",
    blurb: "Apoia o time com tokens e ataques de escudo à distância.",
    abilities: [
      {
        title: "Escudo Arremessado (2x)",
        text: "Soco em uma Localização adjacente OU recarregue o equipamento Escudo da Capitã Carter no final do seu turno.",
      },
      {
        title: "Liderança Inspiradora",
        text: "Dê 1 token Coringa da reserva para outro herói. Depois, ele compra 1 carta.",
      },
      {
        title: "Astuta",
        text: "Dê 1 token de Movimento, Heroísmo ou Soco da reserva para outro herói.",
      },
    ],
    equipment: [
      {
        name: "Escudo da Capitã Carter",
        use: "No seu turno, soco em uma Localização adjacente <strong>OU</strong> no turno de um Vilão, ignore 1 de dano causado a qualquer Herói na sua Localização. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima.",
      },
    ],
  },
  "Captain Marvel": {
    ptName: "Capitã Marvel",
    enName: "Captain Marvel",
    blurb: "Poder cósmico que dispara ataques devastadores em qualquer lugar.",
    abilities: [
      {
        title: "Explosão de Fótons (3x)",
        text: "Dois socos em uma Localização adjacente.",
      },
    ],
    equipment: [],
  },
  "Cosmic Ghost Rider": {
    ptName: "Motoqueiro Fantasma Cósmico",
    enName: "Cosmic Ghost Rider",
    blurb:
      "Punidor cósmico que ataca múltiplos locais e controla o campo com mobilidade.",
    abilities: [
      {
        title: "Fogo Cósmico do Inferno",
        text: "Derrote todos os bandidos na sua Localização.",
      },
      {
        title: "Olhar da Penitência Cósmica",
        text: "Dois socos contra um único alvo na sua Localização.",
      },
      {
        title: "Punição Cósmica ao Vilão",
        text: "Derrote 1 bandido na sua Localização e em ambas as Localizações adjacentes.",
      },
      {
        title: "Possessão Remota",
        text: "No final deste turno, você pode usar o efeito de Fim de Turno em qualquer Localização sem Ameaça como se estivesse lá. ",
      },
    ],
    equipment: [
      {
        name: "Moto Infernal",
        use: "No seu turno, Movimento. Em seguida, vire esta carta para baixo.",
        recharge:
          "Derrote 2 ou mais bandidos durante seu turno para virar esta carta para cima no final desse turno.",
      },
      {
        name: "Corrente de Fogo Infernal",
        use: "No seu turno, Soco contra até 2 alvos diferentes na sua Localização. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 carta e 1 ficha de soco para virar esta carta para cima.",
      },
    ],
  },
  Cyclops: {
    ptName: "Ciclope",
    enName: "Cyclops",
    blurb: "Distribui tokens estratégicos e atinge dois locais ao mesmo tempo.",
    abilities: [
      {
        title: "Liderança (2x)",
        text: "Dê 1 Coringa da reserva para outro herói.",
      },

      {
        title: "Explosões Ópticas (2x)",
        text: "Soco em ambas as Localizações adjacentes.",
      },
    ],
    equipment: [
      {
        name: "Visor do Ciclope",
        use: "No seu turno,  se você não jogou uma carta de Herói com Efeito Especial. Neste turno, você pode usar ações de soco em Localizações adjacentes. Cada Herói nessas Localizações sofre 1 de dano. Em seguida, vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
    ],
  },
  Deadpool: {
    ptName: "Deadpool",
    enName: "Deadpool",
    blurb: "Imprevisível, cura-se, ganha tokens e causa muito dano.",
    abilities: [
      {
        title: "Quebrando a Quarta Parede (2x)",
        text: "Compre as 2 cartas do topo do <strong>Deck Desafio Caótico do Deadpool</strong>. Escolha 1 e resolva.",
      },

      {
        title: "Fator de Cura Regenerativo",
        text: "Enquanto esta carta estiver virada para cima no Enredo, se você tiver menos de 3 cartas ao final do turno do vilão, compre 1 carta.",
      },
      {
        title: "Resistência Total",
        text: "Qualquer efeito especial da próxima carta do Grande Plano Mestre não afeta Deadpool.",
      },
      {
        title: "Lutando com a Dor (2x)",
        text: "Ganhe 1 Token de Soco. Ignore 1 de dano até o início do seu próximo turno. ",
      },

      {
        title: "Esforço Máximo (2x)",
        text: "3 Socos contra um único alvo na sua Localização. ",
      },
    ],
    equipment: [],
  },
  "Doctor Strange": {
    ptName: "Doutor Estranho",
    enName: "Doctor Strange",
    blurb:
      "Mago versátil que revela cartas do Vilão, manipula o plano inimigo e se move com portais e seu manto.",
    abilities: [
      {
        title: "Livro de Vishanti",
        text: "Você pode procurar no deck do Vilão, remover 1 carta do jogo e depois embaralhar o deck.",
      },
      {
        title: "Capa da Levitação",
        text: "Soco em uma Localização adjacente <strong>OU</strong> Movimento.",
      },
      {
        title: "Portal Dimensional",
        text: "Mova-se para qualquer Localização.",
      },
      {
        title: "Olho de Agamotto",
        text: "Pegue qualquer carta do Grande Plano Mestre no Enredo e embaralhe de volta no deck do Vilão.",
      },
      {
        title: "Orbe de Agamotto:",
        text: "Enquanto esta carta estiver virada para cima no Enredo a carta do topo do deck do Grande Plano Mestre é revelada. ",
      },
    ],
    equipment: [],
  },
  "Emma Frost": {
    ptName: "Emma Frost",
    enName: "Emma Frost",
    blurb: "Protege-se com diamante, recupera cartas e amplica ações.",
    abilities: [
      {
        title: "Forma de Diamante Orgânico (2x)",
        text: "Se você tiver menos de 3 cartas na mão, compre 1 carta. Você não pode receber dano até o início do seu próximo turno.",
      },

      {
        title: "Telepata Classe Ômega (2x)",
        text: "Neste turno, você pode usar os símbolos no inferior das 2 cartas de herói anteriores no Enredo (em vez de apenas 1).",
      },
    ],
    equipment: [],
  },
  Gambit: {
    ptName: "Gambit",
    enName: "Gambit",
    blurb:
      "Versátil, rouba tokens de outros heróis e realiza múltiplos ataques.",
    abilities: [
      {
        title: "Ladrão Mestre (2x)",
        text: "Ganhe 1 Coringa e pegue 1 token de Ação à sua escolha de cada outro herói.",
      },

      {
        title: "Aceleração Molecular (2x)",
        text: "Descarte qualquer token de Ação para dar 3 socos em uma Localização adjacente.",
      },
    ],
    equipment: [
      {
        name: "Baralho de Cartas",
        use: "No seu turno,  ganhe 1 ficha de Movimento e 1 ficha de Heroísmo. Em seguida, vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
    ],
  },
  "Ghost-Spider": {
    ptName: "Ghost-Spider",
    enName: "Ghost-Spider",
    blurb:
      "Ágil e quase intocável, derrota inimigos e altera o campo com suas teias.",
    abilities: [
      {
        title: "Dançarina da Teia",
        text: "Você não pode receber dano até o início do seu próximo turno.",
      },
      {
        title: "Tecelã de Teias:",
        text: "Troque de lugar duas cartas de Ameaça em jogo.",
      },
      {
        title: "Luta Acrobática",
        text: "Derrote todos os bandidos na sua Localização.",
      },
    ],
    equipment: [
      {
        name: "Lançadores de Teia",
        use: "No seu turno, Movimento <strong>OU</strong> mova 1 civil ou bandido de uma Localização adjacente para a sua Localização. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima.",
      },
    ],
  },
  Goliath: {
    ptName: "Golias Negro",
    enName: "Goliath",
    blurb:
      "Cresce em tamanho, causa dano massivo e atordoa inimigos ao ser nocauteado.",
    abilities: [
      {
        title: "Tamanho Aumentado",
        text: "Esta carta não conta como uma das 3 cartas iniciais. Você começa o jogo com 4 cartas na mão.",
      },
      {
        title: "Quanto Maior, Maior o Tombo",
        text: "Ao final de um turno de Vilão em que você foi nocauteado, coloque um marcador de Atordoado em um Vilão ou Capanga no seu local ou em um adjacente. Vire esta carta para baixo. No próximo turno de Vilão, o BAM! desse inimigo é cancelado e o marcador é descartado.",
      },
      {
        title: "Punho Gigante (2x)",
        text: "3 Socos contra um único alvo no seu local. Depois, descarte 1 carta da sua mão para o fundo do baralho.",
      },
    ],
    equipment: [],
  },
  Groot: {
    ptName: "Groot",
    enName: "Groot",
    blurb: "Lento e altruísta, apoia aliados em ataques, movimentos e cartas.",
    abilities: [
      {
        title: "Eu sou Groot? (3x)",
        text: "Mova outro Herói para uma Localização adjacente a ele.",
      },

      {
        title: "Eu sou Groot! (4x)",
        text: "Você e outro Herói dão 1 soco em suas respectivas Localizações.",
      },

      {
        title: "Nós somos Groot (3x)",
        text: "Você e outro Herói compram 1 carta.",
      },
    ],
    equipment: [],
  },
  Hulk: {
    ptName: "Hulk",
    enName: "Hulk",
    blurb: "Causa destruição massiva, derrotando inimigos sem parar.",
    abilities: [
      {
        title: "Hulk Esmaga (3x)",
        text: "Cause 1 de dano a TUDO na Localização e descarte todos os civis.",
      },
    ],
    equipment: [],
  },
  "Iron Man": {
    ptName: "Homem de Ferro",
    enName: "Iron Man",
    blurb: "Armadura versátil que recarrega, apoia aliados e acelera o time.",
    abilities: [
      {
        title: "Análise Avançada de Combate",
        text: "Distribua 2 tokens de soco entre quaisquer Heróis.",
      },
      {
        title: "Recarga de Energia",
        text: "Compre até ter 3 cartas na mão.",
      },
      {
        title: "Recursos Stark",
        text: "Distribua 2 tokens de movimento entre quaisquer Heróis.",
      },
    ],
    equipment: [
      {
        name: "ESCUDOS DEFLETORES",
        use: "No seu turno, Você não pode sofrer nenhum dano até o início do seu próximo turno. Em seguida, vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
      {
        name: "GERADOR DE CAMPO DE FURTIVIDADE",
        use: "No seu turno, Movimento <strong>OU</strong> ignore o primeiro dano que você sofreria no próximo turno do Vilão. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima",
      },
      {
        name: "OMNIBEAM",
        use: "No final do seu turno, se você não usou soco, Cause 3 socos inevitáveis a um Vilão ou Capanga na sua Localização ou em uma Localização adjacente. Em seguida, você é Nocauteado (KO) e vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
    ],
  },
  "Iron Man (Civil War)": {
    ptName: "Homem de Ferro (Guerra Civil)",
    enName: "Iron Man (Civil War)",
    blurb:
      "Líder estratégico que distribui recursos, regenera cartas e ataca múltiplos locais.",
    abilities: [
      {
        title: "Líder de Equipe",
        text: "Até 2 outros heróis podem imediatamente realizar 1 Movimento.",
      },
      {
        title: "Recurso Estratégico",
        text: "Compre até ter 3 cartas na mão.",
      },
      {
        title: "Repulsores",
        text: "Soco em ambos os locais adjacentes.",
      },
      {
        title: "Recurso Estratégico",
        text: "Você pode distribuir 1 ficha de Heroísmo e 1 de Soco entre os heróis.",
      },
    ],
    equipment: [
      {
        name: "ESCUDOS DEFLETORES",
        use: "No seu turno, Você não pode sofrer nenhum dano até o início do seu próximo turno. Em seguida, vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
      {
        name: "GERADOR DE CAMPO DE FURTIVIDADE",
        use: "No seu turno, Movimento <strong>OU</strong> ignore o primeiro dano que você sofreria no próximo turno do Vilão. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima",
      },
      {
        name: "OMNIBEAM",
        use: "No final do seu turno, se você não usou soco, Cause 3 socos inevitáveis a um Vilão ou Capanga na sua Localização ou em uma Localização adjacente. Em seguida, você é Nocauteado (KO) e vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
    ],
  },
  Ironheart: {
    ptName: "Coração de Ferro",
    enName: "Ironheart",
    blurb:
      "Gênio tecnológico que usa ações heróicas como qualquer ação e distribui tokens aos aliados.",
    abilities: [
      {
        title: "N.A.T.A.L.I.E.",
        text: "Distribua 1 token de Movimento e 1 de Soco entre os Heróis.",
      },
      {
        title: "Gênio da Tecnologia (2x)",
        text: "Este turno, trate Heroísmo como Coringa <strong>OU</strong> ganhe 1 token de Heroísmo.",
      },

      {
        title: "Poder de Fogo Máximo",
        text: "Você pode descartar 1 token de ação para dar 2 Socos contra um alvo na sua ou em uma Localização adjacente.",
      },
    ],
    equipment: [],
  },
  "Jean Grey": {
    ptName: "Jean Grey",
    enName: "Jean Grey",
    blurb:
      "Manipula o enredo e realiza ações à distância com telepatia e telecinese.",
    abilities: [
      {
        title: "Telecinese Avançada (2x)",
        text: "Divida Heroísmo e Soco como quiser entre sua Localização e as adjacentes.",
      },

      {
        title: "Telepatia (2x)",
        text: "Troque a carta do Herói anterior no Enredo por qualquer outra carta de Herói no Enredo.",
      },
    ],
    equipment: [],
  },
  Jubilee: {
    ptName: "Jubileu",
    enName: "Jubilee",
    blurb:
      "Protege-se com escudo psíquico e ataca múltiplos inimigos com faíscas.",
    abilities: [
      {
        title: "Rajadas Explosivas de Luz (2x)",
        text: "Soco contra até 3 alvos diferentes na sua Localização.",
      },

      {
        title: "Escudos Psiónicos (2x)",
        text: "Ignore os efeitos diretos do próximo BAM! do Vilão que iria te afetar (ele ainda pode afetar outros heróis).",
      },
    ],
    equipment: [],
  },
  "Kate Bishop": {
    ptName: "Kate Bishop",
    enName: "Kate Bishop",
    blurb:
      "Dispara flechas em vários locais, resgata civis e recarrega flechas especiais.",
    abilities: [
      {
        title: "Marketing Pessoal",
        text: "2 Heroísmos. Para cada civil resgatado com este efeito especial, ganhe 1 ficha de Heroísmo ao final do turno.",
      },

      {
        title: "Atiradora Precisa",
        text: "2 Socos divididos como quiser entre os dois locais adjacentes.",
      },
      {
        title: "Você Dirige, Eu Ataco",
        text: "Neste turno, ao se mover, você pode levar outro herói do seu local com você. Você pode usar 1 Soco em cada local que entrar acompanhado.",
      },
      {
        title: "Posso Ficar com Suas Coisas Quando Você Morrer?",
        text: "Heroísmo <strong>OU</strong> descarte 1 ficha de ação para recarregar 1 dos seus <em>Equipamentos de Flecha</em> ao final do turno.",
      },
    ],
    equipment: [
      {
        name: "Flecha com Partículas de Pym",
        use: "No seu turno, coloque um marcador de Atordoado em um Vilão ou Capanga na sua Localização. No próximo turno do Vilão, o BAM! dele é cancelado e o marcador é descartado. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 2 fichas de ação para virar esta carta para cima.",
      },
      {
        name: "Flecha Explosiva",
        use: "No seu turno, soco contra até 2 alvos diferentes em um local adjacente. Depois, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 2 ficha de ação para virar esta carta para cima",
      },
      {
        name: "Flecha com Bomba de Fumaça",
        use: "No seu turno, coloque esta carta em um local adjacente. No próximo turno de Vilão, os heróis nesse local não podem sofrer dano. Depois, recupere esta carta e vire-a para baixo.",
        exhausted:
          "No início do seu turno, descarte 2 ficha de ação para virar esta carta para cima.",
      },
      {
        name: "Flecha com Fio ",
        use: "No seu turno, Movimento e Heroísmo. Depois vire esta carta para baixo.",
        exhausted:
          "No início do seu turno, descarte 2 ficha de ação para virar esta carta para cima.",
      },
    ],
  },
  Loki: {
    ptName: "Loki",
    enName: "Loki",
    blurb: "Astuto, redireciona dano, controla o vilão e ataca à distância.",
    abilities: [
      {
        title: "Cetro",
        text: "Heroísmo <strong> OU</strong> recarregue seu equipamento <em> Cetro</em> no fim do seu turno.",
      },
      {
        title: "Enganoso",
        text: "No próximo turno do Vilão, quando a carta de Plano Mestre for revelada, você decide para qual Localização o Vilão se move, ignorando as instruções de movimento da carta.",
      },
      {
        title: "Metamorfose",
        text: "Até o início do seu próximo turno, quando sofrer dano, você pode redirecioná-lo para outro Herói ou Capanga em qualquer Localização.",
      },
    ],
    equipment: [
      {
        name: "Cetro",
        use: "No seu turno, Adicione dois bandidos em qualquer Localização e cause 2 Socos em qualquer outra Localização. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 2 fichas de ação para virar estar carta para cima.",
      },
    ],
  },
  Magneto: {
    ptName: "magneto",
    enName: "Magneto",
    blurb:
      "Ataca múltiplos locais com magnetocinese e usa qualquer ação necessária.",
    abilities: [
      {
        title: "Inteligência Genial",
        text: "Neste turno, você pode tratar Movimento como Coringa.",
      },
      {
        title: "Inteligência Prodigiosa",
        text: "Neste turno, você pode tratar todos os símbolos como Coringa.",
      },
      {
        title: "Magnetocinese (2x)",
        text: "3 Socos divididos como quiser entre sua Localização e as adjacentes.",
      },
    ],
    equipment: [
      {
        name: "Capacete do Magneto",
        use: "Efeito permanente, se você for forçado a jogar sua carta de Herói virada para baixo ou aleatoriamente, você pode, em vez disso, virar a carta mais antiga virada para cima na linha do tempo para ignorar o efeito.",
        exhausted:
          "Se esta carta for virada para baixo por qualquer efeito, remova-a do jogo.",
      },
    ],
  },
  "Mighty Thor": {
    ptName: "Poderosa Thor",
    enName: "Mighty Thor",
    blurb:
      "Protege aliados, teleporta o time e causa dano poderoso com Mjolnir.",
    abilities: [
      {
        title: "Redirecionamento de Energia",
        text: "Todos os heróis na sua Localização não podem sofrer nenhum dano até o início do seu próximo turno.",
      },
      {
        title: "Teletransporte",
        text: "Mova-se para qualquer Localização. Você pode levar qualquer número de Heróis na sua Localização junto com você.",
      },
      {
        title: "Mjolnir (2x)",
        text: "3 Socos contra um único alvo na sua Localização.",
      },
    ],
    equipment: [
      {
        name: "MJOLNIR",
        use: "Em sua etapa de Comprar Carta, em vez de comprar a carta do topo do seu baralho, procure por uma carta de <em>Mjolnir</em> e compre-a. Embaralhe o baralho. Em seguida, vire esta carta para baixo.",
        recharge:
          "No final do seu turno, se você jogou uma carta de Herói sem Efeito Especial, vire esta carta para cima.",
      },
    ],
  },
  "Miles Morales": {
    ptName: "Miles Morales",
    enName: "Miles Morales",
    blurb:
      "Evita ataques com furtividade e neutraliza inimigos com seu Venom Strike.",
    abilities: [
      {
        title: "Invisibilidade",
        text: "Você não pode sofrer nenhum dano até o início do seu próximo turno.",
      },
      {
        title: "Venom Strike",
        text: "2 Socos contra um único inimigo na sua Localização.",
      },
      {
        title: "Teia",
        text: "Se você estiver na mesma Localização que o Vilão, atrase o próximo turno do Vilão em uma carta.",
      },
    ],
    equipment: [
      {
        name: "Lançadores de Teia",
        use: "No seu turno, Movimento <strong>OU</strong> mova 1 civil ou bandido de uma Localização adjacente para a sua Localização. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima.",
      },
    ],
  },
  Mirage: {
    ptName: "Miragem",
    enName: "Mirage",
    blurb:
      "Manipula inimigos com ilusões, ataca à distância e protege aliados da derrota.",
    abilities: [
      {
        title: "Resistir à Morte (2x)",
        text: "Até o início do seu próximo turno, todos os heróis no seu local não podem ser forçados a descartar sua última carta.",
      },
      {
        title: "Flecha Neural (2x)",
        text: " Soco. Neste turno, você pode usar suas ações de Soco em locais adjacentes.",
      },
      {
        title: "Ilusão Empática (2x)",
        text: "Realoque qualquer número de civis, bandidos e cartas de ameaça entre o seu local e os locais adjacentes.",
      },
    ],
    equipment: [],
  },
  Mystique: {
    ptName: "Mística",
    enName: "Mystique",
    blurb: "Impede reforços inimigos e redireciona dano usando disfarces.",
    abilities: [
      {
        title: "Mestre Espiã (2x)",
        text: "A próxima carta de Plano Mestre jogada não pode  adicionar civis ou bandidos à sua Localização ou a uma das duas adjacentes (você escolhe).",
      },

      {
        title: "Metamorfa (2x)",
        text: "No próximo turno do Vilão, você pode redirecionar qualquer dano recebido para um Capanga ou qualquer bandido na sua Localização.",
      },
    ],
    equipment: [],
  },
  Nightcrawler: {
    ptName: "Noturno",
    enName: "Nightcrawler",
    blurb: "Teleporta-se a cada turno, atacando e transportando companheiros.",
    abilities: [
      {
        title: "BAMF! Tema o Mal",
        text: "Você <strong>DEVE</strong> se mover para qualquer outra Localização.",
      },
      {
        title: "BAMF! Auf Wiedersehen!",
        text: "Você <strong>DEVE</strong> se mover para qualquer outra Localização.",
      },
      {
        title: "BAMF! En Garde! (4x)",
        text: "Você <strong>DEVE</strong> se mover para qualquer outra Localização.",
      },

      {
        title: "BAMF! Alguém Precisa de Carona? (4x)",
        text: "Você <strong>DEVE</strong> se mover para qualquer outra Localização. Você pode levar outro Herói da sua Localização junto.",
      },
    ],
    equipment: [],
  },
  Pixie: {
    ptName: "Fada",
    enName: "Pixie",
    blurb: "Alta mobilidade, teleporta o time e pode atordoar inimigos.",
    abilities: [
      {
        title: "Pó Alucinatório (2x)",
        text: "Coloque um marcador de Atordoado em um Vilão ou Capanga na sua Localização. No próximo turno do Vilão, o BAM! dele é cancelado e o marcador é descartado.",
      },

      {
        title: "Feitiço de Teletransporte (2x)",
        text: "Você e todos os outros Heróis na sua Localização <strong>DEVEM</strong> se mover juntos para qualquer outra Localização.",
      },
    ],
    equipment: [],
  },
  "Professor X": {
    ptName: "Professor X",
    enName: "Professor X",
    blurb: "Telepata aliados, troca cartas e transforma inimigos em civis.",
    abilities: [
      {
        title: "Liderança (2x)",
        text: "Dê 2 tokens de Soco da reserva para outro Herói.",
      },

      {
        title: "Inteligência Genial (2x)",
        text: "Neste turno, você pode tratar Heroísmo como Coringa.",
      },

      {
        title: "Alteração Mental",
        text: "Transforme até 2 bandidos na sua Localização em civis.",
      },
      {
        title: "Telepatia",
        text: "Escolha outro Herói: ele pode trocar qualquer número de cartas da mão dele com as cartas dele no Enredo.",
      },
    ],
    equipment: [],
  },
  Psylocke: {
    ptName: "Psylocke",
    enName: "Psylocke",
    blurb: "Manipula o enredo e atordoa inimigos com poderes psíquicos.",
    abilities: [
      {
        title: "Telepatia (2x)",
        text: "Troque a carta do Herói anterior no Enredo por qualquer outra carta de Herói no Enredo.",
      },

      {
        title: "Explosão Psiónica (2x)",
        text: "Coloque um marcador de Atordoado em um Vilão ou Capanga na sua Localização. No próximo turno do Vilão, o BAM! dele é cancelado e o marcador é descartado.",
      },
    ],
    equipment: [],
  },
  Rocket: {
    ptName: "Rocket",
    enName: "Rocket",
    blurb:
      "Fogo pesado e genialidade mecânica que potencializa ações e tokens.",
    abilities: [
      {
        title: "Mestre Consertador (2x)",
        text: "Ganhe 1 token Coringa <strong>OU</strong> seus tokens de ação podem ser usados duas vezes neste turno.",
      },

      {
        title: "Sentidos de Guaxinim (2x)",
        text: "Ganhe 1 token Coringa <strong>OU</strong> converta qualquer número de tokens de ação seus em tokens Coringa.",
      },
    ],
    equipment: [],
  },
  Rogue: {
    ptName: "Vampira",
    enName: "Rogue",
    blurb:
      "Absorve poderes e símbolos de outros heróis, adaptando-se ao combate.",
    abilities: [
      {
        title: "Absorção de Poder (2x)",
        text: "Use os símbolos de ação no rodapé de outra carta de Herói virada para cima no Enredo. No fim do seu turno, vire essa carta para baixo.",
      },

      {
        title: "Absorção de Habilidade (2x)",
        text: "Use o Efeito Especial de outra carta de Herói virada para cima no Enredo. No fim do seu turno, vire essa carta para baixo.",
      },
    ],
    equipment: [],
  },
  "She-Hulk": {
    ptName: "Mulher-Hulk",
    enName: "She-Hulk",
    blurb:
      "Fica mais forte quanto mais cartas joga, combinando força e agilidade.",
    abilities: [
      {
        title: "Transformação (4x)",
        text: "Soco + outro soco para cada carta de Transformação no Enredo (incluindo esta).",
      },
    ],
    equipment: [],
  },
  Shuri: {
    ptName: "Shuri",
    enName: "Shuri",
    blurb: "Gênio da tecnologia, com foco em suporte e cura de aliados.",
    abilities: [
      {
        title: "Jovem Gênio (3x)",
        text: "Dê 1 token Coringa da reserva para qualquer Herói. Ele pode comprar cartas até ter 3 na mão.",
      },
    ],
    equipment: [],
  },
  Spectrum: {
    ptName: "Espectro",
    enName: "Spectrum",
    blurb:
      "Fica intangível, dispara rajadas em locais adjacentes e amplifica o dano dos aliados.",
    abilities: [
      {
        title: "Intangibilidade",
        text: "Você não pode sofrer nenhum dano até o início do seu próximo turno.",
      },
      {
        title: "Fonte de Energia",
        text: "Enquanto esta carta estiver virada para cima na linha da história, uma vez por turno, quando outro herói causar dano a um inimigo no seu local, ele pode realizar 1 Soco extra gratuito ali.",
      },
      {
        title: "Rajada de Energia (2x)",
        text: "2 Socos em um local adjacente.",
      },
    ],
    equipment: [],
  },
  "Spider-Man": {
    ptName: "Homem-Aranha",
    enName: "Spider-Man",
    blurb:
      "Herói versátil, derrota inimigos em massa e salva civis com facilidade.",
    abilities: [
      {
        title: "Grande Poderes",
        text: "3 Socos. Para cada bandido derrotado com este Efeito Especial, ganhe 1 token de Heroísmo.",
      },
      {
        title: "Grande Responsabilidades",
        text: "Resgate até 3 civis na sua Localização. Para cada civil resgatado com este Efeito Especial, ganhe 1 token de soco.",
      },
      {
        title: "Lançar Teia",
        text: "Ganhe 2 tokens de Movimento.",
      },
    ],
    equipment: [
      {
        name: "Lançadores de Teia",
        use: "No seu turno, Movimento <strong>OU</strong> mova 1 civil ou bandido de uma Localização adjacente para a sua Localização. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima.",
      },
    ],
  },
  "Spider-Man 2099": {
    ptName: "Homem-Aranha 2099",
    enName: "Spider-Man 2099",
    blurb:
      "Mobilidade garantida, antecipa o plano mestre e cancela ataques inimigos com teias.",
    abilities: [
      {
        title: "Garras e Presas",
        text: "2 Socos.",
      },
      {
        title: "Visão Acelerada:",
        text: "Revele a carta do topo do baralho de Plano Mestre.",
      },
      {
        title: "Glândulas de Teia",
        text: "Enquanto esta carta estiver virada para cima no Enredo, se não houver símbolos de Movimento no rodapé das 2 últimas cartas de Herói no Enredo, você pode realizar 1 Movimento grátis no seu turno.",
      },
      {
        title: "Teias Emaranhadas",
        text: "Coloque um marcador de Atordoado em um Vilão ou Capanga na sua Localização. No próximo turno do Vilão, o BAM! dele é cancelado e o marcador é descartado.",
      },
    ],
    equipment: [],
  },
  "Star-Lord": {
    ptName: "Senhor das Estrelas",
    enName: "Star-Lord",
    blurb: "Versátil e astuto, distribui ações extras para apoiar o time.",
    abilities: [
      {
        title: "Resolvedor de Problemas (3x)",
        text: "Dê um token de Soco, Heroísmo ou Movimento da reserva para outro Herói.",
      },
    ],
    equipment: [
      {
        name: "Capacete Espacial",
        use: "Dê 1 ficha Coringa da reserva para um Herói em uma Localização adjacente. Em seguida, vire esta carta para baixo.",
        recharge:
          "No início do seu turno, descarte 1 ficha de ação para virar esta carta para cima.",
      },
      {
        name: "Implante Tradutor",
        use: "Efeito permanente, Heróis na sua Localização e em Localizações adjacentes podem trocar fichas de ação entre si livremente.",
        exhausted:
          "Se esta carta for virada para baixo por qualquer efeito, remova-a do jogo.",
      },
    ],
  },
  Storm: {
    ptName: "Tempestade",
    enName: "Storm",
    blurb:
      "Ataca qualquer local e move aliados estrategicamente com seus poderes climáticos.",
    abilities: [
      {
        title: "Atmocinese (2x)",
        text: "2 Socos em qualquer Localização.",
      },

      {
        title: "Deusa do Clima",
        text: "Realoque quaisquer Heróis para diferentes Localizações.",
      },
    ],
    equipment: [],
  },
  Tigra: {
    ptName: "Tigresa",
    enName: "Tigra",
    blurb:
      "Rastreia capangas, evita dano e desfere ataques que não podem ser impedidos.",
    abilities: [
      {
        title: "Reflexos",
        text: "Ignore o primeiro dano que você sofreria no próximo turno de Vilão.",
      },
      {
        title: "Força de Vontade",
        text: "Até o seu próximo turno, ignore qualquer efeito que o obrigue a jogar sua próxima carta aleatoriamente ou virada para baixo.",
      },
      {
        title: "Rastreamento",
        text: "Mova-se para qualquer local com um Capanga. Depois, use um Soco ali.",
      },
      {
        title: "Garras e Presas",
        text: "2 Socos no seu Local. Este dano não pode ser evitado.",
      },
    ],
    equipment: [],
  },
  Venom: {
    ptName: "Venom",
    enName: "Venom",
    blurb:
      "Rápido e forte, rastreia inimigos e recupera vida com seu simbionte.",
    abilities: [
      {
        title: "Regeneração",
        text: "Você pode comprar cartas até ter 3 na mão.",
      },
      {
        title: "Aprimoramento do Simbionte",
        text: "Movimento e Soco.",
      },
      {
        title: "Rastreamento",
        text: "Você pode se mover para qualquer Localização e usar 1 Soco lá.",
      },
    ],
    equipment: [],
  },
  Wasp: {
    ptName: "Vespa",
    enName: "Wasp",
    blurb: "Voa rápido entre locais, resgata aliados e ataca de surpresa.",
    abilities: [
      {
        title: "Asas",
        text: "Você pode mover a si mesmo e qualquer número de Heróis da sua Localização para qualquer outra Localização.",
      },
      {
        title: "Projeção de Energia",
        text: "Você pode se mover para qualquer Localização e causar 1 Soco lá.",
      },
      {
        title: "Encolher",
        text: "Você não pode sofrer nenhum dano até o início do seu próximo turno.",
      },
    ],
    equipment: [
      {
        name: "Traje da Vespa",
        use: "Na sua etapa de Comprar Carta: em vez de comprar a carta do topo do seu baralho, procure uma carta de <em>Encolher</em> e compre-a. Embaralhe o baralho. Depois, vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo",
      },
      {
        name: "Ferrão da Vespa",
        use: "Dois Socos divididos como quiser entre sua Localização e Localizações adjacentes. Depois, vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
    ],
  },
  "Winter Soldier": {
    ptName: "Soldado Invernal",
    enName: "Winter Soldier",
    blurb:
      "Quase não faz ações heroicas, mas acumula tokens de ataque para golpes devastadores.",
    abilities: [
      {
        title: "Assassino Perito (3x)",
        text: "Ganhe 2 tokens de Soco.",
      },
    ],
    equipment: [],
  },
  Wolverine: {
    ptName: "Wolverine",
    enName: "Wolverine",
    blurb: "Força bruta e possui autocura.",
    abilities: [
      {
        title: "Fator de Cura",
        text: "Enquanto esta carta estiver virada para cima no Enredo, se  você tiver menos de 3 cartas na mão no fim de um turno do Vilão, pode comprar 1 carta.",
      },
      {
        title: "Garras de Adamantium (3x)",
        text: "2 Socos",
      },
    ],
    equipment: [],
  },
  "Wonder Man": {
    ptName: "Magnum",
    enName: "Wonder Man",
    blurb:
      "Quase imortal, evita dano e voa com ações extras de movimento e coringa.",
    abilities: [
      {
        title: "Voo",
        text: "Movimento e Coringa.",
      },
      {
        title: "Quase Imortal",
        text: "Enquanto esta carta estiver virada para cima na linha da história, se você começar seu turno com 1 carta na mão, compre 2 cartas na etapa de compra.",
      },
      {
        title: "Invulnerabilidade (2x)",
        text: "Você não pode sofrer nenhum dano até o início do seu próximo turno.",
      },
    ],
    equipment: [],
  },
  Yellowjacket: {
    ptName: "Jaqueta Amarela",
    enName: "Yellowjacket",
    blurb:
      "Alterna entre crescer para atacar e encolher para evitar dano, usando partículas de Pym.",
    abilities: [
      {
        title: "Partículas de Pym (3x)",
        text: "Coloque 1 ficha de Movimento em <em>Encolher</em> ou 1 ficha de Soco da reserva em <em>Crescer</em>, se estiverem viradas para cima no Enredo.",
      },
      {
        title: "Crescer",
        text: "Enquanto esta carta estiver virada para cima, durante seu turno, você pode descartar qualquer número de fichas desta carta para realizar a mesma quantidade de Soco no seu local.",
      },
      {
        title: "Encolher",
        text: "Enquanto esta carta estiver virada para cima, durante seu turno, você pode descartar qualquer número de fichas desta carta para evitar a mesma quantidade de dano no seu local.",
      },
    ],
    equipment: [
      {
        name: "Ferroadas Disruptoras",
        use: "Dois Socos divididos como quiser entre sua Localização e Localizações adjacentes. Depois, vire esta carta para baixo.",
        exhausted: "Remova esta carta do jogo.",
      },
    ],
  },
};

export default function HeroDetail() {
  const { name } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [name]); //Pra página rolar pra cima quando entrarmos na página de cada herói

  const hero = useMemo(() => {
    const n = decodeURIComponent(name || "");
    return heroes.find((h) => h.name.toLowerCase() === n.toLowerCase());
  }, [name]);

  const heroIndex = useMemo(() => {
    return heroes.findIndex((h) => h.name.toLowerCase() === name.toLowerCase());
  }, [name]);

  const previousHero = heroIndex > 0 ? heroes[heroIndex - 1] : null;
  const nextHero = heroIndex < heroes.length - 1 ? heroes[heroIndex + 1] : null;

  const handlePrevious = () => {
    if (previousHero) {
      navigate(`/hero/${encodeURIComponent(previousHero.name)}`);
    }
  };

  const handleNext = () => {
    if (nextHero) {
      navigate(`/hero/${encodeURIComponent(nextHero.name)}`);
    }
  };

  if (!hero)
    return (
      <div className="hero-detail">
        <button className="back-btn" onClick={() => navigate("/")}>
          ← VOLTAR
        </button>
        <p>Herói não encontrado</p>
      </div>
    );

  const d = detailsByHero[hero.name] || {
    ptName: hero.portugueseName?.[0] || hero.name,
    enName: hero.name.toUpperCase(),
    blurb: "Sem descrição cadastrada ainda.",
    abilities: [],
    equipment: [],
  };

  return (
    <div className="detail-page">
      <div className="detail-nav-header">
        <button className="back-btn" onClick={() => navigate("/")}>
          ← VOLTAR
        </button>
        <div className="hero-nav-buttons">
          <button
            className="nav-btn"
            onClick={handlePrevious}
            disabled={!previousHero}
          >
            &larr;
          </button>
          <button className="nav-btn" onClick={handleNext} disabled={!nextHero}>
            &rarr;
          </button>
        </div>
      </div>

      {/* Cabeçalho */}
      <div className="detail-header">
        <img src={hero.image} alt={hero.name} className="detail-portrait" />
        <div className="detail-header-text">
          <h1 className="pt-name">{d.ptName}</h1>
          <div className="en-name">{d.enName}</div>
          <p className="blurb">{d.blurb}</p>

          <div className="stat-dots">
            <div className="dot-wrap">
              <span className="dot dot-green" />
              <span className="dot-label">Movimento</span>
              <span className="dot-value">{hero.stats?.movimento ?? 0}</span>
            </div>
            <div className="dot-wrap">
              <span className="dot dot-red" />
              <span className="dot-label">Soco</span>
              <span className="dot-value">{hero.stats?.soco ?? 0}</span>
            </div>
            <div className="dot-wrap">
              <span className="dot dot-yellow" />
              <span className="dot-label">Heroísmo</span>
              <span className="dot-value">{hero.stats?.heroismo ?? 0}</span>
            </div>
            <div className="dot-wrap">
              <span className="dot dot-teal" />
              <span className="dot-label">Coringa</span>
              <span className="dot-value">{hero.stats?.coringa ?? 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Habilidades */}
      <div className="chip-title">HABILIDADES</div>
      <div className="ability-list">
        {d.abilities.length === 0 ? (
          <p className="muted">Sem habilidades cadastradas.</p>
        ) : (
          d.abilities.map((ab, i) => (
            <div className="ability-block" key={i}>
              <div className="ability-bar">{ab.title.toUpperCase()}</div>
              <div
                className="ability-body"
                dangerouslySetInnerHTML={{ __html: ab.text }}
              />
            </div>
          ))
        )}
      </div>

      {/* Equipamentos */}
      <>
        <div className="chip-title">EQUIPAMENTOS</div>
        <div className="equipment-list">
          {d.equipment.length === 0 ? (
            <p className="muted">Este herói não possui equipamentos.</p>
          ) : (
            d.equipment.map((eq, i) => (
              <div className="equipment-block" key={i}>
                <div className="equipment-bar">{eq.name.toUpperCase()}</div>
                <div className="equipment-body">
                  {eq.use && (
                    <p>
                      <strong>Uso:</strong>{" "}
                      <span dangerouslySetInnerHTML={{ __html: eq.use }}></span>
                    </p>
                  )}
                  {eq.recharge && (
                    <p>
                      <strong>Recarga:</strong>{" "}
                      <span
                        dangerouslySetInnerHTML={{ __html: eq.recharge }}
                      ></span>
                    </p>
                  )}
                  {eq.exhausted && (
                    <p>
                      <strong>Esgotado:</strong>{" "}
                      <span
                        dangerouslySetInnerHTML={{ __html: eq.exhausted }}
                      ></span>
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </>
    </div>
  );
}
