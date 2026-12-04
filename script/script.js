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

// carrosel fema
const fotosFema = document.querySelector("#fotos-fema");

if (fotosFema) {
    const area = fotosFema.closest(".carrossel-fema__area");
    const anterior = area.querySelector(".carrossel-fema__seta--anterior");
    const proxima = area.querySelector(".carrossel-fema__seta--proxima");

    function moverFotos(direcao) {
        const inicio = fotosFema.scrollLeft;
        const fim = fotosFema.scrollWidth - fotosFema.clientWidth;
        const [primeira, segunda] = fotosFema.children;
        const passo = segunda.offsetLeft - primeira.offsetLeft;

        if (direcao > 0 && inicio >= fim - 1) {
            fotosFema.scrollTo({ left: 0 });
        } else if (direcao < 0 && inicio <= 1) {
            fotosFema.scrollTo({ left: fim });
        } else {
            fotosFema.scrollBy({ left: passo * direcao });
        }
    }

    anterior.hidden = false;
    proxima.hidden = false;

    anterior.addEventListener("click", () => moverFotos(-1));
    proxima.addEventListener("click", () => moverFotos(1));
}