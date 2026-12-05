const CHAVE_SACOLA = "brechoDaGui_sacola";

const PECAS_CATALOGO = [
  {
    id: "p1",
    nome: "Calça Jeans M",
    categoria: "calcas",
    tamanho: "M",
    preco: 28.0,
    destaque: true,
    imagem: "imagens/Calça jeans M.jpg",
    alt: "Calça jeans tamanho M"
  },
  {
    id: "p2",
    nome: "Casaco Azul Adulto M",
    categoria: "casacos",
    tamanho: "M",
    preco: 30.0,
    destaque: true,
    imagem: "imagens/casaco azul adulto M.jpg",
    alt: "Casaco azul adulto tamanho M"
  },
  {
    id: "p3",
    nome: "Casaco Verde G",
    categoria: "casacos",
    tamanho: "G",
    preco: 30.0,
    destaque: true,
    imagem: "imagens/Casaco verde G.jpg",
    alt: "Casaco verde tamanho G"
  },
  {
    id: "p4",
    nome: "Casaco Vermelho M",
    categoria: "casacos",
    tamanho: "M",
    preco: 29.0,
    destaque: false,
    imagem: "imagens/Casaco vermelho M.jpg",
    alt: "Casaco vermelho tamanho M"
  },
  {
    id: "p5",
    nome: "Casaco Azul Infantil",
    categoria: "casacos",
    tamanho: "P",
    preco: 25.0,
    destaque: false,
    imagem: "imagens/Casaco azul infantil.jpg",
    alt: "Casaco azul infantil"
  },
  {
    id: "p6",
    nome: "Calça Jeans Frente M",
    categoria: "calcas",
    tamanho: "M",
    preco: 27.0,
    destaque: false,
    imagem: "imagens/Calça jeans frente M.jpg",
    alt: "Calça jeans vista frontal tamanho M"
  },
  {
    id: "p7",
    nome: "Casaco Azul Infantil Fechado",
    categoria: "casacos",
    tamanho: "P",
    preco: 25.0,
    destaque: false,
    imagem: "imagens/Casaco azul infantil fechado.jpg",
    alt: "Casaco azul infantil fechado"
  }
];

const FRETES = {
  retirada: 0,
  centro: 18,
  bairros_proximos: 12,
  outras_regioes: 25
};

let sacola = lerSacola();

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

  return PECAS_CATALOGO.filter((peca) => {
    const okCat = cat === "todas" || peca.categoria === cat;
    const okTam = tam === "todos" || peca.tamanho === tam;
    return okCat && okTam;
  });
}

function mostrarDestaques() {
  const destaquesGrid = document.querySelector("#destaques-grid");
  if (!destaquesGrid) {
    return;
  }

  const destaques = PECAS_CATALOGO.filter((peca) => peca.destaque);
  destaquesGrid.innerHTML = destaques
    .map(
      (peca) => `
      <article class="card">
        <img src="${peca.imagem}" alt="${peca.alt}" width="360" height="260" loading="lazy">
        <h3>${peca.nome}</h3>
        <div class="card-meta">
          <span>Tamanho: ${peca.tamanho}</span>
          <span class="card-preco">${formatarMoeda(peca.preco)}</span>
        </div>
        <a class="btn btn-secondary" href="catalogo.html">Ver no Catálogo</a>
      </article>
    `
    )
    .join("");
}

function mostrarCatalogo() {
  const lista = document.querySelector("#catalogo-lista");
  if (!lista) {
    return;
  }

  const pecas = filtrarPecas();
  if (pecas.length === 0) {
    lista.innerHTML = `<p class="alerta">Nenhuma peça encontrada com esse filtro.</p>`;
    return;
  }

  lista.innerHTML = pecas
    .map(
      (peca) => `
      <article class="card">
        <img src="${peca.imagem}" alt="${peca.alt}" width="360" height="260" loading="lazy">
        <h3>${peca.nome}</h3>
        <div class="card-meta">
          <span>Tamanho: ${peca.tamanho}</span>
          <span class="card-preco">${formatarMoeda(peca.preco)}</span>
        </div>
        <button type="button" class="btn btn-primary btn-add" data-id="${peca.id}">Adicionar à sacola</button>
      </article>
    `
    )
    .join("");
}

function adicionarSacola(id) {
  const peca = PECAS_CATALOGO.find((item) => item.id === id);
  if (!peca) {
    return;
  }

  const itemExistente = sacola.find((item) => item.id === id);
  if (itemExistente) {
    itemExistente.qtd += 1;
  } else {
    sacola.push({ id: peca.id, nome: peca.nome, tamanho: peca.tamanho, preco: peca.preco, qtd: 1 });
  }

  guardarSacola();
  mostrarSacola();
}

function mostrarSacola() {
  const itensEl = document.querySelector("#sacola-itens");
  const resumoEl = document.querySelector("#resumo-pedido");
  if (!itensEl || !resumoEl) {
    return;
  }

  const subtotal = sacola.reduce((soma, item) => soma + item.preco * item.qtd, 0);
  const tipoFrete = document.querySelector("#tipo-frete")?.value || "retirada";
  const valorFrete = sacola.length === 0 ? 0 : (FRETES[tipoFrete] ?? 0);
  const total = subtotal + valorFrete;

  if (sacola.length === 0) {
    itensEl.innerHTML = `<p>A sacola está vazia.</p>`;
  } else {
    itensEl.innerHTML = sacola
      .map(
        (item) => `
        <div class="sacola-linha">
          <span>${item.nome} (${item.tamanho}) × ${item.qtd}</span>
          <strong>${formatarMoeda(item.preco * item.qtd)}</strong>
        </div>
      `
      )
      .join("");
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
  document.querySelector("#tipo-frete")?.addEventListener("change", mostrarSacola);

  document.querySelector("#catalogo-lista")?.addEventListener("click", (evento) => {
    const botao = evento.target.closest(".btn-add");
    if (botao) {
      adicionarSacola(botao.dataset.id);
    }
  });

  document.querySelector("#btn-finalizar-pedido")?.addEventListener("click", () => {
    const msgEl = document.querySelector("#confirmacao-pedido");
    if (!msgEl) {
      return;
    }
    if (sacola.length === 0) {
      msgEl.innerHTML = `<p class="alerta">Adicione pelo menos uma peça antes de finalizar.</p>`;
      return;
    }

    const totalPecas = sacola.reduce((soma, item) => soma + item.qtd, 0);
    sacola = [];
    guardarSacola();
    mostrarSacola();
    msgEl.innerHTML = `<p class="sucesso">Pedido registrado (${totalPecas} peça(s)). Obrigado pela sua compra consciente!</p>`;
  });

  mostrarDestaques();
  mostrarCatalogo();
  mostrarSacola();
}

document.addEventListener("DOMContentLoaded", iniciarCatalogo);