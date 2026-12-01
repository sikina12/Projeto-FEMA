const botaoMenu = document.querySelector(".menu2 .menu-mobile");

if (botaoMenu) {
    const menu = botaoMenu.closest(".menu2");

    botaoMenu.addEventListener("click", () => {
        const aberto = menu.classList.toggle("aberto");
        botaoMenu.setAttribute("aria-expanded", String(aberto));
        botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
}

const busca = document.querySelector("#busca-cursos");

if (busca) {
    const campo = busca.querySelector('input[type="search"]');
    const lista = document.querySelector("#lista-cursos");
    const cursos = lista.querySelectorAll("li");
    const resultado = document.querySelector("#resultado-busca");

    busca.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const termo = campo.value.trim().toLocaleLowerCase("pt-BR");

        if (!termo) {
            lista.hidden = true;
            resultado.textContent = "";
            return;
        }

        let encontrou = false;

        cursos.forEach((curso) => {
            const nome = curso.textContent.toLocaleLowerCase("pt-BR");
            const corresponde = nome.includes(termo);

            curso.hidden = !corresponde;
            encontrou = encontrou || corresponde;
        });

        lista.hidden = !encontrou;
        resultado.textContent = encontrou ? "" : "Nenhum curso encontrado.";
    });
}
//fechar submenu ao clicar fora dele
 document.addEventListener("click", (evento) => {
            const submenuAberto = document.querySelector(
                '.menu2 details[name="menu-principal"][open]'
            );

            if (submenuAberto && !submenuAberto.contains(evento.target)) {
                submenuAberto.open = false;
            }
        });
//solicitar informaçoes
 const formularioInformacoes = document.querySelector("#form-informacoes");

if (formularioInformacoes) {
    const statusInformacoes = document.querySelector("#status-informacoes");

    formularioInformacoes.addEventListener("submit", (evento) => {
        evento.preventDefault();
        statusInformacoes.textContent =
            "Formulário de demonstração. Nenhum dado foi enviado.";
    });
}