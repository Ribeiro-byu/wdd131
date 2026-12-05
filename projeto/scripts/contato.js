function iniciarFormularioContato() {
  const formulario = document.querySelector("#form-contato-desapego");
  const mensagem = document.querySelector("#mensagem-formulario");

  if (!formulario || !mensagem) {
    return;
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.querySelector("#nome-visitante").value.trim();
    const email = document.querySelector("#email-visitante").value.trim();
    const assunto = document.querySelector("#assunto-mensagem").value;
    const descricao = document.querySelector("#descricao-pecas").value.trim();

    if (!nome || !email || !assunto || !descricao) {
      mensagem.textContent = "Preencha todos os campos obrigatórios.";
      return;
    }

    if (!formulario.checkValidity()) {
      formulario.reportValidity();
      mensagem.textContent = "Confira os dados informados e tente novamente.";
      return;
    }

    mensagem.textContent = `Obrigada, ${nome}! Seus dados foram preenchidos corretamente. Esta é uma demonstração: a mensagem não foi enviada para a loja.`;

    formulario.reset();
  });
}

document.addEventListener("DOMContentLoaded", iniciarFormularioContato);