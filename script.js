// Array contendo o caminho das imagens de Libras para cada fase do jogo
const fases = [
  {
    // Fase 1: Sinal de "Obrigado"
    sinalImg: "https://ifpr.edu.br/umuarama/wp-content/uploads/sites/26/2021/03/Obrigado.gif",
    altTexto: "Demonstração da pessoa fazendo o sinal de Obrigado em Libras",
    opcoes: ["Obrigado", "Por Favor", "Desculpa", "Oi"],
    correta: "Obrigado"
  },
  {
    // Fase 2: Sinal de "Ajuda / Apoio"
    sinalImg: "https://ifpr.edu.br/umuarama/wp-content/uploads/sites/26/2021/03/ellen-mascote.gif",
    altTexto: "Ilustração demonstrando um sinal em Libras",
    opcoes: ["Casa", "Ajuda", "Comer", "Aprender"],
    correta: "Ajuda"
  },
  {
    // Fase 3: Sinal internacional de "Eu te amo / Amor"
    sinalImg: "https://www.clipartmax.com/png/middle/219-2197481_twitter-eu-te-amo-em-libras.png",
    altTexto: "Sinal de mão indicando Eu Te Amo em Libras",
    opcoes: ["Trabalho", "Amigo", "Amor", "Saudade"],
    correta: "Amor"
  }
];

let faseAtual = 0;
let pontuacao = 0;

// Referências dos elementos da tela
const imgSinal = document.getElementById("imagem-sinal");
const containerOpcoes = document.getElementById("container-opcoes");
const displayFase = document.getElementById("fase-display");
const displayPontos = document.getElementById("pontos-display");
const alertaVisual = document.getElementById("alerta-visual");

// Função responsável por carregar os dados de cada fase
function carregarFase() {
  // Limpa o alerta da fase anterior
  alertaVisual.innerText = "";
  alertaVisual.className = "alerta-visual";
  
  const fase = fases[faseAtual];
  
  // Atualiza a imagem, acessibilidade (ALT) e contadores
  imgSinal.src = fase.sinalImg;
  imgSinal.alt = fase.altTexto;
  displayFase.innerText = `Fase: ${faseAtual + 1} / ${fases.length}`;
  
  // Limpa os botões anteriores e insere as opções da fase atual
  containerOpcoes.innerHTML = "";
  
  fase.opcoes.forEach(opcao => {
    const botao = document.createElement("button");
    botao.classList.add("btn-opcao");
    botao.innerText = opcao;
    botao.onclick = () => verificarResposta(opcao);
    containerOpcoes.appendChild(botao);
  });
}

// Validação visual da resposta do jogador
function verificarResposta(respostaSelecionada) {
  const fase = fases[faseAtual];
  
  if (respostaSelecionada === fase.correta) {
    pontuacao += 10;
    displayPontos.innerText = `Pontos: ${pontuacao}`;
    alertaVisual.innerText = "✨ CORRETO! ✨";
    alertaVisual.className = "alerta-visual acerto-flash";
    
    // Aguarda a animação visual antes de avançar de fase
    setTimeout(() => {
      faseAtual++;
      if (faseAtual < fases.length) {
        carregarFase();
      } else {
        finalizarJogo();
      }
    }, 1200);
  } else {
    alertaVisual.innerText = "❌ TENTE NOVAMENTE!";
    alertaVisual.className = "alerta-visual erro-flash";
  }
}

// Tela final de vitória
function finalizarJogo() {
  document.querySelector(".area-sinal").innerHTML = `
    <h2>🎉 Parabéns! Você concluiu o Desafio dos Sinais!</h2>
    <p style="margin-top: 15px; font-size: 1.2rem;">Sua pontuação final foi: <strong>${pontuacao} pontos</strong></p>
  `;
  containerOpcoes.innerHTML = `
    <button class="btn-opcao" style="grid-column: span 2;" onclick="reiniciarJogo()">Jogar Novamente</button>
  `;
}

function reiniciarJogo() {
  location.reload();
}

// Inicia o jogo no carregamento da página
carregarFase();