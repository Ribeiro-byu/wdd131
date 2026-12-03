const CHAVE_SACOLA = "brechoDaGui_sacola";

const PECAS_CATALOGO = [
  { id: "p1", nome: "Casaco Trench Coat Bege", categoria: "casacos", tamanho: "M", preco: 129.0, destaque: true, imagem: "imagens/casaco-m.jpg", alt: "Casaco trench coat bege tamanho M" },
  { id: "p2", nome: "Calça Alfaiataria Cintura Alta", categoria: "calcas", tamanho: "M", preco: 89.0, destaque: true, imagem: "imagens/calca-m.jpg", alt: "Calça de alfaiataria cintura alta tamanho M" },
  { id: "p3", nome: "Blusa Tricô Ponto Aberto", categoria: "blusas", tamanho: "P", preco: 64.0, destaque: true, imagem: "imagens/blusa-p.jpg", alt: "Blusa de tricô ponto aberto tamanho P" },
  { id: "p4", nome: "Jaqueta Jeans Vintage", categoria: "casacos", tamanho: "G", preco: 115.0, destaque: false, imagem: "imagens/jaqueta-g.jpg", alt: "Jaqueta jeans vintage tamanho G" },
  { id: "p5", nome: "Calça Mom Jeans Lavagem Clara", categoria: "calcas", tamanho: "M", preco: 78.0, destaque: false, imagem: "imagens/mom-jeans-m.jpg", alt: "Calça mom jeans lavagem clara tamanho M" },
  { id: "p6", nome: "Vestido Midi Floral", categoria: "vestidos", tamanho: "P", preco: 95.0, destaque: false, imagem: "imagens/vestido-p.jpg", alt: "Vestido midi floral tamanho P" }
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

  mostrarCatalogo();
  mostrarSacola();
}

document.addEventListener("DOMContentLoaded", iniciarCatalogo);