document.addEventListener("DOMContentLoaded", function () {
  const agentData = JSON.parse(localStorage.getItem("currentAgent"));
  const agentCode = localStorage.getItem("currentAgentCode");

  if (!agentData) {
    window.location.href = "login.html";
    return;
  }

  document.getElementById("agentName").textContent = agentData.name;
  document.getElementById("agentCode").textContent = "CÓDIGO: " + agentCode;
  document.getElementById("agentLevel").textContent = "NÍVEL: " + agentData.level;

  const missions = [
    {
      code: "EXC-OP-0741",
      codename: "Vernissage",
      status: "EM ANDAMENTO",
      access: "PARCIAL",
      clickable: true,
      location: "San Francisco, Califórnia",

      summary: "Investigação ativa sobre alterações emocionais associadas a material pigmentado de origem ainda não confirmada.",

      objectives: [
        "Identificar a origem do pigmento.",
        "Mapear indivíduos afetados.",
        "Determinar riscos de exposição prolongada.",
        "Localizar possíveis responsáveis pela distribuição do material."
      ],

      team: [
        "Equipe Taj Mahal"
      ],

      agents: [
        "Alex Volkov",
        "Ash",
        "Clive Müller",
        "Joana Vianey",
        "Maurice M. Mahmoudi"
      ],

      images: [
        // Exemplo futuro:
        // "assets/chroma/pigmento.jpg",
        // "assets/chroma/galeria.jpg"
      ],

      miroUrl: "",

      logs: [
        "09:42 // Relatório preliminar recebido.",
        "09:17 // Amostras pigmentadas encaminhadas para análise.",
        "08:51 // Ocorrência classificada como operação ativa."
      ]
    },

    {
      code: "EXC-OP-0319",
      codename: "Maré Alta",
      status: "ARQUIVADA",
      access: "LIBERADO",
      clickable: true,
      location: "Costa Leste dos Estados Unidos",
      summary: "Operação concluída. Dados movidos para arquivo histórico.",

      team: [
        "Equipe Taj Mahal"
      ],

      agents: [
        "Alex Volkov",
        "Ash",
        "Clive Müller",
        "Joana Vianey",
        "Maurice M. Mahmoudi"
      ],

      logs: [
        "Operação encerrada.",
        "Relatório final arquivado.",
        "Acesso liberado para agentes autorizados."
      ]
    },

    {
      code: "EXC-OP-0842",
      codename: "██████████",
      status: "CLASSIFICADO",
      access: "NEGADO",
      clickable: false
    },

    {
      code: "EXC-OP-1027",
      codename: "██████████",
      status: "CLASSIFICADO",
      access: "NEGADO",
      clickable: false
    }
  ];

  const worldMapRows = [
    "000000000000000000000000000000000000000111111110000000111111111100000000000000000000000000000000000000000000000000000000000000000000000000000000",
    "000000000000000000000000000000000111100111110111111111111111111100000000000000011110000000010000000000000000011100000000000000000000000000000000",
    "000000000000000000000000000100000100011110011111111111111111111100000000000000101100000000000000000000000000000000000000000000000000000000000000",
    "000000000000000000000000011111001101111100000000011111111111111100000000000000000000000000000001100000000001111111111000000000011111000000000000",
    "000000000000000000000011111001011010111100000000001111111111111000000000000000000000000000000100000010001111111111111111111100001000000000000000",
    "000000011111100000000000000111100110011111111000001111111111100000000000000000000111000000000000000110111111111111111111111111111111111100000000",
    "100000111111111111111111110101101111111001011100000111111110000000000000000000111111111100101111111110111111111111111111111111111111111111111111",
    "001001111111111111111111111111111111100001111010000111110000000111000000000001111011110011111111111111111111111111111111111111111111111111111111",
    "000000111111111111111111111111111110000000001000000011100000000000000000000111101111111111111111111111111111111111111111111111111111111111111111",
    "000001111111101111111111111111111100000001110000000000100000000000000000001111100101111111111111111111111111111111111111111111111111110001100000",
    "000000000110000000111111111111111110000001111110000000000000000000000000000001100011111111111111111111111111111111111111111111110000000110000000",
    "000000000000000000011111111111111111111001111111000000000000000000000010000100000111111111111111111111111111111111111111111111000000001110000000",
    "000000000000000000001111111111111111111001111111110000000000000000001011101111111111111111111111111111111111111111111111111111111000001000000000",
    "000000000000000000000111111111111111111111111101000000000000000000000010011111111111111111111111111111111111111111111111111111110100000000000000",
    "000000000000000000000011111111111111111111111100111000000000000000000001111111111111111111111111111111111111111111111111111111110000000000000000",
    "000000000000000000000011111111111111111111111111000000000000000000000001111111111111011111100111111111111111111111111111111111100000000000000000",
    "000000000000000000000011111111111111111111110000000000000000000000001111100011011110000001100111111111111111111111111111111110001100000000000000",
    "000000000000000000000011111111111111111111000000000000000000000000001111000100101101111111110111111111111111111111111111011000001000000000000000",
    "000000000000000000000001111111111111111110000000000000000000000000001111000001000101111111110011111111111111111111111111001100010000000000000000",
    "000000000000000000000000111111111111111111000000000000000000000000000011111100000110011111111111111111111111111111111111000101110000000000000000",
    "000000000000000000000000011111111111111100000000000000000000000000001111111110001000001111111111111111111111111111111111000010000000000000000000",
    "000000000000000000000000000111111111001000000000000000000000000000001111111111111111111111111111111111111111111111111111100000000000000000000000",
    "000000000000000000000000001011111000000100000000000000000000000000011111111111111111101111110111111111111111111111111111000000000000000000000000",
    "000000000000000000000000000101111000000000000000000000000000000000111111111111111111110111111010110111111111111111111111000000000000000000000000",
    "000000000000000000000000000000111000001100000000000000000000000001111111111111111111110011111111000011111111011111111100000000000000000000000000",
    "000000000000000000000000000000111000100001000000000000000000000001111111111111111111111011111110000001111110011111100000000000000000000000000000",
    "000000000000000000000000000000011111100000000000000000000000000000111111111111111111111001111100000001111000001111100000100000000000000000000000",
    "000000000000000000000000000000000001111000000000000000000000000001111111111111111111111101111000000000110000000111110000100000000000000000000000",
    "000000000000000000000000000000000000011000000000000000000000000001111111111111111111111111000000000000110000000111110000110000000000000000000000",
    "000000000000000000000000000000000000001000111111000000000000000000111111111111111111111111110000000000110000000100100000010000000000000000000000",
    "000000000000000000000000000000000000000101111111000000000000000000011111111111111111111111110000000000001000000000000000011000000000000000000000",
    "000000000000000000000000000000000000000001111111111000000000000000001111001111111111111111100000000000000000001010000011000000000000000000000000",
    "000000000000000000000000000000000000000001111111111100000000000000000000000011111111111111100000000000000000000100000110000000000000000000000000",
    "000000000000000000000000000000000000000011111111111100000000000000000000000011111111111110000000000000000000000010001110000000000000000000000000",
    "000000000000000000000000000000000000000011111111111111000000000000000000000011111111111100000000000000000000000011001110100001010000000000000000",
    "000000000000000000000000000000000000000111111111111111111000000000000000000001111111111100000000000000000000000001000000000000011100000000000000",
    "000000000000000000000000000000000000000011111111111111111100000000000000000001111111111100000000000000000000000000011000000000011110000000000000",
    "000000000000000000000000000000000000000001111111111111111100000000000000000001111111111100000000000000000000000000000000010000000001000000000000",
    "000000000000000000000000000000000000000001111111111111111000000000000000000001111111111100000000000000000000000000000000000011100000000000000000",
    "000000000000000000000000000000000000000000111111111111110000000000000000000001111111111100010000000000000000000000000000001011000100000000000000",
    "000000000000000000000000000000000000000000011111111111110000000000000000000001111111111000110000000000000000000000000000011111111100000000000000",
    "000000000000000000000000000000000000000000001111111111110000000000000000000001111111110000110000000000000000000000000000111111111110000000000000",
    "000000000000000000000000000000000000000000001111111111100000000000000000000000111111110001100000000000000000000000000011111111111111000000000000",
    "000000000000000000000000000000000000000000001111111110000000000000000000000000111111110000100000000000000000000000000111111111111111100000000000",
    "000000000000000000000000000000000000000000001111111110000000000000000000000000111111100000000000000000000000000000000011111111111111100000000000",
    "000000000000000000000000000000000000000000011111111100000000000000000000000000011111000000000000000000000000000000000011111111111111100000000000",
    "000000000000000000000000000000000000000000011111111000000000000000000000000000011111000000000000000000000000000000000011110001111111100000000000",
    "000000000000000000000000000000000000000000011111110000000000000000000000000000000000000000000000000000000000000000000010000000011111000000000000",
    "000000000000000000000000000000000000000000011111100000000000000000000000000000000000000000000000000000000000000000000000000000001111000000000000",
    "000000000000000000000000000000000000000000011110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010",
    "000000000000000000000000000000000000000000111110000000000000000000000000000000000000000000000000000000000000000000000000000000000010000000000100",
    "000000000000000000000000000000000000000000111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000010000",
    "000000000000000000000000000000000000000000111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
    "000000000000000000000000000000000000000000111000000000000000000000000000000000000000000000000000000100000000000000000000000000000000000000000000",
    "000000000000000000000000000000000000000000111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
    "000000000000000000000000000000000000000000011100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",
    "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"
  ];

  const worldMapConfig = { cell: 7, top: 84, span: 142, cols: 144, rows: 57 };

  const incidentCoords = {
    "EXC-INC-0803": { lat: -18.6, lon: -44.0, approx: false },
    "EXC-INC-0804": { lat: 27.5, lon: -80.4, approx: false },
    "EXC-INC-0805": { lat: 37.77, lon: -122.42, approx: false },
    "EXC-INC-0806": { lat: 57.0, lon: 61.0, approx: true },
    "EXC-INC-0807": { lat: -35.0, lon: -62.0, approx: true },
    "EXC-INC-0808": { lat: 51.5, lon: -0.12, approx: true },
    "EXC-INC-0809": { lat: -26.0, lon: -12.0, approx: true },
    "EXC-INC-0810": { lat: 46.0, lon: 25.0, approx: true },
    "EXC-INC-0811": { lat: 47.4, lon: 8.5, approx: true }
  };

  const incidents = [
    {
      code: "EXC-INC-0803",
      title: "Residência Abandonada, Minas Gerais",
      status: "ENCERRADO",
      threatLevel: "CONTIDA",
      location: "Zona rural, interior de Minas Gerais",
      date: "08/02",
      summary: "Primeiro relato de atividade confirmada na região — moradores reportaram ruídos e vultos recorrentes numa residência desocupada há anos. Investigação de campo confirmou presença de entidade não catalogada, posteriormente neutralizada.",
      archived: true
    },
    {
      code: "EXC-INC-0804",
      title: "Avistamentos na Costa Leste",
      status: "ENCERRADO",
      threatLevel: "MÉDIA",
      location: "Litoral da Flórida, Estados Unidos",
      date: "19/03",
      summary: "Pescadores e banhistas relataram criatura marinha de grande porte com comportamento anômalo. O padrão recorrente de ataques levou à abertura de operação formal, já concluída. Caso encerrado.",
      relatedMission: "Maré Alta (EXC-OP-0319)",
      archived: true
    },
    {
      code: "EXC-INC-0805",
      title: "Colapsos Emocionais Associados a Pigmento",
      status: "ESCALONADO",
      threatLevel: "ALTA",
      location: "San Francisco, Califórnia",
      date: "02/05",
      summary: "Múltiplos casos de colapso emocional súbito associados ao contato com material pigmentado de origem não identificada. Escalado para operação ativa diante do risco de exposição contínua.",
      relatedMission: "Vernissage (EXC-OP-0741)",
      archived: true
    },
    {
      code: "EXC-INC-0806",
      title: "Transmissões Anômalas em Rádio Desativada",
      status: "ENCERRADO",
      threatLevel: "DESCARTADA",
      location: "Estação de rádio desativada, interior",
      date: "27/01",
      summary: "Moradores reportaram transmissões não identificadas captadas por rádios antigos. Perícia técnica rastreou o fenômeno a interferência atmosférica recorrente na região; sem componente paranormal confirmado.",
      archived: true
    },
    {
      code: "EXC-INC-0807",
      title: "Mortandade Animal em Propriedade Rural",
      status: "EM ANÁLISE",
      threatLevel: "INDETERMINADA",
      location: "Propriedade rural, região não divulgada",
      date: "15/06",
      summary: "Produtor rural relatou morte súbita de parte do rebanho sem sinais de predação ou doença aparente. Amostras coletadas aguardam laudo do Scriptorium."
    },
    {
      code: "EXC-INC-0808",
      title: "Figura Humanoide em Linha de Metrô",
      status: "AGUARDANDO CLASSIFICAÇÃO",
      threatLevel: "INDETERMINADA",
      location: "Linha de metrô, área urbana",
      date: "03/07",
      summary: "Passageiros relataram figura humanoide parada sobre os trilhos segundos antes da chegada de uma composição, sem registro em câmeras de segurança. Caso aguarda triagem."
    },
    {
      code: "EXC-INC-0809",
      title: "Objeto Não Identificado em Naufrágio",
      status: "AGUARDANDO CLASSIFICAÇÃO",
      threatLevel: "INDETERMINADA",
      location: "Sítio de naufrágio, águas internacionais",
      date: "21/07",
      summary: "Equipe de resgate recuperou objeto de origem desconhecida durante operação de salvamento. Material foi isolado e aguarda análise."
    },
    {
      code: "EXC-INC-0810",
      title: "Interferência Eletromagnética em Torre de Transmissão",
      status: "CONTIDO",
      threatLevel: "BAIXA",
      location: "Torre de transmissão regional",
      date: "09/08",
      summary: "Picos de interferência eletromagnética sem causa técnica identificada afetaram comunicações locais. Fenômeno monitorado, sem expansão ou recorrência significativa."
    },
    {
      code: "EXC-INC-0811",
      title: "Movimentação Suspeita de Empresa de Fachada",
      status: "EM MONITORAMENTO",
      threatLevel: "MÉDIA",
      location: "Não divulgado",
      date: "30/08",
      summary: "Registros financeiros apontam movimentação atípica de uma empresa de fachada com possíveis ligações a redes de interesse ainda não confirmadas. Investigação discreta em curso."
    }
  ];

  const dossiers = [
    {
      code: "EXC-DOS-0001",
      title: "Entidade Residencial",
      type: "ENTIDADE",
      status: "NEUTRALIZADA",
      summary: "Entidade não catalogada que ocupava uma residência desocupada em Minas Gerais, manifestando-se através de ruídos e vultos recorrentes. Neutralizada após intervenção de campo.",
      linked: "EXC-INC-0803"
    },
    {
      code: "EXC-DOS-0002",
      title: "Criatura Litorânea",
      type: "ENTIDADE",
      status: "NEUTRALIZADA",
      summary: "Criatura marinha de grande porte com comportamento predatório anômalo, avistada ao longo do litoral da Flórida. Contida ao fim da operação Maré Alta.",
      linked: "EXC-OP-0319"
    },
    {
      code: "EXC-DOS-0003",
      title: "Corpo do Sentir",
      type: "ENTIDADE",
      status: "ATIVA",
      summary: "Entidade alimentada por energia emocional coletiva, associada ao material pigmentado distribuído na operação Vernissage. Origem e extensão total ainda sob investigação.",
      linked: "EXC-OP-0741"
    },
    {
      code: "EXC-DOS-0004",
      title: "Chupa-cabra",
      type: "ENTIDADE",
      status: "CONTIDA",
      summary: "Criatura associada a ataques a animais de criação na região do Maine. O encontro resultou no recrutamento do agente Hector Ignacius.",
      linked: ""
    },
    {
      code: "EXC-DOS-0005",
      title: "Residência Abandonada, Minas Gerais",
      type: "LOCAL",
      status: "MONITORADO",
      summary: "Imóvel desocupado onde foi registrada a primeira atividade confirmada da Fundação na região. Mantido sob observação periódica.",
      linked: "EXC-INC-0803"
    },
    {
      code: "EXC-DOS-0006",
      title: "Litoral da Flórida",
      type: "LOCAL",
      status: "LIBERADO",
      summary: "Trecho costeiro da Costa Leste dos Estados Unidos, cenário da operação Maré Alta. Sem atividade anômala registrada desde o encerramento do caso.",
      linked: "EXC-OP-0319"
    },
    {
      code: "EXC-DOS-0007",
      title: "Galeria de Arte, San Francisco",
      type: "LOCAL",
      status: "SOB VIGILÂNCIA",
      summary: "Espaço expositivo central na distribuição do material pigmentado investigado na operação Vernissage. Monitoramento ativo da equipe Taj Mahal.",
      linked: "EXC-OP-0741"
    },
    {
      code: "EXC-DOS-0008",
      title: "Chroma Importação e Pigmentos Ltda.",
      type: "ORGANIZAÇÃO",
      status: "EM INVESTIGAÇÃO",
      summary: "Empresa de fachada identificada na cadeia de distribuição do material pigmentado associado à operação Vernissage. Os verdadeiros responsáveis pela empresa permanecem desconhecidos.",
      linked: "EXC-INC-0811"
    }
  ];

  const artifacts = [
    {
      code: "EXC-ART-0001",
      title: "Pigmento Paranormal (Lote Chroma)",
      category: "EVIDÊNCIA",
      status: "EM CUSTÓDIA",
      risk: "CRÍTICO",
      custody: "Cofre de Contenção, Base Taj Mahal",
      summary: "Tinta de origem paranormal distribuída por empresa de fachada cujos responsáveis ainda não foram identificados. O contato prolongado induz colapsos emocionais e alimenta a entidade conhecida como Corpo do Sentir. Amostras recolhidas permanecem sob análise.",
      linked: "EXC-OP-0741"
    },
    {
      code: "EXC-ART-0002",
      title: "Sigilo Ritual Compartilhado",
      category: "EVIDÊNCIA",
      status: "EM ANÁLISE",
      risk: "ALTO",
      custody: "Arquivo Central (registro fotográfico)",
      summary: "Marca ritual recorrente identificada em cenas de operações distintas, sem relação aparente entre si. A repetição do padrão sugere uma assinatura comum e uma origem coordenada. Significado ainda não determinado.",
      linked: ""
    },
    {
      code: "EXC-ART-0003",
      title: "Obras Pigmentadas da Galeria",
      category: "EVIDÊNCIA",
      status: "APREENDIDO",
      risk: "ALTO",
      custody: "Depósito Seguro, San Francisco",
      summary: "Conjunto de telas produzidas com o pigmento paranormal e expostas ao público. Observadores relataram reações emocionais intensas e, em alguns casos, perda de controle. Mantidas isoladas e sem acesso civil.",
      linked: "EXC-DOS-0007"
    },
    {
      code: "EXC-ART-0004",
      title: "Registros de Importação da Chroma",
      category: "EVIDÊNCIA",
      status: "EM ANÁLISE",
      risk: "MODERADO",
      custody: "Setor de Inteligência",
      summary: "Documentação contábil e de embarque da empresa de fachada, recuperada durante a investigação. Indica rotas de distribuição do pigmento e possíveis intermediários. Autenticidade parcialmente confirmada.",
      linked: "EXC-DOS-0008"
    },
    {
      code: "EXC-ART-0005",
      title: "Fragmento de Excalibur",
      category: "RELÍQUIA",
      status: "DESAPARECIDO",
      risk: "INDETERMINADO",
      custody: "Paradeiro desconhecido",
      summary: "Fragmento atribuído à lâmina que deu origem ao nome da Fundação. Seu último registro de custódia data de décadas atrás. A confirmação de autenticidade nunca foi concluída.",
      linked: ""
    },
    {
      code: "EXC-ART-0006",
      title: "Fragmento da Távola Redonda",
      category: "RELÍQUIA",
      status: "EM CUSTÓDIA",
      risk: "MODERADO",
      custody: "Arquivo Histórico da Fundação",
      summary: "Pedaço de madeira escurecida associado à mesa dos cavaleiros originais. Exibe leve ressonância com a Membrana quando em contato com agentes de nível elevado. Acesso restrito.",
      linked: ""
    },
    {
      code: "EXC-ART-0007",
      title: "Códice de Merlin",
      category: "RELÍQUIA",
      status: "RESTRITO",
      risk: "ALTO",
      custody: "Índice Merlin (acesso por autorização)",
      summary: "Manuscrito que serviu de base para o sistema de catalogação paranormal da Fundação. Partes do texto permanecem ilegíveis para qualquer leitor. Consulta integral é limitada ao alto escalão.",
      linked: ""
    },
    {
      code: "EXC-ART-0008",
      title: "Cálice de Avalon",
      category: "RELÍQUIA",
      status: "EM CUSTÓDIA",
      risk: "ALTO",
      custody: "Câmara Selada, localização não divulgada",
      summary: "Relíquia de origem lendária cuja natureza exata não foi estabelecida. Registros antigos descrevem efeitos imprevisíveis sobre quem o manuseia. Nenhum teste recente foi autorizado.",
      linked: ""
    },
    {
      code: "EXC-ART-0009",
      title: "Manto de Morgana",
      category: "RELÍQUIA",
      status: "NÃO LOCALIZADO",
      risk: "INDETERMINADO",
      custody: "Sem registro atual",
      summary: "Peça mencionada em documentos da primeira geração da Fundação. Teria a capacidade de ocultar seu portador de percepção sobrenatural. Existência jamais confirmada em campo.",
      linked: ""
    },
    {
      code: "EXC-ART-0010",
      title: "Sensor de Flutuação de Membrana",
      category: "EQUIPAMENTO",
      status: "EM SERVIÇO",
      risk: "BAIXO",
      custody: "Equipamento padrão de campo",
      summary: "Dispositivo portátil que mede variações na Membrana em tempo real. Utilizado para localizar pontos de atividade paranormal antes do contato. Leituras sofrem interferência próximas a rituais ativos.",
      linked: ""
    },
    {
      code: "EXC-ART-0011",
      title: "Selo de Contenção Tipo-II",
      category: "EQUIPAMENTO",
      status: "EM SERVIÇO",
      risk: "BAIXO",
      custody: "Equipamento padrão de campo",
      summary: "Lacre ritualístico aplicado a objetos e locais após a neutralização de uma ameaça. Impede a propagação residual por tempo limitado. Exige renovação periódica por equipe qualificada.",
      linked: ""
    },
    {
      code: "EXC-ART-0012",
      title: "Terminal Portátil Avalon",
      category: "EQUIPAMENTO",
      status: "EM SERVIÇO",
      risk: "BAIXO",
      custody: "Distribuído por agente",
      summary: "Terminal criptografado que conecta o agente em campo à Rede Avalon e ao Arquivo Central. Registra automaticamente observações e imagens. Possui apagamento remoto em caso de perda.",
      linked: ""
    },
    {
      code: "EXC-ART-0013",
      title: "Kit de Coleta Ectoplasmática",
      category: "EQUIPAMENTO",
      status: "EM SERVIÇO",
      risk: "MODERADO",
      custody: "Equipes de recolhimento",
      summary: "Conjunto de recipientes e reagentes destinado à coleta segura de resíduos paranormais. Amostras devem ser seladas em até quinze minutos. Manuseio incorreto pode causar contaminação.",
      linked: ""
    },
    {
      code: "EXC-ART-0014",
      title: "Lanterna de Contenção Espectral",
      category: "EQUIPAMENTO",
      status: "EM TESTE",
      risk: "MODERADO",
      custody: "Divisão de Pesquisa e Desenvolvimento",
      summary: "Protótipo que emite luz calibrada capaz de limitar a movimentação de entidades menores. Ainda em avaliação quanto à segurança do operador. Uso em campo depende de autorização.",
      linked: ""
    }
  ];

  const reports = [
    {
      code: "EXC-REL-0001",
      title: "Relatório de Campo: Residência Abandonada, Minas Gerais",
      type: "CAMPO",
      author: "Equipe de Resposta Inicial",
      date: "10/02",
      seal: "RESERVADO",
      status: "ARQUIVADO",
      summary: "Vistoria realizada em imóvel desocupado após reclamações recorrentes de ruídos e vultos. A presença de entidade não catalogada foi confirmada e o local foi tratado com procedimento padrão de neutralização. Recomenda-se observação periódica do imóvel pelos próximos ciclos.",
      linked: "EXC-INC-0803"
    },
    {
      code: "EXC-REL-0002",
      title: "Relatório Final: Operação Maré Alta",
      type: "CAMPO",
      author: "Equipe Taj Mahal",
      date: "25/03",
      seal: "RESERVADO",
      status: "ARQUIVADO",
      summary: "Encerramento da operação conduzida no litoral da Costa Leste. A criatura de comportamento predatório anômalo foi contida e os avistamentos cessaram desde então. Todo o material de campo foi catalogado e transferido ao arquivo, com acesso liberado a agentes autorizados.",
      linked: "EXC-OP-0319"
    },
    {
      code: "EXC-REL-0003",
      title: "Relatório Preliminar: Operação Vernissage",
      type: "CAMPO",
      author: "Isabella Ramos (Equipe Taj Mahal)",
      date: "04/05",
      seal: "CONFIDENCIAL",
      status: "EM REVISÃO",
      summary: "Primeiro balanço da operação em San Francisco. Os episódios de colapso emocional apresentam correlação direta com contato prolongado com o material pigmentado exposto em galeria. A origem do pigmento permanece indeterminada e a equipe segue mapeando os indivíduos afetados.",
      linked: "EXC-OP-0741"
    },
    {
      code: "EXC-REL-0004",
      title: "Vistoria Técnica: Estação de Rádio Desativada",
      type: "CAMPO",
      author: "Equipe de Reconhecimento",
      date: "29/01",
      seal: "OSTENSIVO",
      status: "ARQUIVADO",
      summary: "Inspeção de estação desativada onde foram relatadas transmissões sem fonte aparente. O equipamento restante apresentava deterioração compatível com falha elétrica residual e nenhuma atividade paranormal foi detectada. Ocorrência classificada como descartada.",
      linked: "EXC-INC-0806"
    },
    {
      code: "EXC-REL-0005",
      title: "Relatório de Campo: Propriedade Rural, Região Não Divulgada",
      type: "CAMPO",
      author: "Equipe de Reconhecimento",
      date: "17/06",
      seal: "RESERVADO",
      status: "RECEBIDO",
      summary: "Coleta inicial de amostras e registro fotográfico após mortandade incomum de animais de criação. Não há conclusão sobre a causa e o caso aguarda classificação formal. Recomenda-se segunda visita com apoio do setor de análise.",
      linked: "EXC-INC-0807"
    },
    {
      code: "EXC-REL-0006",
      title: "Análise Laboratorial: Pigmento Recolhido",
      type: "ANÁLISE",
      author: "Departamento de Análise de Materiais",
      date: "08/05",
      seal: "CONFIDENCIAL",
      status: "EM REVISÃO",
      summary: "Exame das amostras recolhidas durante a Operação Vernissage. A composição não corresponde a nenhum pigmento comercial conhecido e apresenta reação anômala à presença humana. A exposição prolongada é considerada risco elevado até que novos testes sejam concluídos.",
      linked: "EXC-ART-0001"
    },
    {
      code: "EXC-REL-0007",
      title: "Perfil Preliminar: Corpo do Sentir",
      type: "ANÁLISE",
      author: "Divisão de Estudo de Entidades",
      date: "12/05",
      seal: "CONFIDENCIAL",
      status: "EM ANÁLISE",
      summary: "Entidade que se alimenta de energia emocional coletiva, associada ao material pigmentado de San Francisco. A extensão total da sua manifestação ainda não foi determinada. O perfil será revisado conforme novos dados de campo forem recebidos.",
      linked: "EXC-DOS-0003"
    },
    {
      code: "EXC-REL-0008",
      title: "Rastreamento Financeiro: Chroma Importação e Pigmentos",
      type: "ANÁLISE",
      author: "Setor de Inteligência",
      date: "02/09",
      seal: "RESTRITO",
      status: "EM ANÁLISE",
      summary: "Levantamento das movimentações da empresa identificada na cadeia de distribuição do pigmento. A estrutura societária indica empresa de fachada, com rotas de importação pouco usuais. Os responsáveis pela empresa e a origem do capital permanecem desconhecidos.",
      linked: "EXC-DOS-0008"
    },
    {
      code: "EXC-REL-0009",
      title: "Estudo de Padrão: Marca Ritual Recorrente",
      type: "ANÁLISE",
      author: "Setor de Inteligência",
      date: "20/05",
      seal: "RESTRITO",
      status: "EM ANÁLISE",
      summary: "Comparação do registro fotográfico de uma marca ritual observada em cenas de operações distintas. A repetição do padrão sugere assinatura comum, mas o significado e a origem permanecem desconhecidos. O estudo continua em aberto.",
      linked: "EXC-ART-0002"
    },
    {
      code: "EXC-REL-0010",
      title: "Análise de Sinal: Torre de Transmissão Regional",
      type: "ANÁLISE",
      author: "Divisão Técnica",
      date: "11/08",
      seal: "OSTENSIVO",
      status: "ARQUIVADO",
      summary: "Medição da interferência eletromagnética registrada em torre de transmissão. A fonte foi isolada e o fenômeno encontra-se contido, sem risco residual para a infraestrutura vizinha. Monitoramento rotineiro mantido.",
      linked: "EXC-INC-0810"
    },
    {
      code: "EXC-REL-0011",
      title: "Revisão Trimestral da Membrana",
      type: "COMUNICADO",
      author: "Conselho de Monitoramento",
      date: "01/10",
      seal: "OSTENSIVO",
      status: "PUBLICADO",
      summary: "A Membrana permanece estável no período avaliado, sem rupturas registradas. O aumento de atividade em múltiplas regiões segue acompanhado e não altera a classificação geral. Novas leituras serão divulgadas no próximo ciclo.",
      linked: ""
    },
    {
      code: "EXC-REL-0012",
      title: "Comunicado: Protocolo de Contenção Atualizado",
      type: "COMUNICADO",
      author: "Comando",
      date: "15/09",
      seal: "RESERVADO",
      status: "PUBLICADO",
      summary: "Atualização do procedimento de aplicação e renovação dos selos de contenção Tipo-II. Equipes de campo devem conferir a validade dos selos a cada intervenção. O procedimento anterior fica suspenso a partir desta data.",
      linked: "EXC-ART-0011"
    },
    {
      code: "EXC-REL-0013",
      title: "Aviso de Segurança: Tentativas de Acesso Externo",
      type: "COMUNICADO",
      author: "Segurança da Informação",
      date: "22/10",
      seal: "OSTENSIVO",
      status: "PUBLICADO",
      summary: "Foram bloqueadas diversas tentativas de acesso externo à Rede Avalon. Nenhum dado foi comprometido e o Canal Excalibur segue seguro. Agentes devem evitar compartilhar credenciais e relatar qualquer comportamento incomum nos terminais.",
      linked: ""
    },
    {
      code: "EXC-REL-0014",
      title: "Escala de Equipes e Cobertura Regional",
      type: "COMUNICADO",
      author: "Coordenação Operacional",
      date: "28/10",
      seal: "RESERVADO",
      status: "PUBLICADO",
      summary: "A Equipe Alpha segue em operação e a Equipe Delta mantém investigação ativa. O Suporte Remoto permanece disponível para todas as frentes. Pedidos de reforço devem ser encaminhados pela coordenação.",
      linked: ""
    }
  ];

  const history = [
    {
      code: "EXC-HIS-0001",
      title: "██████████",
      era: "ORIGENS",
      period: "████████",
      seal: "RESTRITO",
      status: "CLASSIFICADO",
      restricted: true
    },
    {
      code: "EXC-HIS-0002",
      title: "██████████",
      era: "ORIGENS",
      period: "████████",
      seal: "RESTRITO",
      status: "CLASSIFICADO",
      restricted: true
    },
    {
      code: "EXC-HIS-0003",
      title: "██████████",
      era: "ORIGENS",
      period: "████████",
      seal: "RESTRITO",
      status: "CLASSIFICADO",
      restricted: true
    },
    {
      code: "EXC-HIS-0004",
      title: "██████████",
      era: "ORIGENS",
      period: "████████",
      seal: "RESTRITO",
      status: "CLASSIFICADO",
      restricted: true
    },
    {
      code: "EXC-HIS-0005",
      title: "██████████",
      era: "CONSOLIDAÇÃO",
      period: "████████",
      seal: "RESTRITO",
      status: "CLASSIFICADO",
      restricted: true
    },
    {
      code: "EXC-HIS-0006",
      title: "██████████",
      era: "CONSOLIDAÇÃO",
      period: "████████",
      seal: "RESTRITO",
      status: "CLASSIFICADO",
      restricted: true
    },
    {
      code: "EXC-HIS-0007",
      title: "██████████",
      era: "CONSOLIDAÇÃO",
      period: "████████",
      seal: "RESTRITO",
      status: "CLASSIFICADO",
      restricted: true
    },
    {
      code: "EXC-HIS-0008",
      title: "██████████",
      era: "CONSOLIDAÇÃO",
      period: "████████",
      seal: "RESTRITO",
      status: "CLASSIFICADO",
      restricted: true
    },
    {
      code: "EXC-HIS-0009",
      title: "Criação da Rede Avalon",
      era: "ERA MODERNA",
      period: "Final do Século XX",
      location: "Instalações centrais",
      seal: "OSTENSIVO",
      status: "PRESERVADO",
      summary: "Digitalização do acervo e criação da rede interna de comunicação segura entre as equipes. Marca a transição do arquivo físico para o sistema atual. A migração foi concluída sem perdas relevantes de dados.",
      linked: ""
    },
    {
      code: "EXC-HIS-0010",
      title: "Substituição do Protocolo de Contenção Tipo-I",
      era: "ERA MODERNA",
      period: "Século XX",
      location: "Todas as bases",
      seal: "RESERVADO",
      status: "PRESERVADO",
      summary: "O protocolo de contenção original foi substituído após falhas registradas em operações de campo. O novo modelo, de selos Tipo-II, passou a ser o padrão da Fundação. O procedimento antigo foi retirado de uso.",
      linked: "EXC-ART-0011"
    },
    {
      code: "EXC-HIS-0011",
      title: "Episódio de Instabilidade Histórica da Membrana",
      era: "ERA MODERNA",
      period: "Datação omitida",
      location: "Informação omitida",
      seal: "RESTRITO",
      status: "LACRADO",
      summary: "Registro sobre um período de instabilidade severa da Membrana, mencionado apenas em referências cruzadas. O conteúdo integral permanece lacrado e é acessível somente ao comando. Consulta exige autorização expressa.",
      linked: ""
    },
    {
      code: "EXC-HIS-0012",
      title: "Operação Maré Alta: Dados Arquivados",
      era: "ERA MODERNA",
      period: "Ciclo anterior ao atual",
      location: "Costa Leste dos Estados Unidos",
      seal: "OSTENSIVO",
      status: "PRESERVADO",
      summary: "Material de campo, relatórios e amostras da operação encerrada no litoral, transferidos ao arquivo após a conclusão. É o registro mais recente a ter sido incorporado ao acervo histórico. Acesso liberado a agentes autorizados.",
      linked: "EXC-OP-0319"
    }
  ];

  const agents = [
  {
    code: "EXC-0204",
    name: "Lina Ward",
    status: "ATIVO",
    access: "COMANDO",
    team: "Olho de Avalon",
    specialty: "Infiltração Digital",

    profile:
      "Lina é a filha de um delegado de polícia que costumava cooperar com um dos nossos agentes. Entrou na Fundação Excalibur com cerca de 17 anos após ser salva por este agente da organização. Foi designada a uma equipe experimental formada por ele e se mostrou muito promissora, atuando no fornecimento de informações e apoio tecnológico. Perdeu os movimentos das pernas após um ataque de ocultista perigoso.",

    missions: [],

    restricted: {
      access: "COMANDO",
      evaluation:
        "Apresenta desempenho elevado ao agir em momentos de crise, mantendo a calma e procurando a melhor forma de resolver. Sempre prestativa e gentil com os agentes.",
      notes: "",
      observations: ""
    }
  },

 {
    code: "EXC-0312",
    name: "Vilma Binkley",
    status: "ATIVO",
    access: "ANALISTA",
    team: "Gangue do Mistério",
    specialty: "Investigação",

    profile:
      "Vilma Binkley é uma jovem uma agente especialista em investigação, capaz de enxergar coisas que os outros não vêem (menos quando seus óculos caem) Quando ainda estava na escola ela e seus grupo de amigos tinham um club de investigação local visando desmascarar o paranormal. Em uma de suas investigações o grupo se deparou com algo que não estavam preparados. Encontraram um cãozinho que estava fugindo de algo. Um dos integrantes pegou o cão e acabou descobrindo que ele era mais inteligente que o normal... Ele falava. Em meio a esta situação avistamentos de criaturas no local. Durante as investigações perceberam que não era só alguém espalhando rumores ou fantasiado, o que levou eles a correr risco quando a criatura foi para cima deles. Para sorte das crianças um agente da Excalibur estava no local e os ajudou. Após serem salvos, se recusaram a deixar o cão ser levado até a Excalibur. Hoje o grupo atua como uma das principais equipes de campo, conseguindo manter em segredo a existência do paranormal para a grande mídia.",

    missions: [],

    restricted: {
      access: "COMANDO",
      evaluation:
        "",
      notes: "",
      observations: ""
    }
  },

 {
    code: "EXC-0313",
    name: "Freduardo James",
    status: "ATIVO",
    access: "AGENTE",
    team: "Gangue do Mistério",
    specialty: "Combatente/Armadilheiro",

    profile:
      "Freduardo James, ou apenas Fred para os mais próximos, é um jovem agente especialista em criar armadilhas (quase) infalíveis. Quando ainda estava na escola ela e seus grupo de amigos tinham um club de investigação local visando desmascarar o paranormal. Em uma de suas investigações o grupo se deparou com algo que não estavam preparados. Encontraram um cãozinho que estava fugindo de algo. Um dos integrantes pegou o cão e acabou descobrindo que ele era mais inteligente que o normal... Ele falava. Em meio a esta situação avistamentos de criaturas no local. Durante as investigações perceberam que não era só alguém espalhando rumores ou fantasiado, o que levou eles a correr risco quando a criatura foi para cima deles. Para sorte das crianças um agente da Excalibur estava no local e os ajudou. Após serem salvos, se recusaram a deixar o cão ser levado até a Excalibur. Hoje o grupo atua como uma das principais equipes de campo, conseguindo manter em segredo a existência do paranormal para a grande mídia.",

    missions: [],

    restricted: {
      access: "COMANDO",
      evaluation:
        "",
      notes: "",
      observations: ""
    }
  },

 {
    code: "EXC-0314",
    name: "Delphina Bell",
    status: "ATIVO",
    access: "AGENTE",
    team: "Gangue do Mistério",
    specialty: "Negociação/Isca",

    profile:
      "Delphine Bell, é uma jovem agente especialista em criar distrações (a donzela indefesa), negociação e combate marcial. Quando ainda estava na escola ela e seus grupo de amigos tinham um club de investigação local visando desmascarar o paranormal. Em uma de suas investigações o grupo se deparou com algo que não estavam preparados. Encontraram um cãozinho que estava fugindo de algo. Um dos integrantes pegou o cão e acabou descobrindo que ele era mais inteligente que o normal... Ele falava. Em meio a esta situação avistamentos de criaturas no local. Durante as investigações perceberam que não era só alguém espalhando rumores ou fantasiado, o que levou eles a correr risco quando a criatura foi para cima deles. Para sorte das crianças um agente da Excalibur estava no local e os ajudou. Após serem salvos, se recusaram a deixar o cão ser levado até a Excalibur. Hoje o grupo atua como uma das principais equipes de campo, conseguindo manter em segredo a existência do paranormal para a grande mídia.",

    missions: [],

    restricted: {
      access: "COMANDO",
      evaluation:
        "",
      notes: "",
      observations: ""
    }
  },

 {
    code: "EXC-0315",
    name: "Norberto 'Linguiça' Rogério",
    status: "ATIVO",
    access: "AGENTE",
    team: "Gangue do Mistério",
    specialty: "Ocultista",

    profile:
      "Norberto Rogério, ou Linguiça, como é mais conhecido por seus amigo é uma jovem agente que se dedicou em conhecimentos ocultistas, sempre acreditando que o paranormal existia, mas sem grandes envolvimentos até se tornar um agente. Quando ainda estava na escola ela e seus grupo de amigos tinham um club de investigação local visando desmascarar o paranormal. Em uma de suas investigações o grupo se deparou com algo que não estavam preparados. Encontraram um cãozinho que estava fugindo de algo. Um dos integrantes pegou o cão e acabou descobrindo que ele era mais inteligente que o normal... Ele falava. Em meio a esta situação avistamentos de criaturas no local. Durante as investigações perceberam que não era só alguém espalhando rumores ou fantasiado, o que levou eles a correr risco quando a criatura foi para cima deles. Para sorte das crianças um agente da Excalibur estava no local e os ajudou. Após serem salvos, se recusaram a deixar o cão ser levado até a Excalibur. Hoje o grupo atua como uma das principais equipes de campo, conseguindo manter em segredo a existência do paranormal para a grande mídia.",

    missions: [],

    restricted: {
      access: "COMANDO",
      evaluation:
        "",
      notes: "",
      observations: ""
    }
  },
    
  {
    code: "EXC-1013",
    name: "Clive Müller",
    status: "EM CAMPO",
    access: "AGENTE",
    team: "Taj Mahal",
    specialty: "Tecnologia / Análise Digital",
    profile: "Clive estava na semana de congresso universitário quando encontrou uma placa de circuitos que parecia ser tecnologia elevada. Ao tentar usá-la num computador um ser de energia se manifestou. O rapaz não se lembra de nada depois disso, apenas que a maioria de seus amigos foram mortos e sua namorada desapareceu. A criatura parace ter uma rixa pessoal com ele. Foi recrutado para excalibur após realizar diversas buscas na internet.",
    missions: [
      "Teatro de Bonecas",
      "Sea of Madness",
      "Vernissage"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-1214",
    name: "Gonzales ",
    status: "ATIVO",
    access: "COMANDO",
    team: "",
    specialty: "Especialista/Distribuição de missão",
    profile: "",
    missions: [],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },
    
  {
    code: "EXC-1249",
    name: "Max Park",
    status: "ATIVO",
    access: "ANALISTA",
    team: "Scriptorium",
    specialty: "Ocultismo",
    profile: "",
    missions: [],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-1288",
    name: "Marcus Akello",
    status: "ATIVO",
    access: "ANALISTA",
    team: "",
    specialty: "Combate a curta distância",
    profile: "Originário de Uganda",
    missions: [],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-1297",
    name: "Jules",
    status: "ATIVO",
    access: "ANALISTA",
    team: "",
    specialty: "Ocultista de campo/Energia",
    profile: "",
    missions: [],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-1314",
    name: "Jordan",
    status: "ATIVO",
    access: "ANALISTA",
    team: "",
    specialty: "Negociação",
    profile: "",
    missions: [],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },
    
   {
    code: "EXC-1288",
    name: "Marcus Akello",
    status: "ATIVO",
    access: "ANALISTA",
    team: "",
    specialty: "Combate a curta distância",
    profile: "Originário de Uganda",
    missions: [],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },
    
  {
    code: "EXC-2146",
    name: "Elora Avalon",
    status: "EM CAMPO",
    access: "AGENTE",
    team: "Não designada",
    specialty: "Operações de Campo",
    profile: "Elora Avalon era uma policial dedicada na Escócia, dedicada a encontrar seus pais desaparecidos, estava sempre atenta a qualquer coisa que fosse estranha. Ela acompanhava o blog de uma parapsicóloga que relatava histórias estranhas. Quando não houve nenhum post em semanas, decidiu investigar e foi quando descobriu sobre a existêcia do paranormal e foi recrutada por William",
    missions: [
      "Sonhos Eternos",
      "Férias Tropicais",
      "Gostosuras ou Travessuras",
      "Presa de prata",
      "Operação Cripta"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-2147",
    name: "Joana Vianney",
    status: "EM CAMPO",
    access: "AGENTE",
    team: "Taj Mahal",
    specialty: "Campo / Ocultismo",
    profile: "A médica forense, Joana Vianney, tinha uma vida tranquila, mas algo sempre a incomodou. Lendo um blog de uma parapsicóloga que relatava histórias estranhas começou a investigar sobre a origem delas, até que a autora desaparece e Joana decide ir investigar. Se deparando com um caso onde pessoas entravam em coma permanente, seu primeiro contato com o paranormal. Foi recrutada por William após o ocorrido",
    missions: [
      "Sonhos Eternos",
      "Férias Tropicais",
      "Gostosuras ou Travessuras",
      "Presa de prata",
      "Sea of Madness",
      "Vernissage"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-2148",
    name: "John Tiltor",
    status: "CAÍDO",
    access: "AGENTE",
    team: "Prélude",
    specialty: "Campo / Ocultismo",
    profile: "John Tiltor era um jornalista que teve seu primeiro contato com o paranormal ainda muito jovem, dentro de sua própria casa. Só veio se tornar um agente quando foi investigar casos de pessoas que pegavam no sono e não mais acordavam. Foi recrutado por William após esta missão. Caído em missão, durante o confronto com uma criatura não identificada",
    missions: [
      "Sonhos Eternos",
      "Férias Tropicais",
      "Gostosuras ou Travessuras",
      "Presa de prata"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-2189",
    name: "Hector Ignacius",
    status: "CAÍDO",
    access: "AGENTE",
    team: "Prélude",
    specialty: "Campo / Infiltração",
    profile: "Hector Ignatius era um criminoso da américa do sul, que foi recrutado pelo agente Santiago Hernandez durante um incidente com uma criatura que foi atribuído o nome de chupa-cabra. Logo recebeu alguns treinamento, foi alocado na equipe Prélude que foi enviada para investigar acontecimentos no Maine. Caído em missão, durante o confronto com uma criatura não identificada",
    missions: [
      "Gostosuras ou Travessuras",
      "Presa de prata"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

{
  code: "EXC-4044",
  name: "Akane Hayashi",
  status: "████████",
  access: "COMANDO",
  team: "████████",
  specialty: "Combate",

  isLegend: true,

  profile:
    "A existência desta agente nunca foi oficialmente confirmada pela Fundação Excalibur. Rumores sobre sua atuação circulam entre agentes veteranos há anos, embora nenhum registro fotográfico ou testemunho formal tenha sido autenticado.",

  missions: [
    "████████",
    "████████",
    "████████"
  ],

  restricted: {
    access: "DIRETORIA",
    evaluation: "Registro indisponível.",
    notes: "Arquivo mantido sob inconsistência permanente.",
    observations: "Este registro não deveria aparecer para agentes de campo."
  }
},
    
  {
    code: "EXC-7166",
    name: "Maurice M. Mahmoudi",
    status: "ATIVO",
    access: "AGENTE",
    team: "Taj Mahal",
    specialty: "Operações Táticas",
    profile: "",
    missions: [
      "Teatro de Bonecas",
      "Sea of Madness",
      "Vernissage"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-7167",
    name: "Ash",
    status: "EM CAMPO",
    access: "AGENTE",
    team: "Taj Mahal",
    specialty: "Ocultismo",
    profile: "",
    missions: [
      "Teatro de Bonecas",
      "Sea of Madness",
      "Vernissage"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-7168",
    name: "Robert Drake",
    status: "COMPROMETIDO",
    access: "AGENTE",
    team: "Taj Mahal",
    specialty: "Combate Tático",
    profile: "",
    missions: [
      "Teatro de Bonecas",
      "Sea of Madness"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-7175",
    name: "Isabella Ramos",
    status: "EM CAMPO",
    access: "AGENTE",
    team: "Taj Mahal",
    specialty: "Ocultista / Pintura",
    profile: "",
    missions: [],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  },

  {
    code: "EXC-7812",
    name: "Alex Volkov",
    status: "EM CAMPO",
    access: "AGENTE",
    team: "Taj Mahal",
    specialty: "Operações de Campo",
    profile: "",
    missions: [
      "Sea of Madness",
      "Vernissage"
    ],
    restricted: {
      access: "COMANDO",
      evaluation: "",
      notes: "",
      observations: ""
    }
  }
];

  const contentArea = document.getElementById("content-area");
  const overviewBtn = document.getElementById("overviewBtn");
  const missionsBtn = document.getElementById("missionsBtn");
  const incidentsBtn = document.getElementById("incidentsBtn");
  const dossiersBtn = document.getElementById("dossiersBtn");
  const artifactsBtn = document.getElementById("artifactsBtn");
  const reportsBtn = document.getElementById("reportsBtn");
  const historyBtn = document.getElementById("historyBtn");
  const agentsBtn = document.getElementById("agentsBtn");
  const menuButtons = document.querySelectorAll(".menu-button");

  const missionModal = document.getElementById("missionModal");
  const closeMissionModal = document.getElementById("closeMissionModal");

  const incidentModal = document.getElementById("incidentModal");
  const closeIncidentModal = document.getElementById("closeIncidentModal");

  const dossierModal = document.getElementById("dossierModal");
  const closeDossierModal = document.getElementById("closeDossierModal");

  const artifactModal = document.getElementById("artifactModal");
  const closeArtifactModal = document.getElementById("closeArtifactModal");

  const reportModal = document.getElementById("reportModal");
  const closeReportModal = document.getElementById("closeReportModal");

  const historyModal = document.getElementById("historyModal");
  const closeHistoryModal = document.getElementById("closeHistoryModal");

  const agentModal = document.getElementById("agentModal");
  const closeAgentModal = document.getElementById("closeAgentModal");

  let akaneTimers = [];
  let activeDossierType = "ENTIDADE";
  let activeArtifactCategory = "EVIDÊNCIA";
  let activeArtifactPage = 1;
  const artifactsPerPage = 4;
  let activeReportType = "CAMPO";
  let activeReportPage = 1;
  const reportsPerPage = 4;
  let activeHistoryEra = "ORIGENS";
  let activeHistoryPage = 1;
  const historyPerPage = 4;
  
  // ===== Números do painel: calculados a partir dos dados =====
  (function updateDashboardStats() {
    const closedStatuses = ["ENCERRADO", "CONTIDO", "ARQUIVADO", "DESCARTADO"];
    const activeIncidents = incidents.filter(function (incident) {
      return closedStatuses.indexOf(incident.status) === -1;
    });

    const pending = activeIncidents.filter(function (incident) {
      return incident.status === "AGUARDANDO CLASSIFICAÇÃO";
    }).length;

    const escalated = activeIncidents.filter(function (incident) {
      return incident.status === "ESCALONADO";
    }).length;

    const activeMissions = missions.filter(function (mission) {
      return mission.status !== "ARQUIVADA";
    });

    const fieldAgents = [];
    activeMissions.forEach(function (mission) {
      (mission.agents || []).forEach(function (name) {
        if (fieldAgents.indexOf(name) === -1) { fieldAgents.push(name); }
      });
    });

    const pad2 = function (n) { return String(n).padStart(2, "0"); };
    const setStat = function (id, value) {
      const el = document.getElementById(id);
      if (el) { el.textContent = pad2(value); }
    };

    setStat("statAlerts", pending + escalated);
    setStat("statIncidents", activeIncidents.length);
    setStat("statOps", activeMissions.length);
    setStat("statAgents", fieldAgents.length);

    const words = ["Nenhum", "Um", "Dois", "Três", "Quatro", "Cinco"];
    const alertEl = document.getElementById("alertPending");
    if (alertEl) {
      if (pending === 0) {
        alertEl.textContent = "Nenhum incidente aguarda classificação.";
      } else if (pending === 1) {
        alertEl.textContent = "Um incidente aguarda classificação.";
      } else {
        alertEl.textContent = (words[pending] || String(pending)) + " incidentes aguardam classificação.";
      }
    }
  })();

  // ===== Estado da Membrana =====
  // Para mudar o estado do mundo, troque SOMENTE a linha abaixo por um destes:
  // "ESTÁVEL" (verde) | "ALERTA" (amarelo) | "INSTÁVEL" (laranja) | "CRÍTICO" (vermelho, pulsando)
  const membraneState = "ESTÁVEL";

  const membraneLevels = {
    "ESTÁVEL": "membrane-stable",
    "ALERTA": "membrane-alert",
    "INSTÁVEL": "membrane-unstable",
    "CRÍTICO": "membrane-critical"
  };

  (function applyMembraneState() {
    const levelClass = membraneLevels[membraneState] || "membrane-stable";
    const label = membraneLevels[membraneState] ? membraneState : "ESTÁVEL";

    contentArea.querySelectorAll(".membrane-box, .membrane-text").forEach(function (el) {
      el.classList.remove("membrane-stable", "membrane-alert", "membrane-unstable", "membrane-critical");
      el.classList.add(levelClass);
      if (el.classList.contains("membrane-text")) { el.textContent = label; }
    });
  })();

  contentArea.querySelector(".data-grid").insertAdjacentHTML("afterend", buildIncidentMapPanel());

  const overviewContent = contentArea.innerHTML;
  bindIncidentMap();

  function setActiveButton(activeButton) {
    menuButtons.forEach(function (button) {
      button.classList.remove("active");
    });

    activeButton.classList.add("active");
  }

  function renderMissionsTable() {
    const rows = missions.map(function (mission) {
      const rowClass = mission.clickable ? "clickable-row" : "locked-row";

      return `
        <tr class="${rowClass}" data-code="${mission.code}">
          <td>${mission.code}</td>
          <td>${mission.codename}</td>
          <td>${mission.status}</td>
          <td>${mission.access}</td>
        </tr>
      `;
    }).join("");

    contentArea.innerHTML = `
      <section class="database-panel">
        <div class="panel-header">
          <h2>MISSÕES OPERACIONAIS</h2>
          <span>EXCALIBUR DATABASE</span>
        </div>

        <table class="mission-table">
          <thead>
            <tr>
              <th>CÓDIGO</th>
              <th>CODINOME</th>
              <th>STATUS</th>
              <th>ACESSO</th>
            </tr>
          </thead>

          <tbody>
            ${rows}
          </tbody>
        </table>
      </section>
    `;

    document.querySelectorAll(".clickable-row").forEach(function (row) {
      row.addEventListener("click", function () {
        const code = row.getAttribute("data-code");
        const mission = missions.find(function (item) {
          return item.code === code;
        });

        openMissionModal(mission);
      });
    });
  }

  function renderIncidentsList() {
    const rows = incidents.map(function (incident) {
      return `
        <tr class="clickable-row" data-code="${incident.code}">
          <td>${incident.code}</td>
          <td>${incident.title}</td>
          <td>${incident.status}</td>
        </tr>
      `;
    }).join("");

    contentArea.innerHTML = `
      <section class="database-panel">
        <div class="panel-header">
          <h2>INCIDENTES REGISTRADOS</h2>
          <span>EXCALIBUR OCCURRENCE LOG</span>
        </div>

        <table class="mission-table">
          <thead>
            <tr>
              <th>CÓDIGO</th>
              <th>DESIGNAÇÃO</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            ${rows}
          </tbody>
        </table>
      </section>
    `;

    document.querySelectorAll(".clickable-row").forEach(function (row) {
      row.addEventListener("click", function () {
        const code = row.getAttribute("data-code");
        const incident = incidents.find(function (item) {
          return item.code === code;
        });

        if (incident) {
          openIncidentModal(incident);
        }
      });
    });
  }

  function findLinkedMission(incident) {
    if (!incident.relatedMission) { return null; }
    const match = incident.relatedMission.match(/EXC-OP-\d{4}/);
    if (!match) { return null; }
    return missions.find(function (mission) { return mission.code === match[0]; }) || null;
  }

  function openIncidentModal(incident) {
    document.getElementById("modalIncidentCode").textContent = incident.code;
    document.getElementById("modalIncidentName").textContent = incident.title;
    document.getElementById("modalIncidentStatus").textContent = incident.status;
    document.getElementById("modalIncidentThreat").textContent = incident.threatLevel || "INDETERMINADA";
    document.getElementById("modalIncidentLocation").textContent = incident.location || "NÃO DISPONÍVEL";
    document.getElementById("modalIncidentDate").textContent = incident.date || "NÃO DISPONÍVEL";
    document.getElementById("modalIncidentSummary").textContent = incident.summary || "Sem resumo disponível.";

    const relatedItems = incident.relatedMission ? [incident.relatedMission] : [];
    renderList("modalIncidentRelated", relatedItems, "Nenhuma operação vinculada.");

    const linkedMission = findLinkedMission(incident);
    const teamBlock = document.getElementById("modalIncidentTeamBlock");

    if (linkedMission) {
      renderList("modalIncidentTeam", linkedMission.team, "Equipe não registrada.");
      renderList("modalIncidentAgents", linkedMission.agents, "Agentes não registrados.");
      teamBlock.style.display = "";
    } else {
      teamBlock.style.display = "none";
    }

    incidentModal.classList.add("active");
  }

  function closeIncidentDetails() {
    incidentModal.classList.remove("active");
  }

  function renderDossiersSection() {
    const types = [
      { key: "ENTIDADE", label: "ENTIDADES" },
      { key: "LOCAL", label: "LOCAIS" },
      { key: "ORGANIZAÇÃO", label: "ORGANIZAÇÕES" }
    ];

    const tabs = types.map(function (t) {
      const activeClass = t.key === activeDossierType ? " active" : "";
      return `<button class="subtab-button${activeClass}" data-type="${t.key}">${t.label}</button>`;
    }).join("");

    const filtered = dossiers.filter(function (dossier) {
      return dossier.type === activeDossierType;
    });

    const rows = filtered.map(function (dossier) {
      return `
        <tr class="clickable-row" data-code="${dossier.code}">
          <td>${dossier.code}</td>
          <td>${dossier.title}</td>
          <td>${dossier.status}</td>
        </tr>
      `;
    }).join("");

    contentArea.innerHTML = `
      <section class="database-panel">
        <div class="panel-header">
          <h2>DOSSIÊS REGISTRADOS</h2>
          <span>EXCALIBUR REFERENCE DATABASE</span>
        </div>

        <div class="subtab-row">
          ${tabs}
        </div>

        <table class="mission-table">
          <thead>
            <tr>
              <th>CÓDIGO</th>
              <th>DESIGNAÇÃO</th>
              <th>STATUS</th>
            </tr>
          </thead>

          <tbody>
            ${rows}
          </tbody>
        </table>
      </section>
    `;

    document.querySelectorAll(".subtab-button").forEach(function (button) {
      button.addEventListener("click", function () {
        activeDossierType = button.getAttribute("data-type");
        renderDossiersSection();
      });
    });

    document.querySelectorAll(".clickable-row").forEach(function (row) {
      row.addEventListener("click", function () {
        const code = row.getAttribute("data-code");
        const dossier = dossiers.find(function (item) {
          return item.code === code;
        });

        if (dossier) {
          openDossierModal(dossier);
        }
      });
    });
  }

  function openDossierModal(dossier) {
    document.getElementById("modalDossierCode").textContent = dossier.code;
    document.getElementById("modalDossierName").textContent = dossier.title;
    document.getElementById("modalDossierType").textContent = dossier.type;
    document.getElementById("modalDossierStatus").textContent = dossier.status;
    document.getElementById("modalDossierSummary").textContent = dossier.summary || "Sem resumo disponível.";

    const linkedItems = dossier.linked ? [dossier.linked] : [];
    renderList("modalDossierLinked", linkedItems, "Nenhum vínculo registrado.");

    dossierModal.classList.add("active");
  }

  function closeDossierDetails() {
    dossierModal.classList.remove("active");
  }

  function renderArtifactsSection() {
    const categories = [
      { key: "EVIDÊNCIA", label: "EVIDÊNCIAS" },
      { key: "RELÍQUIA", label: "RELÍQUIAS" },
      { key: "EQUIPAMENTO", label: "EQUIPAMENTOS" }
    ];

    const tabs = categories.map(function (c) {
      const activeClass = c.key === activeArtifactCategory ? " active" : "";
      return `<button class="subtab-button${activeClass}" data-category="${c.key}">${c.label}</button>`;
    }).join("");

    const filtered = artifacts.filter(function (artifact) {
      return artifact.category === activeArtifactCategory;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / artifactsPerPage));
    if (activeArtifactPage > totalPages) { activeArtifactPage = totalPages; }
    if (activeArtifactPage < 1) { activeArtifactPage = 1; }

    const start = (activeArtifactPage - 1) * artifactsPerPage;
    const pageItems = filtered.slice(start, start + artifactsPerPage);

    const rows = pageItems.map(function (artifact) {
      return `
        <tr class="clickable-row" data-code="${artifact.code}">
          <td>${artifact.code}</td>
          <td>${artifact.title}</td>
          <td>${artifact.risk}</td>
          <td>${artifact.status}</td>
        </tr>
      `;
    }).join("");

    const pagination = totalPages > 1 ? `
      <div class="pagination-row">
        <button class="subtab-button page-prev"${activeArtifactPage === 1 ? " disabled" : ""}>&lt; ANTERIOR</button>
        <span class="page-indicator">PÁGINA ${activeArtifactPage} / ${totalPages}</span>
        <button class="subtab-button page-next"${activeArtifactPage === totalPages ? " disabled" : ""}>PRÓXIMA &gt;</button>
      </div>
    ` : "";

    contentArea.innerHTML = `
      <section class="database-panel">
        <div class="panel-header">
          <h2>ARTEFATOS CATALOGADOS</h2>
          <span>EXCALIBUR ARTIFACT REGISTRY</span>
        </div>
        <div class="subtab-row">
          ${tabs}
        </div>
        <div class="table-scroll">
          <table class="mission-table">
            <thead><tr><th>CÓDIGO</th><th>DESIGNAÇÃO</th><th>RISCO</th><th>STATUS</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        ${pagination}
      </section>
    `;

    document.querySelectorAll(".subtab-button[data-category]").forEach(function (button) {
      button.addEventListener("click", function () {
        activeArtifactCategory = button.getAttribute("data-category");
        activeArtifactPage = 1;
        renderArtifactsSection();
      });
    });

    const prevBtn = document.querySelector(".page-prev");
    const nextBtn = document.querySelector(".page-next");

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        activeArtifactPage -= 1;
        renderArtifactsSection();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        activeArtifactPage += 1;
        renderArtifactsSection();
      });
    }

    document.querySelectorAll(".clickable-row").forEach(function (row) {
      row.addEventListener("click", function () {
        const code = row.getAttribute("data-code");
        const artifact = artifacts.find(function (item) { return item.code === code; });
        if (artifact) { openArtifactModal(artifact); }
      });
    });
  }

  function openArtifactModal(artifact) {
    document.getElementById("modalArtifactCode").textContent = artifact.code;
    document.getElementById("modalArtifactName").textContent = artifact.title;
    document.getElementById("modalArtifactCategory").textContent = artifact.category;
    document.getElementById("modalArtifactStatus").textContent = artifact.status;
    document.getElementById("modalArtifactRisk").textContent = artifact.risk || "INDETERMINADO";
    document.getElementById("modalArtifactCustody").textContent = artifact.custody || "NÃO DISPONÍVEL";
    document.getElementById("modalArtifactSummary").textContent = artifact.summary || "Sem resumo disponível.";
    const linkedItems = artifact.linked ? [artifact.linked] : [];
    renderList("modalArtifactLinked", linkedItems, "Nenhum vínculo registrado.");
    artifactModal.classList.add("active");
  }

  function closeArtifactDetails() {
    artifactModal.classList.remove("active");
  }

  function incidentMarkerClass(status) {
    if (status === "ESCALONADO") { return "m-escalated"; }
    if (status === "AGUARDANDO CLASSIFICAÇÃO") { return "m-pending"; }
    if (status === "EM ANÁLISE" || status === "EM MONITORAMENTO") { return "m-watch"; }
    return "m-closed";
  }

  function buildIncidentMapPanel() {
    const cfg = worldMapConfig;
    const width = cfg.cols * cfg.cell;
    const height = cfg.rows * cfg.cell;

    let dots = "";
    worldMapRows.forEach(function (row, r) {
      for (let c = 0; c < row.length; c++) {
        if (row.charAt(c) === "1") {
          dots += "M" + ((c + 0.5) * cfg.cell) + " " + ((r + 0.5) * cfg.cell) + "h0";
        }
      }
    });

    const closedStatuses = ["ENCERRADO", "CONTIDO", "ARQUIVADO", "DESCARTADO"];
    const activeIncidents = incidents.filter(function (incident) {
      return closedStatuses.indexOf(incident.status) === -1;
    });

    const markers = activeIncidents.map(function (incident) {
      const pos = incidentCoords[incident.code];
      if (!pos) { return ""; }
      const x = ((pos.lon + 180) / 360) * width;
      const y = ((cfg.top - pos.lat) / cfg.span) * height;
      const cls = incidentMarkerClass(incident.status) + (pos.approx ? " approx" : "");
      return `
        <g class="map-marker ${cls}" data-code="${incident.code}" data-x="${x.toFixed(1)}" data-y="${y.toFixed(1)}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
          <circle class="marker-hit" r="16"></circle>
          <circle class="marker-ring" r="7"></circle>
          <circle class="marker-core" r="5"></circle>
        </g>
      `;
    }).join("");

    return `
      <section class="database-panel map-panel">
        <div class="panel-header">
          <h2>Mapa Global de Incidentes</h2>
          <span>VIGILÂNCIA EM TEMPO REAL // ${activeIncidents.length} ATIVOS</span>
        </div>

        <div class="map-wrap" id="incidentMap" data-w="${width}" data-h="${height}">
          <svg class="world-map" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">
            <path class="map-dots" d="${dots}"></path>
            ${markers}
          </svg>
          <div class="map-scan"></div>
          <div class="map-tooltip" id="mapTooltip"></div>
        </div>

        <div class="map-legend">
          <span><i class="lg lg-escalated"></i>ESCALONADO</span>
          <span><i class="lg lg-pending"></i>AGUARDANDO CLASSIFICAÇÃO</span>
          <span><i class="lg lg-watch"></i>EM ANÁLISE / MONITORAMENTO</span>
          <span><i class="lg lg-approx"></i>LOCALIZAÇÃO ESTIMADA</span>
        </div>
      </section>
    `;
  }

  function bindIncidentMap() {
    const wrap = document.getElementById("incidentMap");
    const tooltip = document.getElementById("mapTooltip");
    if (!wrap || !tooltip) { return; }

    const width = Number(wrap.getAttribute("data-w"));
    const height = Number(wrap.getAttribute("data-h"));

    wrap.querySelectorAll(".map-marker").forEach(function (marker) {
      const code = marker.getAttribute("data-code");
      const incident = incidents.find(function (item) { return item.code === code; });
      if (!incident) { return; }

      marker.addEventListener("mouseenter", function () {
        const x = Number(marker.getAttribute("data-x"));
        const y = Number(marker.getAttribute("data-y"));
        const left = Math.min(88, Math.max(12, (x / width) * 100));
        const mission = findLinkedMission(incident);
        const teamLine = mission && mission.team && mission.team.length
          ? `<br>EQUIPE: ${mission.team.join(", ")}`
          : "";
        tooltip.innerHTML = `<strong>${incident.code}</strong><br>${incident.title}<br><em>${incident.status}</em>${teamLine}`;
        tooltip.style.left = left + "%";
        tooltip.style.top = ((y / height) * 100) + "%";
        tooltip.classList.add("visible");
        if (window.oraculoBlip) { window.oraculoBlip(660, 40); }
      });

      marker.addEventListener("mouseleave", function () {
        tooltip.classList.remove("visible");
      });

      marker.addEventListener("click", function () {
        tooltip.classList.remove("visible");
        openIncidentModal(incident);
      });
    });
  }

  function renderReportsSection() {
    const types = [
      { key: "CAMPO", label: "RELATÓRIOS DE CAMPO" },
      { key: "ANÁLISE", label: "ANÁLISES" },
      { key: "COMUNICADO", label: "COMUNICADOS" }
    ];

    const tabs = types.map(function (t) {
      const activeClass = t.key === activeReportType ? " active" : "";
      return `<button class="subtab-button${activeClass}" data-rtype="${t.key}">${t.label}</button>`;
    }).join("");

    const filtered = reports.filter(function (report) {
      return report.type === activeReportType;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / reportsPerPage));
    if (activeReportPage > totalPages) { activeReportPage = totalPages; }
    if (activeReportPage < 1) { activeReportPage = 1; }

    const start = (activeReportPage - 1) * reportsPerPage;
    const pageItems = filtered.slice(start, start + reportsPerPage);

    const rows = pageItems.map(function (report) {
      return `
        <tr class="clickable-row" data-code="${report.code}">
          <td>${report.code}</td>
          <td>${report.title}</td>
          <td>${report.seal}</td>
          <td>${report.status}</td>
        </tr>
      `;
    }).join("");

    const pagination = totalPages > 1 ? `
      <div class="pagination-row">
        <button class="subtab-button report-prev"${activeReportPage === 1 ? " disabled" : ""}>&lt; ANTERIOR</button>
        <span class="page-indicator">PÁGINA ${activeReportPage} / ${totalPages}</span>
        <button class="subtab-button report-next"${activeReportPage === totalPages ? " disabled" : ""}>PRÓXIMA &gt;</button>
      </div>
    ` : "";

    contentArea.innerHTML = `
      <section class="database-panel">
        <div class="panel-header">
          <h2>RELATÓRIOS REGISTRADOS</h2>
          <span>EXCALIBUR REPORT ARCHIVE</span>
        </div>
        <div class="subtab-row">
          ${tabs}
        </div>
        <div class="table-scroll">
          <table class="mission-table">
            <thead><tr><th>CÓDIGO</th><th>DESIGNAÇÃO</th><th>SIGILO</th><th>STATUS</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        ${pagination}
      </section>
    `;

    document.querySelectorAll(".subtab-button[data-rtype]").forEach(function (button) {
      button.addEventListener("click", function () {
        activeReportType = button.getAttribute("data-rtype");
        activeReportPage = 1;
        renderReportsSection();
      });
    });

    const prevBtn = document.querySelector(".report-prev");
    const nextBtn = document.querySelector(".report-next");

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        activeReportPage -= 1;
        renderReportsSection();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        activeReportPage += 1;
        renderReportsSection();
      });
    }

    document.querySelectorAll(".clickable-row").forEach(function (row) {
      row.addEventListener("click", function () {
        const code = row.getAttribute("data-code");
        const report = reports.find(function (item) { return item.code === code; });
        if (report) { openReportModal(report); }
      });
    });
  }

  function openReportModal(report) {
    document.getElementById("modalReportCode").textContent = report.code;
    document.getElementById("modalReportName").textContent = report.title;
    document.getElementById("modalReportType").textContent = report.type;
    document.getElementById("modalReportAuthor").textContent = report.author || "NÃO DISPONÍVEL";
    document.getElementById("modalReportDate").textContent = report.date || "NÃO DISPONÍVEL";
    document.getElementById("modalReportSeal").textContent = report.seal || "INDETERMINADO";
    document.getElementById("modalReportStatus").textContent = report.status;
    document.getElementById("modalReportSummary").textContent = report.summary || "Sem conteúdo disponível.";
    const linkedItems = report.linked ? [report.linked] : [];
    renderList("modalReportLinked", linkedItems, "Nenhum vínculo registrado.");
    reportModal.classList.add("active");
  }

  function closeReportDetails() {
    reportModal.classList.remove("active");
  }

  function renderHistorySection() {
    const eras = [
      { key: "ORIGENS", label: "ORIGENS" },
      { key: "CONSOLIDAÇÃO", label: "CONSOLIDAÇÃO" },
      { key: "ERA MODERNA", label: "ERA MODERNA" }
    ];

    const tabs = eras.map(function (e) {
      const activeClass = e.key === activeHistoryEra ? " active" : "";
      return `<button class="subtab-button${activeClass}" data-era="${e.key}">${e.label}</button>`;
    }).join("");

    const filtered = history.filter(function (record) {
      return record.era === activeHistoryEra;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / historyPerPage));
    if (activeHistoryPage > totalPages) { activeHistoryPage = totalPages; }
    if (activeHistoryPage < 1) { activeHistoryPage = 1; }

    const start = (activeHistoryPage - 1) * historyPerPage;
    const pageItems = filtered.slice(start, start + historyPerPage);

    const rows = pageItems.map(function (record) {
      const rowClass = record.restricted ? "locked-row" : "clickable-row";

      return `
        <tr class="${rowClass}" data-code="${record.code}">
          <td>${record.code}</td>
          <td>${record.title}</td>
          <td>${record.period}</td>
          <td>${record.status}</td>
        </tr>
      `;
    }).join("");

    const pagination = totalPages > 1 ? `
      <div class="pagination-row">
        <button class="subtab-button history-prev"${activeHistoryPage === 1 ? " disabled" : ""}>&lt; ANTERIOR</button>
        <span class="page-indicator">PÁGINA ${activeHistoryPage} / ${totalPages}</span>
        <button class="subtab-button history-next"${activeHistoryPage === totalPages ? " disabled" : ""}>PRÓXIMA &gt;</button>
      </div>
    ` : "";

    contentArea.innerHTML = `
      <section class="database-panel">
        <div class="panel-header">
          <h2>ARQUIVO HISTÓRICO</h2>
          <span>EXCALIBUR CENTRAL ARCHIVE</span>
        </div>
        <div class="subtab-row">
          ${tabs}
        </div>
        <div class="table-scroll">
          <table class="mission-table">
            <thead><tr><th>CÓDIGO</th><th>DESIGNAÇÃO</th><th>PERÍODO</th><th>REGISTRO</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        ${pagination}
      </section>
    `;

    document.querySelectorAll(".subtab-button[data-era]").forEach(function (button) {
      button.addEventListener("click", function () {
        activeHistoryEra = button.getAttribute("data-era");
        activeHistoryPage = 1;
        renderHistorySection();
      });
    });

    const prevBtn = document.querySelector(".history-prev");
    const nextBtn = document.querySelector(".history-next");

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        activeHistoryPage -= 1;
        renderHistorySection();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        activeHistoryPage += 1;
        renderHistorySection();
      });
    }

    document.querySelectorAll(".clickable-row").forEach(function (row) {
      row.addEventListener("click", function () {
        const code = row.getAttribute("data-code");
        const record = history.find(function (item) { return item.code === code; });
        if (record) { openHistoryModal(record); }
      });
    });
  }

  function openHistoryModal(record) {
    document.getElementById("modalHistoryCode").textContent = record.code;
    document.getElementById("modalHistoryName").textContent = record.title;
    document.getElementById("modalHistoryEra").textContent = record.era;
    document.getElementById("modalHistoryPeriod").textContent = record.period || "NÃO DISPONÍVEL";
    document.getElementById("modalHistoryLocation").textContent = record.location || "NÃO DISPONÍVEL";
    document.getElementById("modalHistorySeal").textContent = record.seal || "INDETERMINADO";
    document.getElementById("modalHistoryStatus").textContent = record.status;
    document.getElementById("modalHistorySummary").textContent = record.summary || "Sem conteúdo disponível.";
    const linkedItems = record.linked ? [record.linked] : [];
    renderList("modalHistoryLinked", linkedItems, "Nenhum vínculo registrado.");
    historyModal.classList.add("active");
  }

  function closeHistoryDetails() {
    historyModal.classList.remove("active");
  }

  function renderList(containerId, items, emptyText) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";

    if (items && items.length > 0) {
      items.forEach(function (text) {
        const item = document.createElement("div");
        item.className = "log-line";
        item.textContent = text;
        container.appendChild(item);
      });
    } else {
      container.innerHTML = `<div class="log-line">${emptyText}</div>`;
    }
  }

  function openMissionModal(mission) {
    document.getElementById("modalMissionCode").textContent = mission.code;
    document.getElementById("modalMissionName").textContent = mission.codename;
    document.getElementById("modalMissionStatus").textContent = mission.status;
    document.getElementById("modalMissionAccess").textContent = mission.access;
    document.getElementById("modalMissionLocation").textContent = mission.location || "NÃO DISPONÍVEL";
    document.getElementById("modalMissionSummary").textContent = mission.summary || "ARQUIVO RESTRITO.";

    renderList("modalMissionObjectives", mission.objectives, "Nenhum objetivo disponível.");
    renderList("modalMissionTeam", mission.team, "Nenhuma equipe vinculada.");
    renderList("modalMissionAgents", mission.agents, "Nenhum agente vinculado.");
    renderList("modalMissionLogs", mission.logs, "Nenhum log disponível.");

    const imagesContainer = document.getElementById("modalMissionImages");
    imagesContainer.innerHTML = "";

    if (mission.images && mission.images.length > 0) {
      mission.images.forEach(function (imageSrc) {
        const img = document.createElement("img");
        img.className = "case-image";
        img.src = imageSrc;
        img.alt = "Imagem relacionada ao caso";
        imagesContainer.appendChild(img);
      });
    } else {
      imagesContainer.innerHTML = `<div class="log-line">Nenhuma imagem vinculada.</div>`;
    }

    const mapContainer = document.getElementById("modalMissionMap");
    mapContainer.innerHTML = "";

    if (mission.miroUrl) {
      mapContainer.innerHTML = `
        <a class="oraculo-action-button" href="${mission.miroUrl}" target="_blank">
          ABRIR MAPA INVESTIGATIVO
        </a>
      `;
    } else {
      mapContainer.innerHTML = `<div class="log-line">Mapa investigativo não vinculado.</div>`;
    }

    missionModal.classList.add("active");
  }

function typeAkaneText(text, elementId, speed) {
  const element = document.getElementById(elementId);
  let index = 0;

  function typeNextCharacter() {
    if (!element) return;

    if (index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;

      const timer = setTimeout(typeNextCharacter, speed);
      akaneTimers.push(timer);
    }
  }

  typeNextCharacter();
}
  
function openAkaneModal(agent) {
  akaneTimers.forEach(clearTimeout);
  akaneTimers = [];

  const currentAgentName = agentData.name || "AGENTE";

  agentModal.classList.add("active");
  agentModal.classList.add("akane-corrupted");
  document.body.classList.add("akane-screen-glitch");

  document.getElementById("modalAgentCode").textContent = "";
  document.getElementById("modalAgentName").textContent = "";
  document.getElementById("modalAgentStatus").textContent = "";
  document.getElementById("modalAgentAccess").textContent = "";
  document.getElementById("modalAgentTeam").textContent = "";
  document.getElementById("modalAgentSpecialty").textContent = "";

  document.getElementById("modalAgentProfile").innerHTML = `
    <div class="akane-blank-screen">
      <div class="akane-system-message">CONSULTANDO EXC-4044...</div>
    </div>
  `;

  document.getElementById("modalAgentMissions").innerHTML = "";
  document.getElementById("modalAgentRestricted").innerHTML = "";

  akaneTimers.push(setTimeout(function () {
    document.getElementById("modalAgentProfile").innerHTML = `
      <div class="akane-blank-screen">
        <div class="akane-system-message akane-error">DADOS NÃO ENCONTRADOS.</div>
        <div class="akane-system-submessage">Nenhum arquivo associado ao código EXC-4044.</div>
      </div>
    `;
  }, 1400));

  akaneTimers.push(setTimeout(function () {
    document.getElementById("modalAgentProfile").innerHTML = `
      <div class="akane-blank-screen">
        <div class="akane-system-message">RECUPERANDO FRAGMENTOS...</div>
        <div class="akane-loading-bar">
          <div class="akane-loading-fill"></div>
        </div>
      </div>
    `;
  }, 3000));

  akaneTimers.push(setTimeout(function () {
    document.getElementById("modalAgentProfile").innerHTML = `
      <div class="akane-blank-screen">
        <div id="akaneTypedMessage" class="akane-typed-message"></div>
      </div>
    `;

    typeAkaneText("Você está procurando por mim?", "akaneTypedMessage", 70);
  }, 6200));

  akaneTimers.push(setTimeout(function () {
    document.getElementById("akaneTypedMessage").innerHTML = "";
    typeAkaneText(currentAgentName + "...", "akaneTypedMessage", 95);
  }, 8600));

  akaneTimers.push(setTimeout(function () {
    document.getElementById("akaneTypedMessage").innerHTML = "";
    typeAkaneText("Não olhe para o arquivo. Olhe para trás.", "akaneTypedMessage", 65);
  }, 10500));

  akaneTimers.push(setTimeout(function () {
    document.body.classList.add("akane-screen-glitch");

    document.getElementById("modalAgentCode").textContent = "EXC-4044";
    document.getElementById("modalAgentName").textContent = "A█A█E HAY█SHI";
    document.getElementById("modalAgentStatus").textContent = "████████";
    document.getElementById("modalAgentAccess").textContent = "COMANDO";
    document.getElementById("modalAgentTeam").textContent = "████████";
    document.getElementById("modalAgentSpecialty").textContent = "C█M█ATE";

    document.getElementById("modalAgentProfile").textContent =
      "A existência desta agente nunca foi oficialmente confirmada pela Fundação Excalibur. Rumores sobre sua atuação circulam entre agentes veteranos há anos, embora nenhum registro fotográfico ou testemunho formal tenha sido autenticado.";

    document.getElementById("modalAgentMissions").innerHTML = `
      <div class="log-line akane-whisper">███ ██ ███████</div>
      <div class="log-line akane-whisper">Operação ███████</div>
      <div class="log-line akane-whisper">Nenhum sobrevivente confirmou contato visual.</div>
    `;

    document.getElementById("modalAgentRestricted").innerHTML = `
      <div class="log-line akane-error">ARQUIVO PARCIALMENTE RESTAURADO</div>
      <div class="log-line">AUTORIZAÇÃO DIRETORIA NECESSÁRIA</div>
      <div class="log-line">Última sincronização: AGORA</div>
    `;
  }, 13500));

  akaneTimers.push(setTimeout(function () {
    document.getElementById("modalAgentName").textContent = agent.name;
    document.getElementById("modalAgentSpecialty").textContent = agent.specialty;

    renderList("modalAgentMissions", agent.missions, "Nenhuma missão registrada.");

    document.getElementById("modalAgentRestricted").innerHTML = `
      <div class="log-line">████████████████████████████</div>
      <div class="log-line">AUTORIZAÇÃO DIRETORIA NECESSÁRIA</div>
      <div class="log-line">Última sincronização: INDETERMINADA</div>
    `;

    document.body.classList.remove("akane-screen-glitch");
    agentModal.classList.remove("akane-corrupted");
  }, 17000));
}
  
function openNormalAgentModal(agent) {
  agentModal.classList.remove("akane-corrupted");
  agentModal.classList.remove("clive-rgb-glitch");
  document.body.classList.remove("akane-screen-glitch");
  document.body.classList.remove("rgb-screen-glitch");

  document.getElementById("modalAgentCode").textContent = agent.code;
  document.getElementById("modalAgentName").textContent = agent.name;
  document.getElementById("modalAgentStatus").textContent = agent.status;
  document.getElementById("modalAgentAccess").textContent = agent.access;
  document.getElementById("modalAgentTeam").textContent = agent.team;
  document.getElementById("modalAgentSpecialty").textContent = agent.specialty;

  document.getElementById("modalAgentProfile").textContent =
    agent.profile || "Nenhum perfil registrado.";

  renderList("modalAgentMissions", agent.missions, "Nenhuma missão registrada.");

  document.getElementById("modalAgentRestricted").innerHTML = `
    <div class="log-line">████████████████████████████</div>
    <div class="log-line">AUTORIZAÇÃO COMANDO NECESSÁRIA</div>
  `;

  agentModal.classList.add("active");
}

function openCliveModal(agent) {
  openNormalAgentModal(agent);

  agentModal.classList.add("clive-rgb-glitch");
  document.body.classList.add("rgb-screen-glitch");

  const modalWindow = agentModal.querySelector(".mission-modal");

  const intrusion = document.createElement("div");
  intrusion.className = "rgb-intrusion";
  intrusion.innerHTML = `
    <div class="rgb-intrusion-content">
      <div class="rgb-error">INTERFERÊNCIA EXTERNA DETECTADA</div>
      <div class="rgb-whisper">Olá, Clive.</div>
      <div class="rgb-whisper">Você ainda está conectado.</div>
    </div>
  `;

  modalWindow.appendChild(intrusion);

  const originalName = agent.name;
  const originalSpecialty = agent.specialty;

  setTimeout(function () {
    document.getElementById("modalAgentName").textContent = "CL1V3_MÜLL3R";
    document.getElementById("modalAgentSpecialty").textContent =
      "TECNOLOGIA / RUÍDO DIGITAL";
  }, 900);

  setTimeout(function () {
    document.getElementById("modalAgentName").textContent = originalName;
    document.getElementById("modalAgentSpecialty").textContent =
      originalSpecialty;

    intrusion.classList.add("rgb-intrusion-fade");
  }, 3800);

  setTimeout(function () {
    intrusion.remove();

    agentModal.classList.remove("clive-rgb-glitch");
    document.body.classList.remove("rgb-screen-glitch");
  }, 4400);
}

function openAgentModal(agent) {
  if (agent.isLegend) {
    openAkaneModal(agent);
    return;
  }

  if (agent.code === "EXC-1013") {
    openCliveModal(agent);
    return;
  }

  openNormalAgentModal(agent);
}

function closeModal() {
  missionModal.classList.remove("active");
}

overviewBtn.addEventListener("click", function () {
  contentArea.innerHTML = overviewContent;
  setActiveButton(overviewBtn);
  bindIncidentMap();
});

missionsBtn.addEventListener("click", function () {
  setActiveButton(missionsBtn);
  renderMissionsTable();
});

incidentsBtn.addEventListener("click", function () {
  setActiveButton(incidentsBtn);
  renderIncidentsList();
});

dossiersBtn.addEventListener("click", function () {
  setActiveButton(dossiersBtn);
  activeDossierType = "ENTIDADE";
  renderDossiersSection();
});

artifactsBtn.addEventListener("click", function () {
  setActiveButton(artifactsBtn);
  activeArtifactCategory = "EVIDÊNCIA";
  activeArtifactPage = 1;
  renderArtifactsSection();
});

reportsBtn.addEventListener("click", function () {
  setActiveButton(reportsBtn);
  activeReportType = "CAMPO";
  activeReportPage = 1;
  renderReportsSection();
});

historyBtn.addEventListener("click", function () {
  setActiveButton(historyBtn);
  activeHistoryEra = "ORIGENS";
  activeHistoryPage = 1;
  renderHistorySection();
});

agentsBtn.addEventListener("click", function () {
  setActiveButton(agentsBtn);

  const rows = agents.map(function (agent) {
    return `
      <tr class="clickable-row" data-agent="${agent.code}">
        <td>${agent.code}</td>
        <td>${agent.name}</td>
        <td>${agent.status}</td>
        <td>${agent.access}</td>
      </tr>
    `;
  }).join("");

  contentArea.innerHTML = `
    <section class="database-panel">
      <div class="panel-header">
        <h2>AGENTES REGISTRADOS</h2>
        <span>EXCALIBUR PERSONNEL DATABASE</span>
      </div>

      <table class="mission-table">
        <thead>
          <tr>
            <th>CÓDIGO</th>
            <th>NOME</th>
            <th>STATUS</th>
            <th>ACESSO</th>
          </tr>
        </thead>

        <tbody>
          ${rows}
        </tbody>
      </table>
    </section>
  `;

  document.querySelectorAll(".clickable-row").forEach(function (row) {
    row.addEventListener("click", function () {
      const code = row.getAttribute("data-agent");

      const agent = agents.find(function (item) {
        return item.code === code;
      });

      openAgentModal(agent);
    });
  });
});

closeMissionModal.addEventListener("click", closeModal);

missionModal.addEventListener("click", function (event) {
  if (event.target === missionModal) {
    closeModal();
  }
});

closeIncidentModal.addEventListener("click", closeIncidentDetails);

incidentModal.addEventListener("click", function (event) {
  if (event.target === incidentModal) {
    closeIncidentDetails();
  }
});

closeDossierModal.addEventListener("click", closeDossierDetails);

dossierModal.addEventListener("click", function (event) {
  if (event.target === dossierModal) {
    closeDossierDetails();
  }
});

closeArtifactModal.addEventListener("click", closeArtifactDetails);

artifactModal.addEventListener("click", function (event) {
  if (event.target === artifactModal) {
    closeArtifactDetails();
  }
});

closeReportModal.addEventListener("click", closeReportDetails);

reportModal.addEventListener("click", function (event) {
  if (event.target === reportModal) {
    closeReportDetails();
  }
});

closeHistoryModal.addEventListener("click", closeHistoryDetails);

historyModal.addEventListener("click", function (event) {
  if (event.target === historyModal) {
    closeHistoryDetails();
  }
});

function closeAgentDossier() {
  akaneTimers.forEach(clearTimeout);
  akaneTimers = [];

  agentModal.classList.remove("active");
  agentModal.classList.remove("akane-corrupted");
  agentModal.classList.remove("clive-rgb-glitch");
  document.body.classList.remove("akane-screen-glitch");
  document.body.classList.remove("rgb-screen-glitch");
}

closeAgentModal.addEventListener("click", closeAgentDossier);

agentModal.addEventListener("click", function (event) {
  if (event.target === agentModal) {
    closeAgentDossier();
  }
});
});


/* ===== Atmosfera viva: relógio, feed de atividade e sons opcionais ===== */
document.addEventListener("DOMContentLoaded", function () {
  if (!localStorage.getItem("currentAgent")) { return; }

  const pad = function (n) { return String(n).padStart(2, "0"); };

  // Relógio
  const clock = document.getElementById("systemClock");
  function tickClock() {
    if (!clock) { return; }
    const now = new Date();
    clock.textContent = "HORA: " + pad(now.getHours()) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds());
  }
  tickClock();
  setInterval(tickClock, 1000);

  // Sons (desligados por padrão)
  let soundOn = false;
  try { soundOn = localStorage.getItem("oraculoSound") === "on"; } catch (e) { soundOn = false; }
  let audioCtx = null;

  window.oraculoBlip = function (freq, ms) {
    if (!soundOn) { return; }
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.value = freq;
      gain.gain.value = 0.025;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + ms / 1000);
    } catch (e) { /* sem áudio disponível */ }
  };

  const soundToggle = document.getElementById("soundToggle");
  function paintSoundToggle() {
    if (soundToggle) { soundToggle.textContent = soundOn ? "SOM: LIGADO" : "SOM: DESLIGADO"; }
  }
  paintSoundToggle();

  if (soundToggle) {
    soundToggle.addEventListener("click", function () {
      soundOn = !soundOn;
      try { localStorage.setItem("oraculoSound", soundOn ? "on" : "off"); } catch (e) { /* ignorar */ }
      paintSoundToggle();
      window.oraculoBlip(880, 70);
    });
  }

  document.querySelectorAll(".menu-button").forEach(function (button) {
    button.addEventListener("click", function () { window.oraculoBlip(520, 40); });
  });

  // Feed de atividade
  const feed = document.getElementById("activityFeed");
  if (!feed) { return; }

  const stamp = function (date) { return pad(date.getHours()) + ":" + pad(date.getMinutes()); };

  const initial = [
    { ago: 2, text: "Relatório recebido." },
    { ago: 7, text: "Arquivo atualizado." },
    { ago: 13, text: "Novo incidente registrado." },
    { ago: 21, text: "Operação encerrada." }
  ];

  feed.querySelectorAll("p").forEach(function (p) { p.remove(); });

  initial.forEach(function (item) {
    const p = document.createElement("p");
    p.textContent = stamp(new Date(Date.now() - item.ago * 60000)) + " // " + item.text;
    feed.appendChild(p);
  });

  const pool = [
    "Sincronização com a Rede Avalon concluída.",
    "Varredura do Índice Merlin concluída.",
    "Tentativa de acesso externo bloqueada.",
    "Canal Excalibur: conexão segura renovada.",
    "Sensor de Membrana: flutuação mínima registrada.",
    "Backup do Arquivo Central concluído.",
    "Suporte Remoto: solicitação atendida.",
    "Acesso a arquivo restrito negado.",
    "Relatório de campo aguardando revisão.",
    "Verificação de integridade dos terminais concluída."
  ];

  let lastIndex = -1;

  function pushFeedLine() {
    let index = Math.floor(Math.random() * pool.length);
    if (index === lastIndex) { index = (index + 1) % pool.length; }
    lastIndex = index;

    const p = document.createElement("p");
    p.className = "feed-new";
    p.textContent = stamp(new Date()) + " // " + pool[index];

    const firstLine = feed.querySelector("p");
    if (firstLine) { feed.insertBefore(p, firstLine); } else { feed.appendChild(p); }

    const lines = feed.querySelectorAll("p");
    for (let i = 5; i < lines.length; i++) { lines[i].remove(); }

    window.oraculoBlip(880, 50);
  }

  function scheduleNext() {
    setTimeout(function () {
      pushFeedLine();
      scheduleNext();
    }, 18000 + Math.random() * 22000);
  }

  scheduleNext();
});
