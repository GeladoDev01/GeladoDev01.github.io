
// ==============================
// MENU DE NAVEGAÇÃO
// ==============================

const menu = document.querySelector("#menu");
const links = document.querySelector("#links");

function fecharMenu() {

    links.classList.remove("open");

    menu.setAttribute("aria-expanded", "false");
}

menu.addEventListener("click", () => {

    const aberto = links.classList.toggle("open");

    menu.setAttribute("aria-expanded", String(aberto));
});

// Fecha o menu ao clicar em um link

links.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", fecharMenu);
});

// Fecha o menu ao pressionar ESC

document.addEventListener("keydown", evento => {

    if (evento.key === "Escape") {

        fecharMenu();
    }
});


// ==============================
// IMPRIMIR CURRÍCULO
// ==============================

const botaoImprimir = document.querySelector("#print");

botaoImprimir.addEventListener("click", () => {

    window.print();
});


// ==============================
// API DO GITHUB
// ==============================

async function carregarProjetos() {

    const area = document.querySelector("#repos");

    try {

        // Busca os repositórios do usuário

        const resposta = await fetch(
            "https://api.github.com/users/geladodev1/repos?sort=updated&per_page=30"
        );

        // Verifica se a requisição funcionou

        if (!resposta.ok) {

            throw new Error("GitHub indisponível");
        }

        // Converte os dados para JavaScript

        const dados = await resposta.json();

        // Seleciona até seis projetos próprios

        const projetos = dados
            .filter(repo => !repo.fork)
            .slice(0, 6);

        // Limpa a mensagem de carregamento

        area.replaceChildren();

        // Verifica se existem projetos

        if (projetos.length === 0) {

            area.textContent =
                "Nenhum repositório público próprio encontrado.";

            return;
        }

        // Cria um card para cada projeto

        projetos.forEach(repo => {

            const card = document.createElement("article");

            const titulo = document.createElement("h3");

            titulo.textContent = repo.name;


            const descricao = document.createElement("p");

            descricao.textContent =
                repo.description || "Repositório público.";


            const linguagem = document.createElement("p");

            linguagem.textContent =
                repo.language || "Código-fonte";


            const link = document.createElement("a");

            link.href = repo.html_url;

            link.textContent = "Ver repositório ↗";


            // Adiciona as informações ao card

            card.append(
                titulo,
                descricao,
                linguagem,
                link
            );

            // Adiciona o card ao site

            area.append(card);
        });

    } catch (erro) {

        area.textContent =
            "Não foi possível carregar os projetos agora. " +
            "Acesse os repositórios pelo link abaixo.";

        console.error(erro);
    }
}

// Executa a função ao carregar o site

carregarProjetos();
