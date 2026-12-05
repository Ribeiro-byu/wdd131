const CHAVE_SACOLA = "brechoDaGui_sacola";

const PECAS_CATALOGO = [
  {
    id: "p1",
    nome: "Calça Jeans M",
    categoria: "calcas",
    publico: "adulto",
    tamanho: "M",
    preco: 28.0,
    destaque: true,
    imagem: "imagens/Calça jeans M.png",
    fotos: [
      "imagens/Calça jeans M.png",
      "imagens/Calça jeans frente M.png"
    ],
    alt: "Calça jeans tamanho M"
  },
  {
    id: "p2",
    nome: "Casaco Azul Adulto M",
    categoria: "casacos",
    publico: "adulto",
    tamanho: "M",
    preco: 30.0,
    destaque: true,
    imagem: "imagens/casaco azul adulto M.png",
    fotos: ["imagens/casaco azul adulto M.png"],
    alt: "Casaco azul adulto tamanho M"
  },
  {
    id: "p3",
    nome: "Casaco Verde G",
    categoria: "casacos",
    publico: "adulto",
    tamanho: "G",
    preco: 30.0,
    destaque: true,
    imagem: "imagens/Casaco verde G.png",
    fotos: ["imagens/Casaco verde G.png"],
    alt: "Casaco verde tamanho G"
  },
  {
    id: "p4",
    nome: "Casaco Vermelho M",
    categoria: "casacos",
    publico: "adulto",
    tamanho: "M",
    preco: 29.0,
    destaque: false,
    imagem: "imagens/Casaco vermelho M.png",
    fotos: ["imagens/Casaco vermelho M.png"],
    alt: "Casaco vermelho tamanho M"
  },
  {
    id: "p5",
    nome: "Casaco Azul Infantil",
    categoria: "casacos",
    publico: "infantil",
    tamanho: "P",
    preco: 25.0,
    destaque: false,
    imagem: "imagens/Casaco azul infantil.png",
    fotos: [
      "imagens/Casaco azul infantil.png",
      "imagens/Casaco azul infantil fechado.png"
    ],
    alt: "Casaco azul infantil tamanho P"
  }
];

const FRETES = {
  retirada: 0,
  centro: 18,
  bairros_proximos: 12,
  outras_regioes: 25
};

let sacola = lerSacola();
let fotosAtuais = [];
let indiceFotoAtual = 0;

function lerSacola() {
  const dados = localStorage.getItem(CHAVE_SACOLA);
  return dados ? JSON.parse(dados) : [];
}

function guardarSacola() {
  localStorage.setItem(CHAVE_SACOLA, JSON.stringify(sacola));
}

function filtrarPecas() {
  const cat = document.querySelector("#filtro-categoria")?.value || "todas";
  const tam = document.querySelector("#filtro-tamanho")?.value || "todos";
  const publico = document.querySelector("#filtro-publico")?.value || "todos";

  return PECAS_CATALOGO.filter((peca) => {
    const okCat = cat === "todas" || peca.categoria === cat;
    const okTam = tam === "todos" || peca.tamanho === tam;
    const okPublico = publico === "todos" || peca.publico === publico;

    return okCat && okTam && okPublico;
  });
}

function mostrarDestaques() {
  const destaquesGrid = document.querySelector("#destaques-grid");

  if (!destaquesGrid) return;

  const destaques = PECAS_CATALOGO.filter((peca) => peca.destaque);

  destaquesGrid.innerHTML = destaques.map((peca) => `
    <article class="card">
      <img
        src="${peca.imagem}"
        alt="${peca.alt}"
        width="360"
        height="260"
        loading="lazy"
      >
      <h3>${peca.nome}</h3>
      <div class="card-meta">
        <span>Tamanho: ${peca.tamanho}</span>
        <span class="card-preco">${formatarMoeda(peca.preco)}</span>
      </div>
      <a class="btn btn-secondary" href="catalogo.html">Ver no Catálogo</a>
    </article>
  `).join("");
}

function mostrarCatalogo() {
  const lista = document.querySelector("#catalogo-lista");

  if (!lista) return;

  const pecas = filtrarPecas();

  if (pecas.length === 0) {
    lista.innerHTML = `<p class="alerta">Nenhuma peça encontrada com esse filtro.</p>`;
    return;
  }

  lista.innerHTML = pecas.map((peca) => `
    <article class="card">
      <button
        type="button"
        class="abrir-galeria"
        data-id="${peca.id}"
        aria-label="Ver fotos de ${peca.nome}"
      >
        <img
          src="${peca.imagem}"
          alt="${peca.alt}"
          width="360"
          height="260"
          loading="lazy"
        >
        <span>Ver fotos</span>
      </button>

      <h3>${peca.nome}</h3>

      <div class="card-meta">
        <span>Tamanho: ${peca.tamanho}</span>
        <span class="card-preco">${formatarMoeda(peca.preco)}</span>
      </div>

      <button type="button" class="btn btn-primary btn-add" data-id="${peca.id}">
        Adicionar à sacola
      </button>
    </article>
  `).join("");
}

function abrirGaleria(id) {
  const peca = PECAS_CATALOGO.find((item) => item.id === id);
  const modal = document.querySelector("#galeria-modal");

  if (!peca || !modal) return;

  fotosAtuais = peca.fotos || [peca.imagem];
  indiceFotoAtual = 0;

  atualizarFotoGaleria();

  modal.hidden = false;
}

function atualizarFotoGaleria() {
  const imagem = document.querySelector("#galeria-imagem");
  const contador = document.querySelector("#galeria-contador");
  const anterior = document.querySelector("#foto-anterior");
  const proxima = document.querySelector("#proxima-foto");

  if (!imagem || fotosAtuais.length === 0) return;

  imagem.src = fotosAtuais[indiceFotoAtual];
  imagem.alt = `Foto ${indiceFotoAtual + 1} da peça no catálogo`;

  if (contador) {
    contador.textContent = `Foto ${indiceFotoAtual + 1} de ${fotosAtuais.length}`;
  }

  if (anterior) anterior.disabled = fotosAtuais.length <= 1;
  if (proxima) proxima.disabled = fotosAtuais.length <= 1;
}

function mudarFoto(direcao) {
  if (fotosAtuais.length <= 1) return;

  indiceFotoAtual =
    (indiceFotoAtual + direcao + fotosAtuais.length) % fotosAtuais.length;

  atualizarFotoGaleria();
}

function fecharGaleria() {
  const modal = document.querySelector("#galeria-modal");

  if (modal) {
    modal.hidden = true;
  }
}

function adicionarSacola(id) {
  const peca = PECAS_CATALOGO.find((item) => item.id === id);

  if (!peca) return;

  const itemExistente = sacola.find((item) => item.id === id);

  if (itemExistente) {
    itemExistente.qtd += 1;
  } else {
    sacola.push({
      id: peca.id,
      nome: peca.nome,
      tamanho: peca.tamanho,
      preco: peca.preco,
      qtd: 1
    });
  }

  guardarSacola();
  mostrarSacola();
}

function mostrarSacola() {
  const itensEl = document.querySelector("#sacola-itens");
  const resumoEl = document.querySelector("#resumo-pedido");

  if (!itensEl || !resumoEl) return;

  const subtotal = sacola.reduce(
    (soma, item) => soma + item.preco * item.qtd,
    0
  );

  const tipoFrete = document.querySelector("#tipo-frete")?.value || "retirada";
  const valorFrete = sacola.length === 0 ? 0 : (FRETES[tipoFrete] ?? 0);
  const total = subtotal + valorFrete;

  if (sacola.length === 0) {
    itensEl.innerHTML = `<p>A sacola está vazia.</p>`;
  } else {
    itensEl.innerHTML = sacola.map((item) => `
      <div class="sacola-linha">
        <span>${item.nome} (${item.tamanho}) × ${item.qtd}</span>
        <strong>${formatarMoeda(item.preco * item.qtd)}</strong>
      </div>
    `).join("");
  }

  resumoEl.innerHTML = `
    <p>Subtotal: <strong>${formatarMoeda(subtotal)}</strong></p>
    <p>Frete: <strong>${formatarMoeda(valorFrete)}</strong></p>
    <p>Total: <strong>${formatarMoeda(total)}</strong></p>
  `;
}

function iniciarCatalogo() {
  document.querySelector("#filtro-categoria")?.addEventListener("change", mostrarCatalogo);
  document.querySelector("#filtro-tamanho")?.addEventListener("change", mostrarCatalogo);
  document.querySelector("#filtro-publico")?.addEventListener("change", mostrarCatalogo);
  document.querySelector("#tipo-frete")?.addEventListener("change", mostrarSacola);

  document.querySelector("#catalogo-lista")?.addEventListener("click", (evento) => {
    const botaoGaleria = evento.target.closest(".abrir-galeria");
    const botaoAdicionar = evento.target.closest(".btn-add");

    if (botaoGaleria) {
      abrirGaleria(botaoGaleria.dataset.id);
    }

    if (botaoAdicionar) {
      adicionarSacola(botaoAdicionar.dataset.id);
    }
  });

  document.querySelector("#fechar-galeria")?.addEventListener("click", fecharGaleria);
  document.querySelector("#foto-anterior")?.addEventListener("click", () => mudarFoto(-1));
  document.querySelector("#proxima-foto")?.addEventListener("click", () => mudarFoto(1));

  document.querySelector("#galeria-modal")?.addEventListener("click", (evento) => {
    if (evento.target.id === "galeria-modal") {
      fecharGaleria();
    }
  });

  document.addEventListener("keydown", (evento) => {
    const modal = document.querySelector("#galeria-modal");

    if (!modal || modal.hidden) return;

    if (evento.key === "Escape") fecharGaleria();
    if (evento.key === "ArrowRight") mudarFoto(1);
    if (evento.key === "ArrowLeft") mudarFoto(-1);
  });

  document.querySelector("#btn-finalizar-pedido")?.addEventListener("click", () => {
    const msgEl = document.querySelector("#confirmacao-pedido");

    if (!msgEl) return;

    if (sacola.length === 0) {
      msgEl.innerHTML = `<p class="alerta">Adicione pelo menos uma peça antes de finalizar.</p>`;
      return;
    }

    const totalPecas = sacola.reduce((soma, item) => soma + item.qtd, 0);

    sacola = [];
    guardarSacola();
    mostrarSacola();

    msgEl.innerHTML = `
      <p class="sucesso">
        Pedido registrado (${totalPecas} peça(s)).
        Obrigado pela sua compra consciente!
      </p>
    `;
  });

  mostrarDestaques();
  mostrarCatalogo();
  mostrarSacola();
}

document.addEventListener("DOMContentLoaded", iniciarCatalogo);