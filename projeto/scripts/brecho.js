function formatarMoeda(valor) {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

function configurarMenu() {
  const botao = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#menu-principal");
  if (!botao || !nav) {
    return;
  }

  botao.addEventListener("click", () => {
    const aberto = nav.classList.toggle("is-open");
    botao.setAttribute("aria-expanded", String(aberto));
  });
}

function atualizarAno() {
  const spanAno = document.querySelector("#ano-atual");
  if (spanAno) {
    spanAno.textContent = `${new Date().getFullYear()}`;
  }
}

function renderizarDestaques() {
  const grid = document.querySelector("#destaques-grid");
  if (!grid || typeof PECAS_CATALOGO === "undefined") {
    return;
  }

  const destaques = PECAS_CATALOGO.filter((peca) => peca.destaque).slice(0, 3);

  grid.innerHTML = destaques
    .map(
      (peca) => `
      <article class="card">
        <img src="${peca.imagem}" alt="${peca.alt}" width="360" height="260" loading="lazy">
        <h3>${peca.nome}</h3>
        <div class="card-meta">
          <span>Tamanho: ${peca.tamanho}</span>
          <span class="card-preco">${formatarMoeda(peca.preco)}</span>
        </div>
      </article>
    `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  configurarMenu();
  atualizarAno();
  renderizarDestaques();
});