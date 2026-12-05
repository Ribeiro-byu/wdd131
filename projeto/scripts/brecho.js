// Formata os valores em reais
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Atualiza o ano do rodapé
document.addEventListener("DOMContentLoaded", () => {
  const anoAtual = document.querySelector("#ano-atual");

  if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
  }

  // Menu de navegação para telas pequenas
  const botaoMenu = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu-principal");

  if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", () => {
      const menuAberto = botaoMenu.getAttribute("aria-expanded") === "true";

      botaoMenu.setAttribute("aria-expanded", String(!menuAberto));
      menu.classList.toggle("menu-aberto", !menuAberto);
    });

    // Fecha o menu depois que a pessoa escolhe uma página
    const linksMenu = menu.querySelectorAll("a");

    linksMenu.forEach((link) => {
      link.addEventListener("click", () => {
        botaoMenu.setAttribute("aria-expanded", "false");
        menu.classList.remove("menu-aberto");
      });
    });
  }
});