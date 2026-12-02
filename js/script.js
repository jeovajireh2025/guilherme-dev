// LISTA DE PROJETOS

const projetos = [
    {
        nome: "Lanhouse Connect",
        categoria: "Desenvolvimento Web",
        icone: "monitor",
        status: "Publicado",
        descricao: "Plataforma web para apresentação dos serviços da lanhouse.",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        link: "https://jeovajireh2025.github.io/lanhouseconnectthee/"
    },
    {
        nome: "Ministério Canaã",
        categoria: "Site Institucional",
        icone: "globe",
        status: "Publicado",
        descricao: "Site institucional desenvolvido para a Congregação Teresina.",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        link: "https://jeovajireh2025.github.io/site-canaa-teresina/"
    },
    {
        nome: "INFOGS PDV",
        categoria: "Sistema de Gestão",
        icone: "chart-no-axes-combined",
        status: "Repositório",
        descricao: "Sistema de ponto de venda para pequenos comércios, com dashboard, gráficos e recibos.",
        tecnologias: ["PDV", "Sistema de Gestão"],
        link: "https://github.com/jeovajireh2025/infogs-pdv"
    },
    {
        nome: "BarberGS",
        categoria: "Sistema Web",
        icone: "scissors",
        status: "Em desenvolvimento",
        descricao: "Sistema de agendamento para barbearias, com gerenciamento de clientes, serviços e horários.",
        tecnologias: ["Python", "FastAPI", "SQLite"],
        link: null
    }
];

// EXIBIR PROJETOS

const container = document.getElementById("lista-projetos");

projetos.forEach(projeto => {

    const card = document.createElement("article");

    card.classList.add("card");

    card.innerHTML = `

        <div class="projeto-icone">
            <i data-lucide="${projeto.icone}"></i>
        </div>

        <span class="projeto-status ${
            projeto.status === "Em desenvolvimento"
                ? "em-desenvolvimento"
                : ""
        }">
            ${projeto.status}
        </span>

        <span class="projeto-categoria">
            ${projeto.categoria}
        </span>

        <h3>${projeto.nome}</h3>

        <p>${projeto.descricao}</p>

        <div class="tecnologias">

            ${projeto.tecnologias.map(tecnologia => `
                <span class="tech-tag">
                    ${tecnologia}
                </span>
            `).join("")}

        </div>

        ${projeto.link ? `

            <a href="${projeto.link}"
               target="_blank"
               rel="noopener noreferrer"
               class="projeto-link">

                ${projeto.status === "Repositório"
                    ? "Ver repositório"
                    : "Acessar projeto"} ↗

            </a>

        ` : `

            <span class="projeto-breve">
                Disponível em breve
            </span>

        `}

    `;

    container.appendChild(card);

});

// CARREGAR ÍCONES

window.addEventListener("load", () => {

    if (window.lucide) {
        window.lucide.createIcons();
    } else {
        console.error("Biblioteca Lucide não carregada.");
    }

});// MENU HAMBÚRGUER

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function atualizarMenu(aberto) {

    navLinks.classList.toggle("ativo", aberto);

    menuToggle.setAttribute("aria-expanded", aberto);

    menuToggle.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );

    menuToggle.innerHTML = aberto
        ? '<i data-lucide="x"></i>'
        : '<i data-lucide="menu"></i>';

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

menuToggle.addEventListener("click", () => {

    const aberto = !navLinks.classList.contains("ativo");

    atualizarMenu(aberto);
});

// FECHAR AO CLICAR EM UM LINK

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
        atualizarMenu(false);
    });

});

// FECHAR AO PRESSIONAR ESC

document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {
        atualizarMenu(false);
    }

});// =========================
// ANIMAÇÃO AO ROLAR A PÁGINA
// =========================

const elementosReveal = document.querySelectorAll(
    ".section-title, .section-description, .card, .skill, .grupo-habilidades h3, .contatos, .curriculo"
);

if ("IntersectionObserver" in window) {

    const observador = new IntersectionObserver(
        (entradas, observer) => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.classList.add("visivel");

                    observer.unobserve(entrada.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    elementosReveal.forEach(elemento => {

        elemento.classList.add("reveal");

        observador.observe(elemento);

    });

}// MENU ATIVO AO ROLAR A PÁGINA

const secoes = document.querySelectorAll("section[id]");
const linksMenu = document.querySelectorAll(".nav-links a");

function destacarMenu() {

    let secaoAtual = "inicio";

    secoes.forEach(secao => {

        const topo = secao.getBoundingClientRect().top;

        if (topo <= 150) {
            secaoAtual = secao.id;
        }

    });

    linksMenu.forEach(link => {

        link.classList.toggle(
            "ativo",
            link.getAttribute("href") === "#" + secaoAtual
        );

    });

}

window.addEventListener("scroll", destacarMenu);

destacarMenu();