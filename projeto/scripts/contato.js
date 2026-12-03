const CHAVE_CONTATO = "brechoDaGui_ultimo_contato";

function guardarContato(dados) {
  localStorage.setItem(CHAVE_CONTATO, JSON.stringify(dados));
}

function validarCampos(dados) {
  if (!dados.nome || !dados.email || !dados.assunto || !dados.mensagem) {
    return "Preencha todos os campos obrigatórios.";
  }
  if (!dados.email.includes("@")) {
    return "Informe um endereço de e-mail válido.";
  }
  return "";
}

function iniciarContato() {
  const form = document.querySelector("#form-contato-desapego");
  const feedback = document.querySelector("#mensagem-formulario");
  if (!form || !feedback) {
    return;
  }

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const dados = {
      nome: form.nome.value.trim(),
      email: form.email.value.trim(),
      assunto: form.assunto.value,
      quantidade: Number(form.quantidade.value) || 0,
      mensagem: form.mensagem.value.trim()
    };

    const erro = validarCampos(dados);
    if (erro) {
      feedback.innerHTML = `<p class="erro">${erro}</p>`;
      return;
    }

    guardarContato(dados);
    form.reset();
    feedback.innerHTML = `<p class="sucesso">Obrigado, ${dados.nome}! Sua mensagem sobre "${dados.assunto}" foi registrada com sucesso.</p>`;
  });
}

document.addEventListener("DOMContentLoaded", iniciarContato);