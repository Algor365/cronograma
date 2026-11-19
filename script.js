let dados = [];

const MATRIZ_CURRICULAR = [

  {
    grupo: "Aulas Síncronas",
    titulo: "Legislação Estética",
    chave: "legislacao-estetica"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Prescrição Aplicada à Estética",
    chave: "prescricao-aplicada-estetica"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Biossegurança e Primeiros Socorros",
    chave: "biosseguranca-primeiros-socorros"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Patologia e Imunologia Aplicada à Estética",
    chave: "patologia-imunologia"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Cosmetologia Avançada",
    chave: "cosmetologia-avancada"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Farmacologia dos Injetáveis Corporais e Faciais",
    chave: "farmacologia-injetaveis"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Multidisciplinaridade na Estética e Saúde",
    chave: "multidisciplinaridade"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Anatomofisiologia da Cabeça e Pescoço",
    chave: "anatomofisiologia-cabeca-pescoco"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Anatomofisiologia do Sistema Tegumentar e Endócrino",
    chave: "anatomofisiologia-tegumentar-endocrino"
  },
  {
    grupo: "Aulas Síncronas",
    titulo: "Ciência Estética",
    chave: "ciencia-estetica"
  },
    {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Eletroterapia Aplicada à Estética - Teórica",
    chave: "eletroterapia-teorica"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Eletroterapia Aplicada à Estética - Prática",
    chave: "eletroterapia-pratica"
  },

  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Tricologia e Terapias Capilares Avançadas - Teórica",
    chave: "tricologia-teorica"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Tricologia e Terapias Capilares Avançadas - Prática",
    chave: "tricologia-pratica"
  },

  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Inovação e Tecnologias em Harmonização - Teórica",
    chave: "inovacao-harmonizacao-teorica"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Inovação e Tecnologias em Harmonização - Prática",
    chave: "inovacao-harmonizacao-pratica"
  },

  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimentos Intradérmicos e Intramusculares - Teórica",
    chave: "intradermicos-intramusculares-teorica"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimentos Intradérmicos e Intramusculares - Prática I",
    chave: "intradermicos-intramusculares-pratica-1"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimentos Intradérmicos e Intramusculares - Prática II",
    chave: "intradermicos-intramusculares-pratica-2"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimentos Intradérmicos e Intramusculares - Prática III",
    chave: "intradermicos-intramusculares-pratica-3"
  },

  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimento Injetável Estético: Toxina Botulínica - Teórica",
    chave: "toxina-botulinica-teorica"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimento Injetável Estético: Toxina Botulínica - Prática",
    chave: "toxina-botulinica-pratica"
  },

  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimento Injetável Estético: Bioestimuladores - Teórica",
    chave: "bioestimuladores-teorica"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimento Injetável Estético: Bioestimuladores - Prática",
    chave: "bioestimuladores-pratica"
  },

  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimento Injetável Estético: Preenchedores - Teórica",
    chave: "preenchedores-teorica"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimento Injetável Estético: Preenchedores - Prática",
    chave: "preenchedores-pratica"
  },

  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimento Injetável Estético: Fios de Sustentação - Teórica",
    chave: "fios-sustentacao-teorica"
  },
  {
    grupo: "Práticas Clinicas / Básicas",
    titulo: "Procedimento Injetável Estético: Fios de Sustentação - Prática",
    chave: "fios-sustentacao-pratica"
  },

  {
    grupo: "Práticas Clinicas / Avançadas",
    titulo: "Prática Clínica: Toxina Botulínica",
    chave: "pratica-clinica-toxina"
  },
  {
    grupo: "Práticas Clinicas / Avançadas",
    titulo: "Prática Clínica: Bioestimuladores",
    chave: "pratica-clinica-bioestimuladores"
  },
  {
    grupo: "Práticas Clinicas / Avançadas",
    titulo: "Prática Clínica: Preenchedores",
    chave: "pratica-clinica-preenchedores"
  },
  {
    grupo: "Práticas Clinicas / Avançadas",
    titulo: "Prática Clínica: Fios de Sustentação",
    chave: "pratica-clinica-fios"
  }
];

const selects = {
  mes: document.getElementById("mes"),
  turma: document.getElementById("turma"),
  disciplina: document.getElementById("disciplina"),
  unidade: document.getElementById("unidade")
};

const listaTurmas = document.getElementById("listaTurmas");
const limparTurma = document.getElementById("limparTurma");
const aulasRealizadas = document.getElementById("aulasRealizadas");
const estadoInicial = document.getElementById("estadoInicial");
const listaResultado = document.getElementById("listaResultado");

function normalizar(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function limparValor(valor) {
  if (valor === undefined || valor === null) {
    return "";
  }

  return String(valor)
    .trim()
    .replace(/\s+/g, " ");
}

function nomeDisciplinaPadrao(disciplina) {
  return limparValor(disciplina)
    .replace(/Biostimulador/gi, "Bioestimulador");
}

function chavesCurricularesDaDisciplina(disciplina) {
  const n = normalizar(disciplina)
    .replace(/biostimulador/g, "bioestimulador");

  const chaves = [];

  const ehTeorica =
    n.includes("teorica") ||
    n.includes("teoria");

  const ehPraticaClinica =
    n.includes("pratica clinica");

  // A planilha possui algarismos romanos digitados tanto com "i"
  // quanto com "l" minúsculo (por exemplo, "Prática ll").
  const ehPratica1 =
    /\bpratica\s+(?:i|l|1)\b/.test(n);

  const ehPratica2 =
    /\bpratica\s+(?:ii|ll|2)\b/.test(n);

  const ehPratica3 =
    /\bpratica\s+(?:iii|lll|3)\b/.test(n);

  const ehPraticaComum =
    n.includes("pratica") &&
    !ehPraticaClinica &&
    !ehPratica1 &&
    !ehPratica2 &&
    !ehPratica3;

  if (n.includes("legislacao estetica")) {
    chaves.push("legislacao-estetica");
  }

  if (n.includes("prescricao aplicada")) {
    chaves.push("prescricao-aplicada-estetica");
  }

  if (
    n.includes("biosseguranca") ||
    n.includes("primeiros socorros")
  ) {
    chaves.push("biosseguranca-primeiros-socorros");
  }

  if (
    n.includes("patologia") ||
    n.includes("imunologia")
  ) {
    chaves.push("patologia-imunologia");
  }

  if (n.includes("cosmetologia")) {
    chaves.push("cosmetologia-avancada");
  }

  if (n.includes("farmacologia")) {
    chaves.push("farmacologia-injetaveis");
  }

  if (n.includes("multidisciplinaridade")) {
    chaves.push("multidisciplinaridade");
  }

  if (
    n.includes("cabeca") &&
    n.includes("pescoco")
  ) {
    chaves.push("anatomofisiologia-cabeca-pescoco");
  }

  if (
    n.includes("tegumentar") ||
    n.includes("endocrino")
  ) {
    chaves.push("anatomofisiologia-tegumentar-endocrino");
  }

  if (n.includes("ciencia estetica")) {
    chaves.push("ciencia-estetica");
  }

  if (n.includes("eletroterapia")) {
    if (ehTeorica) {
      chaves.push("eletroterapia-teorica");
    } else if (ehPraticaComum) {
      chaves.push("eletroterapia-pratica");
    }
  }

  if (
    n.includes("tricologia") ||
    n.includes("terapia capilar")
  ) {
    if (ehTeorica) {
      chaves.push("tricologia-teorica");
    } else if (ehPraticaComum) {
      chaves.push("tricologia-pratica");
    }
  }

  if (
    n.includes("inovacao") &&
    n.includes("harmonizacao")
  ) {
    if (ehTeorica) {
      chaves.push("inovacao-harmonizacao-teorica");
    } else if (ehPraticaComum) {
      chaves.push("inovacao-harmonizacao-pratica");
    }
  }

if (
  n.includes("intradermicos") ||
  n.includes("intramusculares")
) {
  if (ehPratica3) {
    chaves.push("intradermicos-intramusculares-pratica-3");
  } else if (ehPratica2) {
    chaves.push("intradermicos-intramusculares-pratica-2");
  } else if (ehPratica1) {
    chaves.push("intradermicos-intramusculares-pratica-1");
  } else if (ehTeorica) {
    chaves.push("intradermicos-intramusculares-teorica");
  } else if (ehPraticaComum) {
    chaves.push("intradermicos-intramusculares-pratica-1");
  }
}

  if (n.includes("toxina botulinica")) {
    if (ehPraticaClinica) {
      chaves.push("pratica-clinica-toxina");
    } else if (ehTeorica) {
      chaves.push("toxina-botulinica-teorica");
    } else if (ehPraticaComum) {
      chaves.push("toxina-botulinica-pratica");
    }
  }

  if (n.includes("bioestimulador")) {
    if (ehPraticaClinica) {
      chaves.push("pratica-clinica-bioestimuladores");
    } else if (ehTeorica) {
      chaves.push("bioestimuladores-teorica");
    } else if (ehPraticaComum) {
      chaves.push("bioestimuladores-pratica");
    }
  }

  if (
    n.includes("preenchimento") ||
    n.includes("preenchedor")
  ) {
    if (ehPraticaClinica) {
      chaves.push("pratica-clinica-preenchedores");
    } else if (ehTeorica) {
      chaves.push("preenchedores-teorica");
    } else if (ehPraticaComum) {
      chaves.push("preenchedores-pratica");
    }
  }

  if (n.includes("fios de sustentacao")) {
    if (ehPraticaClinica) {
      chaves.push("pratica-clinica-fios");
    } else if (ehTeorica) {
      chaves.push("fios-sustentacao-teorica");
    } else if (ehPraticaComum) {
      chaves.push("fios-sustentacao-pratica");
    }
  }

  if (!chaves.length) {
    chaves.push(normalizar(disciplina));
  }

  return [...new Set(chaves)];
}

function disciplinaPertenceAMatriz(disciplina, chaveMatriz) {
  return chavesCurricularesDaDisciplina(disciplina)
    .includes(chaveMatriz);
}

function lerPlanilha(workbook) {
  const registros = [];

  const nomeAba = workbook.SheetNames[0];
  const planilha = workbook.Sheets[nomeAba];

  const linhas = XLSX.utils.sheet_to_json(planilha, {
    defval: "",
    raw: false
  });

  linhas.forEach(linha => {
    registros.push({
      ano: Number(limparValor(linha["ANO"])) || 2026,

      mes: limparValor(
        linha["MÊS"] ||
        linha["MES"]
      ),

      dia: limparValor(
        linha["DIA"]
      ),

      turma: limparValor(
        linha["TURMA"]
      ),

      disciplina: nomeDisciplinaPadrao(
        linha["DISCIPLINA"]
      ),

      unidade: limparValor(
        linha["UNIDADE"]
      ),

      avaliacaoRegular: limparValor(
        linha["AVALIAÇÃO REGULAR"] ||
        linha["AVALIACAO REGULAR"]
      ),

      avaliacaoSubstitutiva: limparValor(
        linha["AVALIAÇÃO SUBSTITUTIVA"] ||
        linha["AVALIACAO SUBSTITUTIVA"]
      ),

      origem: limparValor(
        linha["ABA_ORIGEM"]
      )
    });
  });

  return registros.filter(item =>
    item.turma ||
    item.disciplina
  );
}

function ordemMes(mes) {
  const meses = {
    janeiro: 1,
    fevereiro: 2,
    marco: 3,
    abril: 4,
    maio: 5,
    junho: 6,
    julho: 7,
    agosto: 8,
    setembro: 9,
    outubro: 10,
    novembro: 11,
    dezembro: 12
  };

  return meses[normalizar(mes)] || 99;
}

function numeroMes(mes) {
  const meses = {
    janeiro: "01",
    fevereiro: "02",
    marco: "03",
    abril: "04",
    maio: "05",
    junho: "06",
    julho: "07",
    agosto: "08",
    setembro: "09",
    outubro: "10",
    novembro: "11",
    dezembro: "12"
  };

  return meses[normalizar(mes)] || "";
}

function mesComAno(item) {
  return `${item.mes} ${item.ano}`;
}

function unicos(lista) {
  const valores = [
    ...new Set(lista.filter(Boolean))
  ];

  return valores.sort((a, b) =>
    String(a).localeCompare(
      String(b),
      "pt-BR"
    )
  );
}

function disciplinasUnicas() {
  return MATRIZ_CURRICULAR.map(item => ({
    value: item.chave,
    text: item.titulo,
    grupo: item.grupo
  }));
}

function preencherSelect(
  select,
  valores,
  textoPadrao,
  textoOpcao = valor => valor
) {
  const valorAtual = select.value;

  select.innerHTML =
    `<option value="">${textoPadrao}</option>`;

  valores.forEach(valor => {
    const option =
      document.createElement("option");

    option.value = valor;
    option.textContent = textoOpcao(valor);

    select.appendChild(option);
  });

  const valorAindaExiste =
    [...select.options].some(option =>
      option.value === valorAtual
    );

  if (valorAindaExiste) {
    select.value = valorAtual;
  }
}

function preencherSelectDisciplina(valores) {
  const valorAtual =
    selects.disciplina.value;

  selects.disciplina.innerHTML =
    `<option value="">Todas as disciplinas</option>`;

  const grupos = new Map();

  valores.forEach(item => {
    const nomeGrupo =
      item.grupo || "Disciplinas";

    if (!grupos.has(nomeGrupo)) {
      const optgroup =
        document.createElement("optgroup");

      optgroup.label = nomeGrupo;

      grupos.set(nomeGrupo, optgroup);
      selects.disciplina.appendChild(optgroup);
    }

    const option =
      document.createElement("option");

    option.value = item.value;
    option.textContent = item.text;

    grupos.get(nomeGrupo)
      .appendChild(option);
  });

  const valorAindaExiste =
    [...selects.disciplina.options].some(
      option => option.value === valorAtual
    );

  if (valorAindaExiste) {
    selects.disciplina.value =
      valorAtual;
  }
}

function dataDaAulaValida(item) {
  const meses = {
    janeiro: 0,
    fevereiro: 1,
    marco: 2,
    abril: 3,
    maio: 4,
    junho: 5,
    julho: 6,
    agosto: 7,
    setembro: 8,
    outubro: 9,
    novembro: 10,
    dezembro: 11
  };

  const mes =
    meses[normalizar(item.mes)];

  const dia =
    Number.parseInt(item.dia, 10);

  if (
    mes === undefined ||
    !dia
  ) {
    return true;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const dataAula =
    new Date(item.ano, mes, dia);

  dataAula.setHours(0, 0, 0, 0);

  return dataAula >= hoje;
}

function dataDaAvaliacao(valor) {
  const datasEncontradas = [...String(valor || "").matchAll(
    /\b(\d{1,2})[\/-](\d{1,2})[\/-](\d{2}|\d{4})\b/g
  )];

  const partes = datasEncontradas.at(-1);

  if (!partes) {
    return null;
  }

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  let ano = Number(partes[3]);

  if (ano < 100) {
    ano += 2000;
  }

  const data = new Date(ano, mes - 1, dia);
  data.setHours(0, 0, 0, 0);

  if (
    data.getFullYear() !== ano ||
    data.getMonth() !== mes - 1 ||
    data.getDate() !== dia
  ) {
    return null;
  }

  return data;
}

function dataJaPassou(data) {
  if (!data) {
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  return data < hoje;
}

function cicloDaAulaEncerrado(item) {
  const dataSubstitutiva = dataDaAvaliacao(
    item.avaliacaoSubstitutiva
  );

  if (dataSubstitutiva) {
    return dataJaPassou(dataSubstitutiva);
  }

  return !dataDaAulaValida(item);
}

function dadosAtivos() {
  return dados.filter(item => {
    const cicloEncerrado = cicloDaAulaEncerrado(item);

    return aulasRealizadas.checked
      ? !dataDaAulaValida(item)
      : !cicloEncerrado;
  });
}

function dataFormatada(item) {
  const mes = numeroMes(item.mes);

  if (!mes) {
    return item.dia || "-";
  }

  return `${String(item.dia).padStart(2, "0")}/${mes}/${item.ano}`;
}

function ehPraticaClinica(item) {
  return normalizar(item.disciplina)
    .includes("pratica clinica");
}

function turmasDisponiveis() {
  const mes = selects.mes.value;
  const disciplina =
    selects.disciplina.value;
  const unidade =
    selects.unidade.value;

  let lista = dadosAtivos();

  if (mes) {
    lista = lista.filter(item =>
      mesComAno(item) === mes
    );
  }

  if (disciplina) {
    lista = lista.filter(item =>
      disciplinaCorrespondeAoFiltro(
        item.disciplina,
        disciplina
      )
    );
  }

  if (unidade) {
    lista = lista.filter(item =>
      item.unidade === unidade
    );
  }

  return unicos(
    lista.map(item => item.turma)
  );
}

function renderizarListaTurmas() {
  const busca =
    normalizar(selects.turma.value);

  const turmas =
    turmasDisponiveis().filter(turma =>
      normalizar(turma).includes(busca)
    );

  listaTurmas.innerHTML = "";

  if (!turmas.length) {
    const vazio =
      document.createElement("div");

    vazio.className =
      "item-turma vazio";

    vazio.textContent =
      "Nenhuma turma encontrada";

    listaTurmas.appendChild(vazio);
    listaTurmas.classList.remove("escondido");

    return;
  }

  turmas.forEach(turma => {
    const item =
      document.createElement("button");

    item.type = "button";
    item.className = "item-turma";
    item.textContent = turma;

    item.addEventListener(
      "mousedown",
      event => {
        event.preventDefault();

        selects.turma.value = turma;

        listaTurmas.classList.add(
          "escondido"
        );

        atualizarFiltros();
        consultar();
      }
    );

    listaTurmas.appendChild(item);
  });

  listaTurmas.classList.remove(
    "escondido"
  );
}
function atualizarFiltros() {
  const base = dadosAtivos();

  const mesAtual =
    selects.mes.value;

  const turmaAtual =
    selects.turma.value;

  const disciplinaAtual =
    selects.disciplina.value;

  const unidadeAtual =
    selects.unidade.value;

  let listaSemUnidade = base;

  if (mesAtual) {
    listaSemUnidade =
      listaSemUnidade.filter(item =>
        mesComAno(item) === mesAtual
      );
  }

  if (turmaAtual) {
    listaSemUnidade =
      listaSemUnidade.filter(item =>
        normalizar(item.turma).includes(
          normalizar(turmaAtual)
        )
      );
  }

  if (disciplinaAtual) {
    listaSemUnidade =
      listaSemUnidade.filter(item =>
        disciplinaCorrespondeAoFiltro(
          item.disciplina,
          disciplinaAtual
        )
      );
  }

  preencherSelect(
    selects.mes,
    [...new Set(ordenarAulas(base).filter(item => item.mes).map(mesComAno))],
    "Todos os meses",
    valor => valor.slice(0, valor.lastIndexOf(" "))
  );

  preencherSelectDisciplina(
    disciplinasUnicas()
  );

  preencherSelect(
    selects.unidade,
    unicos(
      listaSemUnidade.map(
        item => item.unidade
      )
    ),
    "Todas as unidades"
  );

  selects.mes.value = mesAtual;
  selects.turma.value = turmaAtual;
  selects.disciplina.value =
    disciplinaAtual;
  selects.unidade.value =
    unidadeAtual;

}

function disciplinaCorrespondeAoFiltro(disciplina, chaveSelecionada) {
  const familia = chaveSelecionada.replace(/-(?:teorica|pratica(?:-[123])?)$/, "");
  const chaves = MATRIZ_CURRICULAR
    .filter(item => item.chave.replace(/-(?:teorica|pratica(?:-[123])?)$/, "") === familia)
    .map(item => item.chave);
  return chaves.some(chave => disciplinaPertenceAMatriz(disciplina, chave));
}

function filtrarDados() {
  const mes =
    selects.mes.value;

  const turma =
    normalizar(selects.turma.value);

  const disciplina =
    selects.disciplina.value;

  const unidade =
    selects.unidade.value;

  return dadosAtivos().filter(item => {
    const correspondeMes =
      !mes ||
      mesComAno(item) === mes;

    const correspondeTurma =
      !turma ||
      normalizar(item.turma)
        .includes(turma);

    const correspondeDisciplina =
      !disciplina ||
      disciplinaCorrespondeAoFiltro(
        item.disciplina,
        disciplina
      );

    const correspondeUnidade =
      !unidade ||
      item.unidade === unidade;

    return (
      correspondeMes &&
      correspondeTurma &&
      correspondeDisciplina &&
      correspondeUnidade
    );
  });
}

function escaparHtml(valor) {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function ordenarAulas(lista) {
  return [...lista].sort((a, b) => {
    const diferencaAno = a.ano - b.ano;
    if (diferencaAno !== 0) {
      return diferencaAno;
    }

    const diferencaMes =
      ordemMes(a.mes) -
      ordemMes(b.mes);

    if (diferencaMes !== 0) {
      return diferencaMes;
    }

    const diaA =
      Number.parseInt(a.dia, 10) || 99;

    const diaB =
      Number.parseInt(b.dia, 10) || 99;

    return diaA - diaB;
  });
}

function cardSemData(disciplina) {
  return `
    <article class="card card-sem-data">
      <h2>
        ${escaparHtml(disciplina.titulo)}
      </h2>

      <div class="estado">
        Aguarde. Nosso cronograma é atualizado semestralmente e, no momento, ainda não possuímos uma data definida para esta disciplina.
.
      </div>
    </article>
  `;
}

function partesDaDisciplina(item) {
  const titulo = nomeDisciplinaPadrao(item.disciplina || "Disciplina");
  const partes = titulo.match(/^(.*?)\s*[-–]\s*(Teórica|Teoria|Prática(?:\s+(?:III|II|I|lll|ll|l|[123]))?)\s*$/i);
  return {
    nome: partes ? partes[1].trim() : titulo,
    modalidade: partes ? partes[2] : (ehPraticaClinica(item) ? "Prática Clínica" : "Aula")
  };
}

function textoUnidade(unidade) {
  const texto = unidade || "Unidade não informada";
  if (normalizar(texto).includes("sincrona")) {
    return `<span class="cabecalho-sincrona">${escaparHtml(texto)}</span> <span class="cabecalho-ao-vivo">(ao vivo)</span>`;
  }
  return escaparHtml(texto);
}

function textoModalidade(modalidade, aula) {
  const sincrona = aula && MATRIZ_CURRICULAR.some(disciplina =>
    disciplina.grupo === "Aulas Síncronas" &&
    disciplinaPertenceAMatriz(aula.disciplina, disciplina.chave)
  );
  if (sincrona) {
    return '<span class="modalidade-sincrona">Aula síncrona</span> <span class="modalidade-ao-vivo">(ao vivo)</span>';
  }
  if (["teoria", "teorica"].includes(normalizar(modalidade))) {
    return '<span class="modalidade-teoria">Aula Teórica</span> <span class="modalidade-presencial">(Presencial)</span>';
  }
  if (/^pratica(?:\s|$)/.test(normalizar(modalidade))) {
    return `<span class="modalidade-pratica">Aula ${escaparHtml(modalidade)}</span> <span class="modalidade-pratica-presencial">(Presencial)</span>`;
  }
  return escaparHtml(modalidade);
}

function renderizarCards(lista) {
  const grupos = new Map();
  lista.forEach(item => {
    const { nome } = partesDaDisciplina(item);
    const chave = JSON.stringify([item.ano, item.mes, item.turma, item.unidade, normalizar(nome),
      item.avaliacaoRegular, item.avaliacaoSubstitutiva]);
    if (!grupos.has(chave)) grupos.set(chave, []);
    grupos.get(chave).push(item);
  });
  return [...grupos.values()].map(itens => cardComData(itens)).join("");
}

function cardComData(itens) {
  const item = itens[0];
  const { nome } = partesDaDisciplina(item);
  const pratica = ehPraticaClinica(item);
  const cardRealizada = aulasRealizadas.checked;
  const cardCinza = itens.every(aula => !dataDaAulaValida(aula));
  const referenteAOutubro = normalizar(item.mes) === "novembro" &&
    itens.some(aula => Number(aula.dia) === 1) &&
    /\bbios?seguranca\b/.test(normalizar(item.disciplina));
  const tituloSecao = nome.replace(/^Procedimentos? Injetáveis? Estéticos?:\s*/i, "");
  return `
    <article class="card ${cardCinza ? "card-cinza" : ""} ${cardRealizada ? "card-realizada" : ""}">
      <header class="card-cabecalho">
        <h2>${escaparHtml(item.mes || "Mês não informado")} ${item.ano}</h2>
        <p class="card-unidade">${textoUnidade(item.unidade)}</p>
        <p class="card-turma">Código da turma: <strong>${escaparHtml(item.turma || "-")}</strong></p>
        ${referenteAOutubro ? '<p class="mes-referencia-outubro">Aula referente ao mês de outubro</p>' : ""}
      </header>
      <section class="card-secao" aria-label="Aulas">
        <h3 class="card-disciplina">${escaparHtml(tituloSecao)}</h3>
        <div class="card-aulas">
          ${itens.map(aula => `
            <div class="card-aula ${!dataDaAulaValida(aula) ? "aula-realizada" : ""}">
              <p class="card-modalidade">${textoModalidade(partesDaDisciplina(aula).modalidade, aula)}</p>
              <strong class="card-data">${escaparHtml(dataFormatada(aula))}</strong>
            </div>`).join("")}
        </div>
      </section>
      <section class="card-secao card-avaliacoes" aria-label="Avaliações">
        <div class="card-provas">
          <div class="card-prova ${pratica ? "sem-prova" : ""}">
            <h4>Avaliação regular</h4>
            <p>${escaparHtml(pratica ? "Prática Clínica" : item.avaliacaoRegular || "Não informado")}</p>
          </div>
          <div class="card-prova ${pratica ? "sem-prova" : ""}">
            <h4>Avaliação substitutiva</h4>
            <p>${escaparHtml(pratica ? "Prática Clínica" : item.avaliacaoSubstitutiva || "Não informado")}</p>
          </div>
        </div>
      </section>
    </article>
  `;
}

function rolarParaPrimeiroCardRosa() {
  if (aulasRealizadas.checked) {
    return;
  }

  requestAnimationFrame(() => {
    const primeiroCardRosa =
      listaResultado.querySelector(
        ".card:not(.card-cinza)"
      );

    if (!primeiroCardRosa) {
      return;
    }

    const topoCard =
      primeiroCardRosa.getBoundingClientRect().top;

    const topoLista =
      listaResultado.getBoundingClientRect().top;

    listaResultado.scrollTo({
      top:
        listaResultado.scrollTop +
        topoCard -
        topoLista,
      behavior: "smooth"
    });
  });
}

function consultar() {
  const listaFiltrada = ordenarAulas(
    filtrarDados()
  );

  const disciplinaSelecionada =
    selects.disciplina.value;

  /*
   * Quando nenhuma disciplina estiver selecionada:
   * mostra somente as aulas que possuem datas na planilha.
   */
  if (!disciplinaSelecionada) {
    if (!listaFiltrada.length) {
      listaResultado.innerHTML = "";

      listaResultado.classList.add(
        "escondido"
      );

      estadoInicial.textContent =
        "Nenhuma aula encontrada para os filtros selecionados.";

      estadoInicial.classList.remove(
        "escondido"
      );

      return;
    }

    const html = renderizarCards(listaFiltrada);

    estadoInicial.classList.add(
      "escondido"
    );

    listaResultado.classList.remove(
      "escondido"
    );

    listaResultado.innerHTML = html;
    rolarParaPrimeiroCardRosa();

    return;
  }

  /*
   * Quando uma disciplina específica estiver selecionada:
   * mostra as datas dela ou o aviso de que ainda não possui data.
   */
  const disciplinaMatriz =
    MATRIZ_CURRICULAR.find(item =>
      item.chave === disciplinaSelecionada
    );

  if (!disciplinaMatriz) {
    estadoInicial.textContent =
      "Disciplina não encontrada.";

    estadoInicial.classList.remove(
      "escondido"
    );

    listaResultado.classList.add(
      "escondido"
    );

    return;
  }

  const aulasDaDisciplina =
    listaFiltrada.filter(item =>
      disciplinaCorrespondeAoFiltro(
        item.disciplina,
        disciplinaSelecionada
      )
    );

  let html = "";

  if (!aulasDaDisciplina.length) {
    if (aulasRealizadas.checked) {
      listaResultado.innerHTML = "";
      listaResultado.classList.add(
        "escondido"
      );

      estadoInicial.textContent =
        "Nenhuma aula realizada encontrada para os filtros selecionados.";

      estadoInicial.classList.remove(
        "escondido"
      );

      return;
    }

    html = cardSemData(disciplinaMatriz);
  } else {
    html = renderizarCards(aulasDaDisciplina);
  }

  estadoInicial.classList.add(
    "escondido"
  );

  listaResultado.classList.remove(
    "escondido"
  );

  listaResultado.innerHTML = html;
  rolarParaPrimeiroCardRosa();
}

function limparConsulta() {
  selects.mes.value = "";
  selects.turma.value = "";
  selects.disciplina.value = "";
  selects.unidade.value = "";
  aulasRealizadas.checked = false;

  listaTurmas.classList.add(
    "escondido"
  );

  atualizarFiltros();
  consultar();
}

selects.mes.addEventListener(
  "change",
  () => {
    atualizarFiltros();
    consultar();
  }
);

selects.turma.addEventListener(
  "focus",
  () => {
    renderizarListaTurmas();
  }
);

selects.turma.addEventListener(
  "click",
  () => {
    renderizarListaTurmas();
  }
);

selects.turma.addEventListener(
  "input",
  () => {
    renderizarListaTurmas();
    atualizarFiltros();
    consultar();
  }
);

selects.turma.addEventListener(
  "blur",
  () => {
    setTimeout(() => {
      listaTurmas.classList.add(
        "escondido"
      );
    }, 150);
  }
);

limparTurma.addEventListener(
  "click",
  () => {
    selects.turma.value = "";
    selects.turma.focus();

    atualizarFiltros();
    consultar();
    renderizarListaTurmas();
  }
);

selects.disciplina.addEventListener(
  "change",
  () => {
    atualizarFiltros();
    consultar();
    }
);

selects.unidade.addEventListener(
  "change",
  () => {
    atualizarFiltros();
    consultar();
  }
);

aulasRealizadas.addEventListener(
  "change",
  () => {
    selects.mes.value = "";
    selects.turma.value = "";
    selects.disciplina.value = "";
    selects.unidade.value = "";

    listaTurmas.classList.add(
      "escondido"
    );

    atualizarFiltros();
    consultar();
  }
);

document
  .getElementById("limpar")
  .addEventListener(
    "click",
    limparConsulta
  );

document.addEventListener(
  "click",
  event => {
    const campoTurma =
      document.querySelector(
        ".campo-turma"
      );

    if (
      campoTurma &&
      !campoTurma.contains(event.target)
    ) {
      listaTurmas.classList.add(
        "escondido"
      );
    }
  }
);

async function iniciar() {
  try {
    estadoInicial.textContent =
      "Carregando planilha...";

    const resposta = await fetch(
      "./cronograma.xlsx?v=" +
      Date.now(),
      { cache: "no-store" }
    );

    if (!resposta.ok) {
      throw new Error(
        "Planilha não encontrada."
      );
    }

    const arrayBuffer =
      await resposta.arrayBuffer();

    const workbook = XLSX.read(
      arrayBuffer,
      {
        type: "array"
      }
    );

    dados = lerPlanilha(workbook);

    atualizarFiltros();
    consultar();
  } catch (erro) {
    console.error(erro);

    estadoInicial.textContent =
      "Não foi possível carregar a planilha cronograma.xlsx.";
  }
}

iniciar();
