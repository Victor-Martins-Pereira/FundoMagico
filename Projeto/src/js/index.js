document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".form-group");
  const descricaoInput = document.getElementById("description");
  const codeHtml = document.getElementById("html-code");
  const codeCss = document.getElementById("css-code");
  const preview = document.getElementById("preview-section");

  form.addEventListener("submit", async function (evento) {
    evento.preventDefault();
    const descricao = descricaoInput.value.trim();

    if (!descricao) {
      return;
    }

    mostraCarregamento(true);

    try {
      const resp = await fetch(
        "https://victor8n.app.n8n.cloud/webhook/FundoMagico",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ descricao }),
        },
      );

      const dados = await resp.json();

      codeHtml.textContent = dados.html || "";
      codeCss.textContent = dados.css || "";
      preview.style.display = "block";
      preview.innerHTML = dados.html || "";

      let tagEstilo = document.getElementById("estilo-dinamico");
      if (tagEstilo) {
        tagEstilo.remove();
      }

      if (dados.css) {
        tagEstilo = document.createElement("style");
        tagEstilo.id = "estilo-dinamico";
        tagEstilo.textContent = dados.css;
        document.head.appendChild(tagEstilo);
      }
    } catch (error) {
      console.log("Erro ao enviar a requisição");
      codeHtml.textContent =
        "Erro ao gerar HTMLdo Fundo mágico, tente novamente";
      codeCss.textContent =
        "Erro ao gerar CSS do Fundo mágico, tente novamente";
      preview.innerHTML = "";
    } finally {
      mostraCarregamento(false);
    }
  });

  function mostraCarregamento(estaCarregando) {
    const botaoEnviar = document.getElementById("generate-btn");
    if (estaCarregando) {
      botaoEnviar.textContent = "Carregando Fundo ...";
    } else {
      botaoEnviar.textContent = "Gerar Fundo Mágico";
    }
  }
});
