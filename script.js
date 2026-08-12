const corpo = document.body;
const botaoTema = document.querySelector("#botaoTema");
const botaoMenu = document.querySelector("#botaoMenu");
const menu = document.querySelector("#menu");
const botoesAbas = document.querySelectorAll(".aba");
const imagemExemplo = document.querySelector("#imagemExemplo");
const imagemUsuario = document.querySelector("#imagemUsuario");
const arquivoImagem = document.querySelector("#arquivoImagem");
const botaoImagem = document.querySelector("#botaoImagem");
const intensidade = document.querySelector("#intensidade");
const valorIntensidade = document.querySelector("#valorIntensidade");
const cards = document.querySelectorAll(".virar-card");
const recursos = document.querySelectorAll(".recurso-card");
const tituloRecurso = document.querySelector("#tituloRecurso");
const textoRecurso = document.querySelector("#textoRecurso");
const demoRecurso = document.querySelector("#demoRecurso");

let tamanhoFonte = 16;
let filtroAtual = "normal";

const dicasRecursos = {
  celular: {
    titulo: "Filtros do celular",
    texto: "No Android ou iPhone, procure nas configurações por Acessibilidade e depois por filtros ou correção de cor.",
    classe: "",
  },
  camera: {
    titulo: "Câmera e aplicativos",
    texto: "Aponte a câmera para um objeto e use aplicativos que identificam ou aproximam o nome da cor.",
    classe: "demo-camera",
  },
  lentes: {
    titulo: "Lentes com filtros",
    texto: "Algumas lentes podem melhorar o contraste entre cores, mas não funcionam igual para todas as pessoas e não curam o daltonismo.",
    classe: "demo-lentes",
  },
  contraste: {
    titulo: "Contraste e brilho",
    texto: "Compare texto escuro em fundo claro ou texto claro em fundo escuro. O importante é deixar a leitura confortável.",
    classe: "demo-contraste",
  },
  padroes: {
    titulo: "Padrões além da cor",
    texto: "Use símbolos, letras, texturas e rótulos. Assim a informação não depende apenas da cor.",
    classe: "demo-padroes",
  },
};

botaoTema.addEventListener("click", () => {
  corpo.classList.toggle("tema-escuro");
  botaoTema.textContent = corpo.classList.contains("tema-escuro") ? "☀" : "☾";
});

botaoMenu.addEventListener("click", (evento) => {
  evento.stopPropagation();
  menu.classList.toggle("aberto");
});

menu.addEventListener("click", (evento) => {
  evento.stopPropagation();
});

botaoImagem.addEventListener("click", () => {
  arquivoImagem.click();
});

arquivoImagem.addEventListener("change", () => {
  const arquivo = arquivoImagem.files[0];

  if (arquivo) {
    imagemUsuario.src = URL.createObjectURL(arquivo);
    imagemExemplo.classList.add("com-imagem");
  }
});

document.querySelector("#aumentarFonte").addEventListener("click", () => {
  if (tamanhoFonte < 20) {
    tamanhoFonte++;
    document.documentElement.style.setProperty("--tamanho-fonte", tamanhoFonte + "px");
  }
});

document.querySelector("#diminuirFonte").addEventListener("click", () => {
  if (tamanhoFonte > 14) {
    tamanhoFonte--;
    document.documentElement.style.setProperty("--tamanho-fonte", tamanhoFonte + "px");
  }
});

botoesAbas.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesAbas.forEach((aba) => aba.classList.remove("ativa"));
    botao.classList.add("ativa");

    const temImagem = imagemExemplo.classList.contains("com-imagem");
    imagemExemplo.className = temImagem ? "imagem-exemplo com-imagem" : "imagem-exemplo";
    filtroAtual = botao.dataset.filtro;
    imagemExemplo.classList.add(filtroAtual);
    aplicarIntensidade();
  });
});

intensidade.addEventListener("input", () => {
  valorIntensidade.textContent = intensidade.value + "%";
  aplicarIntensidade();
});

function aplicarIntensidade() {
  const valor = intensidade.value / 100;

  if (filtroAtual === "normal") {
    imagemExemplo.style.filter = "none";
  }

  if (filtroAtual === "protanopia") {
    imagemExemplo.style.filter = `sepia(${0.45 * valor}) saturate(${1 - 0.35 * valor}) hue-rotate(${-35 * valor}deg)`;
  }

  if (filtroAtual === "deuteranopia") {
    imagemExemplo.style.filter = `sepia(${0.35 * valor}) saturate(${1 - 0.45 * valor}) hue-rotate(${20 * valor}deg)`;
  }

  if (filtroAtual === "tritanopia") {
    imagemExemplo.style.filter = `sepia(${0.25 * valor}) saturate(${1 + 0.2 * valor}) hue-rotate(${140 * valor}deg)`;
  }

  if (filtroAtual === "acromatopsia") {
    imagemExemplo.style.filter = `grayscale(${valor})`;
  }
}

cards.forEach((card) => {
  card.addEventListener("click", (evento) => {
    evento.stopPropagation();
    card.classList.toggle("virado");
  });

  card.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      card.classList.toggle("virado");
    }
  });
});

function mostrarRecurso(card) {
  const dica = dicasRecursos[card.dataset.recurso];

  recursos.forEach((recurso) => recurso.classList.remove("ativo"));
  card.classList.add("ativo");

  tituloRecurso.textContent = dica.titulo;
  textoRecurso.textContent = dica.texto;
  demoRecurso.className = "demonstracao-recurso " + dica.classe;
}

recursos.forEach((card) => {
  card.addEventListener("click", () => {
    mostrarRecurso(card);
  });

  card.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter" || evento.key === " ") {
      evento.preventDefault();
      mostrarRecurso(card);
    }
  });
});

document.addEventListener("click", () => {
  menu.classList.remove("aberto");

  cards.forEach((card) => {
    card.classList.remove("virado");
  });
});
