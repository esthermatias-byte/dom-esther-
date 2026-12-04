// ==========================================================
// JOGO: Financiamento Legal
// Autora: Esther - 8º ano A - Educação Financeira
// ==========================================================

// Lista das 8 rodadas com dificuldade aumentando aos poucos
const rodadas = [
  {
    tipo: "Desconto à Vista",
    titulo: "Rodada 1: Entrada com Desconto",
    descricao: "A entrada de uma casa custa R$ 10.000,00. Pagando hoje à vista, a construtora dá 10% de desconto. Qual o valor final da entrada?",
    opcoes: ["R$ 9.000,00", "R$ 9.900,00", "R$ 11.000,00", "R$ 8.500,00"],
    correta: 0,
    explicacao: "10% de R$ 10.000,00 é R$ 1.000,00. Subtraindo o desconto: 10.000 - 1.000 = R$ 9.000,00."
  },
  {
    tipo: "Juros Simples",
    titulo: "Rodada 2: Parcela Atrasada",
    descricao: "Uma parcela de R$ 1.000,00 atrasou e teve multa de 5% de juros. Quanto o cliente vai pagar no total?",
    opcoes: ["R$ 1.500,00", "R$ 1.050,00", "R$ 950,00", "R$ 1.005,00"],
    correta: 1,
    explicacao: "5% de R$ 1.000,00 é R$ 50,00. Somando os juros: 1.000 + 50 = R$ 1.050,00."
  },
  {
    tipo: "Desconto à Vista",
    titulo: "Rodada 3: Pintura da Fachada",
    descricao: "O pacote de pintura externa custa R$ 4.000,00, mas tem 20% de desconto para pagamento no Pix. Qual será o valor pago?",
    opcoes: ["R$ 3.800,00", "R$ 3.000,00", "R$ 3.200,00", "R$ 4.800,00"],
    correta: 2,
    explicacao: "10% de R$ 4.000,00 é R$ 400,00, então 20% é R$ 800,00. Fazendo 4.000 - 800 = R$ 3.200,00."
  },
  {
    tipo: "Juros no Financiamento",
    titulo: "Rodada 4: Reforma da Cozinha",
    descricao: "Um empréstimo de R$ 5.000,00 para reforma cobra 10% de juros no total. Qual será o valor final pago pelo cliente?",
    opcoes: ["R$ 5.050,00", "R$ 4.500,00", "R$ 6.000,00", "R$ 5.500,00"],
    correta: 3,
    explicacao: "10% de R$ 5.000,00 é R$ 500,00. Somando ao valor inicial: 5.000 + 500 = R$ 5.500,00."
  },
  {
    tipo: "Desconto Especial",
    titulo: "Rodada 5: Taxa de Documentação",
    descricao: "A taxa de cartório e escritura custa R$ 2.400,00. Por ser o primeiro imóvel, há 25% de desconto. Quanto custará a taxa?",
    opcoes: ["R$ 1.800,00", "R$ 2.000,00", "R$ 1.600,00", "R$ 2.150,00"],
    correta: 0,
    explicacao: "25% é a quarta parte (dividir por 4). 2.400 ÷ 4 = R$ 600,00 de desconto. Logo, 2.400 - 600 = R$ 1.800,00."
  },
  {
    tipo: "Juros em 2 Meses",
    titulo: "Rodada 6: Acordo de Juros Simples",
    descricao: "Um saldo de R$ 2.000,00 será pago após 2 meses com juros simples de 5% ao mês (10% no total). Qual o valor final?",
    opcoes: ["R$ 2.100,00", "R$ 2.200,00", "R$ 2.500,00", "R$ 2.020,00"],
    correta: 1,
    explicacao: "5% de R$ 2.000,00 é R$ 100,00 por mês. Em 2 meses são R$ 200,00 de juros: 2.000 + 200 = R$ 2.200,00."
  },
  {
    tipo: "Comparação Confiável",
    titulo: "Rodada 7: Energia Solar na Casa",
    descricao: "O kit solar custa R$ 8.000,00 com 15% de desconto à vista. Qual é o valor final com esse desconto?",
    opcoes: ["R$ 7.200,00", "R$ 6.500,00", "R$ 6.800,00", "R$ 7.850,00"],
    correta: 2,
    explicacao: "10% de 8.000 é 800, e 5% é 400. Somando, 15% = R$ 1.200,00 de desconto. 8.000 - 1.200 = R$ 6.800,00."
  },
  {
    tipo: "Desafio Final",
    titulo: "Rodada 8: Quitação Antecipada",
    descricao: "Faltam R$ 12.000,00 para quitar a casa, mas se atrasar 3 meses haverá juros simples de 4% ao mês (12% no total). Quanto sairia com atraso?",
    opcoes: ["R$ 12.480,00", "R$ 13.200,00", "R$ 12.120,00", "R$ 13.440,00"],
    correta: 3,
    explicacao: "4% ao mês × 3 meses = 12% de juros. 12% de R$ 12.000,00 é R$ 1.440,00. Somando: 12.000 + 1.440 = R$ 13.440,00."
  }
];

// Variáveis de estado do jogo
let indiceRodada = 0;
let vidas = 3;
let pontos = 0;
let tempoInicio = 0;
let respondeuRodada = false;

// Elementos da tela
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const textoRodada = document.getElementById("texto-rodada");
const textoVidas = document.getElementById("texto-vidas");
const textoPontos = document.getElementById("texto-pontos");

const etiquetaTipo = document.getElementById("etiqueta-tipo");
const tituloProposta = document.getElementById("titulo-proposta");
const descricaoProposta = document.getElementById("descricao-proposta");
const areaOpcoes = document.getElementById("area-opcoes");

const caixaFeedback = document.getElementById("caixa-feedback");
const tituloFeedback = document.getElementById("titulo-feedback");
const textoFeedback = document.getElementById("texto-feedback");
const btnProxima = document.getElementById("btn-proxima");

// Funções de comunicação com o portal (vrgame)
function enviarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  window.parent.postMessage({ type: "vrgame:resize", height: altura }, "*");
}

function aplicarTema(tema) {
  if (tema === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  enviarAlturaPortal();
}

// Alternar tema manualmente pelo botão
document.getElementById("btn-tema").addEventListener("click", () => {
  const temaAtual = document.documentElement.getAttribute("data-theme");
  aplicarTema(temaAtual === "dark" ? "light" : "dark");
});

// Escutar mensagens enviadas pelo portal
window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    const temaRecebido = dados.theme || dados.value || "light";
    aplicarTema(temaRecebido);
  }

  if (dados.type === "vrgame:fullscreen") {
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    setTimeout(enviarAlturaPortal, 100);
  }
});

// Trocar qual tela aparece
function mostrarTela(telaAtiva) {
  telaInicio.classList.remove("ativa");
  telaJogo.classList.remove("ativa");
  telaFim.classList.remove("ativa");
  telaAtiva.classList.add("ativa");
  enviarAlturaPortal();
}

// Atualizar cabeçalho de status (rodada, corações e pontos)
function atualizarStatus() {
  textoRodada.textContent = `Rodada ${indiceRodada + 1} de ${rodadas.length}`;
  const coracoesCheios = "❤️".repeat(Math.max(0, vidas));
  const coracoesVazios = "🤍".repeat(Math.max(0, 3 - vidas));
  textoVidas.textContent = coracoesCheios + coracoesVazios;
  textoPontos.textContent = `Pontos: ${pontos}`;
}

// Carregar a rodada atual na tela
function carregarRodada() {
  respondeuRodada = false;
  caixaFeedback.classList.add("oculto");
  caixaFeedback.classList.remove("acerto", "erro");
  areaOpcoes.innerHTML = "";

  const atual = rodadas[indiceRodada];
  etiquetaTipo.textContent = atual.tipo;
  tituloProposta.textContent = atual.titulo;
  descricaoProposta.textContent = atual.descricao;

  atualizarStatus();

  atual.opcoes.forEach((textoOpcao, indice) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-opcao";
    botao.textContent = textoOpcao;
    botao.addEventListener("click", () => verificarResposta(indice, botao));
    areaOpcoes.appendChild(botao);
  });

  btnProxima.textContent =
    indiceRodada === rodadas.length - 1 ? "Ver Resultado Final" : "Próxima Rodada";

  enviarAlturaPortal();
}

// Verificar se o jogador acertou ou errou
function verificarResposta(indiceEscolhido, botaoClicado) {
  if (respondeuRodada) return;
  respondeuRodada = true;

  const atual = rodadas[indiceRodada];
  const todosBotoes = areaOpcoes.querySelectorAll(".btn-opcao");

  todosBotoes.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === atual.correta) {
      btn.classList.add("correta");
    }
  });

  if (indiceEscolhido === atual.correta) {
    pontos += 100;
    tituloFeedback.textContent = "✅ Conta confiável! Você acertou!";
    caixaFeedback.classList.add("acerto");
  } else {
    vidas -= 1;
    botaoClicado.classList.add("errada");
    tituloFeedback.textContent = "❌ Ops! Esse cálculo não fecha.";
    caixaFeedback.classList.add("erro");
  }

  textoFeedback.textContent = atual.explicacao;
  caixaFeedback.classList.remove("oculto");
  atualizarStatus();

  if (vidas <= 0) {
    btnProxima.textContent = "Ver Resultado";
  }

  enviarAlturaPortal();
}

// Avançar para a próxima rodada ou encerrar o jogo
function avancarJogo() {
  if (vidas <= 0 || indiceRodada + 1 >= rodadas.length) {
    finalizarJogo();
  } else {
    indiceRodada += 1;
    carregarRodada();
  }
}

// Mostrar tela final e avisar o portal
function finalizarJogo() {
  mostrarTela(telaFim);

  const venceu = vidas > 0;
  const tituloFinal = document.getElementById("titulo-final");
  const mensagemFinal = document.getElementById("mensagem-final");
  const pontosFinais = document.getElementById("pontos-finais");
  const rodadasFinais = document.getElementById("rodadas-finais");

  const rodadasConcluidas = venceu ? rodadas.length : indiceRodada;

  if (venceu) {
    tituloFinal.textContent = "🏆 Parabéns! Negócio Fechado com Segurança!";
    mensagemFinal.textContent =
      "Você conferiu todas as propostas de juros e descontos sem perder todas as suas vidas. Dá para confiar nos seus cálculos!";
  } else {
    tituloFinal.textContent = "💼 Suas vidas de confiança acabaram!";
    mensagemFinal.textContent =
      "Algumas contas passaram despercebidas, mas faz parte do treino. Revise os percentuais e tente novamente!";
  }

  pontosFinais.textContent = pontos;
  rodadasFinais.textContent = rodadasConcluidas;

  const tempoEmMs = Date.now() - tempoInicio;
  const maximo = rodadas.length * 100;

  window.parent.postMessage(
    {
      type: "vrgame:finish",
      score: pontos,
      maxScore: maximo,
      timeMs: tempoEmMs,
      detail: { jogo: "financiamento-legal" }
    },
    "*"
  );

  enviarAlturaPortal();
}

// Iniciar ou reiniciar a partida
function iniciarPartida() {
  indiceRodada = 0;
  vidas = 3;
  pontos = 0;
  tempoInicio = Date.now();
  mostrarTela(telaJogo);
  carregarRodada();
}

// Eventos dos botões principais
document.getElementById("btn-comecar").addEventListener("click", iniciarPartida);
document.getElementById("btn-proxima").addEventListener("click", avancarJogo);
document.getElementById("btn-reiniciar").addEventListener("click", iniciarPartida);

// Avisar o portal assim que o jogo terminar de carregar
window.addEventListener("load", () => {
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    aplicarTema("dark");
  }
  window.parent.postMessage({ type: "vrgame:ready" }, "*");
  enviarAlturaPortal();
});

window.addEventListener("resize", enviarAlturaPortal);