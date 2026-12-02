
/* ==========================================
   JOÃO VITOR - PORTFÓLIO
   JAVASCRIPT
   ========================================== */


/* ==========================================
   MENU DE NAVEGAÇÃO
   ========================================== */

const menuButton = document.querySelector(".menu-toggle");

const navLinks = document.querySelector(".nav-links");


menuButton.addEventListener("click", () => {

    const menuAberto = navLinks.classList.toggle("active");

    menuButton.setAttribute(
        "aria-expanded",
        String(menuAberto)
    );

    menuButton.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );

});


/* FECHAR MENU AO CLICAR EM UM LINK */

navLinks.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

        menuButton.setAttribute(
            "aria-label",
            "Abrir menu"
        );

    });

});


/* ==========================================
   CONFIGURAÇÕES DO GITHUB
   ========================================== */

const username = "joaoarujo";

const projectsGrid = document.getElementById("projects-grid");


/* ==========================================
   CRIAR CARTÃO DE PROJETO
   ========================================== */

function criarProjeto(repository) {

    const card = document.createElement("a");

    card.className = "project-card";

    card.href = repository.html_url;

    card.target = "_blank";

    card.rel = "noopener noreferrer";


    // Identificação

    const label = document.createElement("span");

    label.className = "project-label";

    label.textContent = "GITHUB REPOSITORY";


    // Nome do repositório

    const title = document.createElement("h3");

    title.textContent = repository.name;


    // Descrição

    const description = document.createElement("p");

    description.textContent =
        repository.description ||
        "Repositório público no GitHub.";


    // Informações

    const meta = document.createElement("div");

    meta.className = "project-meta";


    const language = document.createElement("span");

    language.textContent =
        repository.language || "Não informado";


    const stars = document.createElement("span");

    stars.textContent =
        repository.stargazers_count + " estrelas";


    meta.append(language, stars);


    // Montar cartão

    card.append(
        label,
        title,
        description,
        meta
    );

    return card;

}


/* ==========================================
   CARREGAR PROJETOS DO GITHUB
   ========================================== */

async function carregarProjetos() {

    try {

        const resposta = await fetch(

            `https://api.github.com/users/${username}/repos?sort=updated&per_page=100&type=owner`

        );


        if (!resposta.ok) {

            throw new Error(
                "Não foi possível acessar os repositórios."
            );

        }


        const repositorios = await resposta.json();


        // Não exibir forks de outros repositórios

        const projetos = repositorios

            .filter((repo) => !repo.fork)

            .sort((a, b) => {

                return new Date(b.updated_at) -
                       new Date(a.updated_at);

            })

            .slice(0, 6);


        projectsGrid.replaceChildren();


        // Verificar se existem projetos

        if (projetos.length === 0) {

            const mensagem = document.createElement("div");

            mensagem.className = "projects-message";

            mensagem.textContent =
                "Nenhum repositório próprio público encontrado.";

            projectsGrid.appendChild(mensagem);

            return;

        }


        // Adicionar projetos na página

        projetos.forEach((repo) => {

            const projeto = criarProjeto(repo);

            projectsGrid.appendChild(projeto);

        });


    } catch (erro) {

        console.error(
            "Erro ao carregar projetos:",
            erro
        );


        const mensagem = document.createElement("div");

        mensagem.className = "projects-message";

        mensagem.textContent =
            "Não foi possível carregar os projetos agora. Acesse meu GitHub para visualizar os repositórios.";


        projectsGrid.replaceChildren(mensagem);

    }

}


/* ==========================================
   INICIALIZAÇÃO
   ========================================== */

carregarProjetos();
