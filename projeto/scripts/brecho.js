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
});