// ==========================================================
// PORTFÓLIO - Gabriel Ribeiro Alves Teixeira
// Funções:
//  1. aplicarTemaSalvo / alternarTema   -> tema claro e escuro
//  2. alternarMenu                      -> menu hambúrguer no celular
//  3. atualizarAnoRodape                -> ano automático no rodapé
//  4. iniciarEfeitoDigitacao            -> texto que digita sozinho
//  5. revelarAoRolar                    -> animação ao rolar a página
//  6. animarBarrasHabilidades           -> barras de habilidades
//  7. filtrarProjetos                   -> filtro por categoria
//  8. validarFormulario                 -> validação do contato
//  9. copiarEmail                       -> copia o e-mail
// ==========================================================

const EMAIL_CONTATO = "gr11022008@gmail.com";

// ---------- 1. Tema claro / escuro ----------
function lerTemaSalvo() {
  try {
    return localStorage.getItem("tema");
  } catch (erro) {
    return null;
  }
}

function salvarTema(tema) {
  try {
    localStorage.setItem("tema", tema);
  } catch (erro) {
    // sem armazenamento disponível: apenas ignora
  }
}

function temaAtualEhEscuro() {
  const raiz = document.documentElement;
  return raiz.getAttribute("data-tema") === "escuro";
}

function atualizarIconeTema() {
  const botao = document.getElementById("botao-tema");
  if (!botao) return;
  const escuro = temaAtualEhEscuro();
  botao.textContent = escuro ? "☀️" : "🌙";
  botao.setAttribute("aria-label", escuro ? "Mudar para tema claro" : "Mudar para tema escuro");
}

function aplicarTemaSalvo() {
  const salvo = lerTemaSalvo();
  if (salvo === "claro" || salvo === "escuro") {
    document.documentElement.setAttribute("data-tema", salvo);
  }
  atualizarIconeTema();
}

function alternarTema() {
  const novoTema = temaAtualEhEscuro() ? "claro" : "escuro";
  document.documentElement.setAttribute("data-tema", novoTema);
  salvarTema(novoTema);
  atualizarIconeTema();
}

// ---------- 2. Menu no celular ----------
function alternarMenu() {
  const menu = document.getElementById("menu-principal");
  const botao = document.getElementById("botao-menu");
  const aberto = menu.classList.toggle("aberto");
  botao.setAttribute("aria-expanded", String(aberto));
  botao.textContent = aberto ? "✕" : "☰";
}

// ---------- 3. Ano no rodapé ----------
function atualizarAnoRodape() {
  const campoAno = document.getElementById("ano-atual");
  if (campoAno) {
    campoAno.textContent = new Date().getFullYear();
  }
}

// ---------- 4. Efeito de digitação ----------
function iniciarEfeitoDigitacao() {
  const alvo = document.getElementById("texto-digitado");
  if (!alvo) return;

  const frases = [
    "Estudante de Computação",
    "Desenvolvedor em formação",
    "Curioso por tecnologia",
  ];
  const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduzirMovimento) {
    alvo.textContent = frases[0];
    return;
  }

  let indiceFrase = 0;
  let indiceLetra = 0;
  let apagando = false;

  function passo() {
    const fraseAtual = frases[indiceFrase];
    alvo.textContent = fraseAtual.slice(0, indiceLetra);

    let espera = apagando ? 40 : 90;

    if (!apagando && indiceLetra === fraseAtual.length) {
      apagando = true;
      espera = 1400;
    } else if (apagando && indiceLetra === 0) {
      apagando = false;
      indiceFrase = (indiceFrase + 1) % frases.length;
      espera = 400;
    } else {
      indiceLetra += apagando ? -1 : 1;
    }
    setTimeout(passo, espera);
  }
  passo();
}

// ---------- 5. Revelar elementos ao rolar ----------
function revelarAoRolar() {
  const elementos = document.querySelectorAll(".revelar");
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visivel"));
    return;
  }
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  elementos.forEach((el) => observador.observe(el));
}

// ---------- 6. Barras de habilidades ----------
function animarBarrasHabilidades() {
  const barras = document.querySelectorAll(".barra-preenchimento");
  if (barras.length === 0) return;

  const preencher = (barra) => {
    barra.style.width = barra.dataset.nivel + "%";
  };

  if (!("IntersectionObserver" in window)) {
    barras.forEach(preencher);
    return;
  }
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          preencher(entrada.target);
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  barras.forEach((barra) => observador.observe(barra));
}

// ---------- 7. Filtro de projetos ----------
function filtrarProjetos(categoria) {
  const cartoes = document.querySelectorAll(".cartao-projeto");
  let visiveis = 0;

  cartoes.forEach((cartao) => {
    const combina = categoria === "todos" || cartao.dataset.categoria === categoria;
    cartao.classList.toggle("escondido", !combina);
    if (combina) visiveis++;
  });

  const aviso = document.getElementById("mensagem-vazia");
  if (aviso) {
    aviso.hidden = visiveis > 0;
  }
}

function iniciarFiltros() {
  const botoes = document.querySelectorAll(".botao-filtro");
  botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoes.forEach((b) => {
        b.classList.remove("ativo");
        b.setAttribute("aria-pressed", "false");
      });
      botao.classList.add("ativo");
      botao.setAttribute("aria-pressed", "true");
      filtrarProjetos(botao.dataset.filtro);
    });
  });
}

// ---------- 8. Validação do formulário ----------
function mostrarErroCampo(campo, mensagem) {
  const grupo = campo.closest(".campo");
  const aviso = grupo.querySelector(".campo-erro");
  grupo.classList.toggle("com-erro", mensagem !== "");
  aviso.textContent = mensagem;
}

function emailEhValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function validarFormulario(formulario) {
  const nome = formulario.elements["nome"];
  const email = formulario.elements["email"];
  const mensagem = formulario.elements["mensagem"];
  let valido = true;

  if (nome.value.trim().length < 3) {
    mostrarErroCampo(nome, "Digite seu nome (mínimo 3 letras).");
    valido = false;
  } else {
    mostrarErroCampo(nome, "");
  }

  if (!emailEhValido(email.value.trim())) {
    mostrarErroCampo(email, "Digite um e-mail válido.");
    valido = false;
  } else {
    mostrarErroCampo(email, "");
  }

  if (mensagem.value.trim().length < 10) {
    mostrarErroCampo(mensagem, "Escreva uma mensagem com pelo menos 10 caracteres.");
    valido = false;
  } else {
    mostrarErroCampo(mensagem, "");
  }

  return valido;
}

function iniciarFormulario() {
  const formulario = document.getElementById("formulario-contato");
  if (!formulario) return;

  const retorno = document.getElementById("mensagem-formulario");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    retorno.textContent = "";

    if (!validarFormulario(formulario)) return;

    const nome = formulario.elements["nome"].value.trim();
    const texto = formulario.elements["mensagem"].value.trim();
    const assunto = encodeURIComponent("Contato pelo portfólio - " + nome);
    const corpo = encodeURIComponent(texto);

    // abre o programa de e-mail do visitante já preenchido
    window.location.href = "mailto:" + EMAIL_CONTATO + "?subject=" + assunto + "&body=" + corpo;

    retorno.textContent = "Obrigado, " + nome.split(" ")[0] + "! Seu programa de e-mail foi aberto.";
    formulario.reset();
  });
}

// ---------- 9. Copiar e-mail ----------
function copiarEmail() {
  const botao = document.getElementById("botao-copiar-email");
  if (!botao) return;

  botao.addEventListener("click", async () => {
    const textoOriginal = botao.textContent;
    try {
      await navigator.clipboard.writeText(EMAIL_CONTATO);
      botao.textContent = "E-mail copiado!";
    } catch (erro) {
      botao.textContent = EMAIL_CONTATO;
    }
    setTimeout(() => {
      botao.textContent = textoOriginal;
    }, 2000);
  });
}

// ---------- Inicialização ----------
document.addEventListener("DOMContentLoaded", () => {
  aplicarTemaSalvo();
  atualizarAnoRodape();
  iniciarEfeitoDigitacao();
  revelarAoRolar();
  animarBarrasHabilidades();
  iniciarFiltros();
  iniciarFormulario();
  copiarEmail();

  const botaoTema = document.getElementById("botao-tema");
  if (botaoTema) botaoTema.addEventListener("click", alternarTema);

  const botaoMenu = document.getElementById("botao-menu");
  if (botaoMenu) botaoMenu.addEventListener("click", alternarMenu);
});
