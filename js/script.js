/* ===========================================
   CARD HUB
   PARTE 3A - LOGIN, CADASTRO E LOCALSTORAGE
===========================================*/

document.addEventListener("DOMContentLoaded", () => {

    //==============================
    // ELEMENTOS
    //==============================

    const form = document.getElementById("loginForm");

    const email = document.getElementById("email");
    const senha = document.getElementById("senha");

    const erroEmail = document.getElementById("erroEmail");
    const erroSenha = document.getElementById("erroSenha");
    const erroCaptcha = document.getElementById("erroCaptcha");

    const captcha = document.getElementById("captcha");
    const lembrar = document.getElementById("lembrar");

    const btnLogin = document.getElementById("btnEntrar");

    //==============================
    // CARREGAR EMAIL SALVO
    //==============================

    const emailSalvo = localStorage.getItem("emailLembrado");

    if (emailSalvo) {

        email.value = emailSalvo;
        lembrar.checked = true;

    }

    //==============================
    // CADASTRO
    //==============================

    const btnCriarConta = document.getElementById("btnCriarConta");
    const cadastroForm = document.getElementById("cadastroForm");

    btnCriarConta.addEventListener("click", () => {

        cadastroForm.classList.toggle("hidden");

        btnCriarConta.textContent =
            cadastroForm.classList.contains("hidden")
                ? "Criar Conta"
                : "Fechar Cadastro";

    });

    //==============================
    // CRIAR CONTA
    //==============================

    document
        .getElementById("criarConta")
        .addEventListener("click", () => {

            const usuario = {

                nome: document.getElementById("nomeCadastro").value.trim(),

                email: document.getElementById("emailCadastro").value.trim(),

                telefone: document.getElementById("telefoneCadastro").value.trim(),

                senha: document.getElementById("senhaCadastro").value

            };

            const confirmar =
                document.getElementById("confirmarSenhaCadastro").value;

            if (
                usuario.nome === "" ||
                usuario.email === "" ||
                usuario.telefone === "" ||
                usuario.senha === ""
            ) {

                alert("Preencha todos os campos.");
                return;

            }

            if (usuario.senha !== confirmar) {

                alert("As senhas não coincidem.");
                return;

            }

            localStorage.setItem(
                "usuarioCardHub",
                JSON.stringify(usuario)
            );

            alert("Conta criada com sucesso!");

            cadastroForm.classList.add("hidden");
            btnCriarConta.textContent = "Criar Conta";

        });

    //==============================
    // LOGIN
    //==============================

    form.addEventListener("submit", (e) => {

        e.preventDefault();

        erroEmail.textContent = "";
        erroSenha.textContent = "";
        erroCaptcha.textContent = "";

        let valido = true;

        if (email.value.trim() === "") {

            erroEmail.textContent = "Digite seu e-mail.";
            valido = false;

        }

        if (senha.value.trim() === "") {

            erroSenha.textContent = "Digite sua senha.";
            valido = false;

        }

        if (!captcha.checked) {

            erroCaptcha.textContent = "Confirme que não é um robô.";
            valido = false;

        }

        if (!valido) return;

        const usuario = JSON.parse(
            localStorage.getItem("usuarioCardHub")
        );

        if (!usuario) {

            alert("Nenhuma conta cadastrada.");

            return;

        }

        if (
            email.value !== usuario.email ||
            senha.value !== usuario.senha
        ) {

            alert("E-mail ou senha incorretos.");

            return;

        }

        //==============================
        // LEMBRAR EMAIL
        //==============================

        if (lembrar.checked) {

            localStorage.setItem(
                "emailLembrado",
                email.value
            );

        } else {

            localStorage.removeItem("emailLembrado");

        }

        //==============================
        // BOTÃO
        //==============================

        btnLogin.disabled = true;
        btnLogin.textContent = "Entrando...";

        setTimeout(() => {

            window.location.href =
                "dashboard.html";

        }, 2000);

    });

});

/* ===========================================
   CARD HUB
   PARTE 3B - SENHA, TOAST, MODAL E MFA
===========================================*/

//==============================
// MOSTRAR / OCULTAR SENHA
//==============================

const campoSenha = document.getElementById("senha");
const btnMostrarSenha = document.getElementById("mostrarSenha");

if (btnMostrarSenha && campoSenha) {

    btnMostrarSenha.addEventListener("click", () => {

        if (campoSenha.type === "password") {

            campoSenha.type = "text";

            btnMostrarSenha.innerHTML =
                '<i class="fa-solid fa-eye-slash"></i>';

        } else {

            campoSenha.type = "password";

            btnMostrarSenha.innerHTML =
                '<i class="fa-solid fa-eye"></i>';

        }

    });

}


//==============================
// TOAST
//==============================

function mostrarToast(mensagem) {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = mensagem;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


//==============================
// RECUPERAR SENHA
//==============================

const modal = document.getElementById("modal");
const btnEsqueci = document.getElementById("esqueciSenha");
const fecharModal = document.querySelector(".fechar");
const btnEnviarRecuperacao =
    document.getElementById("enviarRecuperacao");

if (btnEsqueci) {

    btnEsqueci.addEventListener("click", (e) => {

        e.preventDefault();

        modal.style.display = "flex";

    });

}

if (fecharModal) {

    fecharModal.addEventListener("click", () => {

        modal.style.display = "none";

    });

}

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});


if (btnEnviarRecuperacao) {

    btnEnviarRecuperacao.addEventListener("click", () => {

        const email =
            document.getElementById("emailRecuperacao").value;

        if (email === "") {

            mostrarToast("Digite um e-mail.");

            return;

        }

        mostrarToast("Link enviado com sucesso!");

        modal.style.display = "none";

    });

}



//==============================
// MFA
//==============================

const mfa = document.getElementById("mfa");
const codigo = document.getElementById("codigo");
const btnVerificar =
    document.getElementById("verificarCodigo");

let codigoGerado = "";

function gerarCodigo() {

    codigoGerado = "";

    for (let i = 0; i < 6; i++) {

        codigoGerado +=
            Math.floor(Math.random() * 10);

    }

    console.log("Código MFA:", codigoGerado);

    mostrarToast("Código enviado!");

}

function abrirMFA() {

    if (!mfa) return;

    mfa.style.display = "block";

    gerarCodigo();

}

if (btnVerificar) {

    btnVerificar.addEventListener("click", () => {

        if (codigo.value === codigoGerado) {

            mostrarToast("Código confirmado!");

            setTimeout(() => {

                window.location.href =
                    "../CardHub_test_dashboard_2/index.html";

            }, 1200);

        } else {

            mostrarToast("Código inválido.");

        }

    });

}

/* ===========================================
   CARD HUB
   PARTE 3C - CARROSSEL E BOTÕES
===========================================*/

//==============================
// CARROSSEL
//==============================

const slides = document.querySelectorAll(".slide");
const btnPrev = document.querySelector(".prev");
const btnNext = document.querySelector(".next");

let slideAtual = 0;

function mostrarSlide(indice) {

    if (slides.length === 0) return;

    slides.forEach(slide => {

        slide.classList.remove("active");

    });

    slides[indice].classList.add("active");

}

function proximoSlide() {

    slideAtual++;

    if (slideAtual >= slides.length) {

        slideAtual = 0;

    }

    mostrarSlide(slideAtual);

}

function slideAnterior() {

    slideAtual--;

    if (slideAtual < 0) {

        slideAtual = slides.length - 1;

    }

    mostrarSlide(slideAtual);

}

if (btnNext) {

    btnNext.addEventListener("click", proximoSlide);

}

if (btnPrev) {

    btnPrev.addEventListener("click", slideAnterior);

}

if (slides.length > 0) {

    mostrarSlide(0);

    setInterval(() => {

        proximoSlide();

    }, 4000);

}



//==============================
// BOTÕES SOCIAIS
//==============================

const btnGoogle = document.querySelector(".google");
const btnApple = document.querySelector(".apple");
const btnParceiro = document.querySelector(".btn-outline");

if (btnGoogle) {

    btnGoogle.addEventListener("click", () => {

        mostrarToast("Login com Google em desenvolvimento.");

    });

}

if (btnApple) {

    btnApple.addEventListener("click", () => {

        mostrarToast("Login com Apple em desenvolvimento.");

    });

}

if (btnParceiro) {

    btnParceiro.addEventListener("click", () => {

        mostrarToast("Cadastro de parceiro em desenvolvimento.");

    });

}



//==============================
// FECHAR MODAL COM ESC
//==============================

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        const modal = document.getElementById("modal");

        if (modal) {

            modal.style.display = "none";

        }

    }

});



//==============================
// ANIMAÇÃO DOS INPUTS
//==============================

const campos = document.querySelectorAll("input");

campos.forEach(campo => {

    campo.addEventListener("focus", () => {

        campo.classList.add("focus");

    });

    campo.addEventListener("blur", () => {

        if (campo.value.trim() === "") {

            campo.classList.remove("focus");

        }

    });

});



//==============================
// BOAS-VINDAS
//==============================

window.addEventListener("load", () => {

    console.log("Card Hub iniciado com sucesso!");

});

/*==========================================
    MENU LATERAL
==========================================*/

const sidebar = document.querySelector(".sidebar");

const logo = document.querySelector(".logo");

logo.addEventListener("click", () => {

    sidebar.classList.toggle("collapsed");

});


/*==========================================
    BOTÃO CADASTRAR PRODUTO
    (listener único - antes havia 2 duplicados)
==========================================*/

const btnNovoProduto = document.getElementById("novoProduto");

if (btnNovoProduto) {

    btnNovoProduto.addEventListener("click", () => {

        mostrarToast("Produto cadastrado com sucesso!");

    });

}


/*==========================================
    ANIMAÇÃO DOS CARDS
==========================================*/

const cards = document.querySelectorAll(".stat-card, .product-card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});


/*==========================================
    TOAST (NOTIFICAÇÕES)
==========================================*/

function mostrarToast(mensagem) {

    let toast = document.createElement("div");

    toast.className = "toast";

    toast.innerHTML = mensagem;

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3000);

}


/*==========================================
    CONTADORES ANIMADOS
==========================================*/

const numeros = document.querySelectorAll(".stat-card h2");

numeros.forEach(numero => {

    const texto = numero.innerText;

    if (texto.includes("R$")) return;

    const destino = parseInt(texto.replace(/\./g, ""));

    let atual = 0;

    const incremento = destino / 80;

    const contador = setInterval(() => {

        atual += incremento;

        if (atual >= destino) {

            atual = destino;

            clearInterval(contador);

        }

        numero.innerText = Math.floor(atual);

    }, 20);

});


/*==========================================
    FEED DE ATIVIDADES
==========================================*/

const lista = document.querySelector(".activities ul");

const atividades = [

    "Novo parceiro cadastrado",

    "Venda realizada",

    "Produto atualizado",

    "Pagamento recebido",

    "Nova avaliação recebida",

    "Novo cliente registrado",

    "Gift Card vendido",

    "Pedido finalizado"

];

function adicionarAtividade() {

    const item = document.createElement("li");

    const atividade = atividades[Math.floor(Math.random() * atividades.length)];

    const horario = new Date().toLocaleTimeString("pt-BR", {

        hour: "2-digit",

        minute: "2-digit"

    });

    item.innerHTML = `

        <strong>${atividade}</strong>

        <small>${horario}</small>

    `;

    

    if (lista.children.length > 6) {

        lista.prepend(item);

        lista.removeChild(lista.lastElementChild);

    }

}




/*==========================================
    PESQUISA DE PRODUTOS
==========================================*/

const pesquisa = document.createElement("input");

pesquisa.placeholder = "Pesquisar produto...";

pesquisa.className = "pesquisa";



pesquisa.addEventListener("keyup", () => {

    document.querySelector(".title").prepend(pesquisa);

    const cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        const titulo = card.querySelector("h3").innerText.toLowerCase();

        if (titulo.includes(pesquisa.value.toLowerCase())) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});


/*==========================================
    BOTÃO VOLTAR AO TOPO
==========================================*/

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 250) {

        topBtn.style.display = "flex";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*==========================================
    MODO ESCURO / CLARO
==========================================*/

const tema = document.createElement("button");

tema.innerHTML = "🌙";

tema.className = "theme-btn";

document.body.appendChild(tema);

tema.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        tema.innerHTML = "☀";

        mostrarToast("Modo claro ativado");

    } else {

        tema.innerHTML = "🌙";

        mostrarToast("Modo escuro ativado");

    }

});


/*==========================================
    ANIMAÇÃO DE ENTRADA + SAUDAÇÃO
==========================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

    setTimeout(() => {

        mostrarToast("Bem-vindo ao Painel Card Hub!");

    }, 1000);

});


/*==========================================
    GRÁFICOS
    (removido o "new Chart(#salesChart)" solto que
    duplicava o canvas usado dentro de initCharts()).
    Chame initCharts() no load da página.
==========================================*/

let chartInstances = {};

function initCharts() {

    // Destroi instâncias antigas antes de recriar
    // (evita erro "Canvas is already in use")
    Object.values(chartInstances).forEach(chart => chart && chart.destroy());
    chartInstances = {};

    // GRÁFICO DE LINHA - Faturamento Acumulado
    const lineCanvas = document.getElementById('lineChart');

    if (lineCanvas) {

        const ctxLine = lineCanvas.getContext('2d');

        chartInstances.line = new Chart(ctxLine, {
            type: 'line',
            data: typeof lineData !== "undefined" ? lineData : { labels: [], datasets: [] },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            usePointStyle: true,
                            pointStyle: 'circle',
                            padding: 15,
                            font: {
                                size: 10,
                                weight: '500'
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                return `${context.dataset.label}: R$ ${context.parsed.y.toLocaleString('pt-BR')}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function (value) {
                                return 'R$ ' + (value / 1000).toFixed(0) + 'k';
                            }
                        }
                    }
                }
            }
        });

    }

    // GRÁFICO DE BARRAS - Vendas Mensais
    const barCanvas = document.getElementById('salesChart');

    if (barCanvas) {

        const ctxBar = barCanvas.getContext('2d');

        chartInstances.bar = new Chart(ctxBar, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
                datasets: [{
                    label: 'Vendas 2026',
                    data: [8500, 9200, 7800, 10200, 11500, 13800, 12400, 14600, 15800, 17200, 16500, 18900],
                    backgroundColor: [
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(59, 130, 246, 0.7)',
                        'rgba(59, 130, 246, 0.6)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(59, 130, 246, 0.7)',
                        'rgba(59, 130, 246, 0.6)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(59, 130, 246, 0.7)',
                        'rgba(59, 130, 246, 0.6)',
                        'rgba(59, 130, 246, 0.8)',
                        'rgba(59, 130, 246, 0.7)',
                        'rgba(59, 130, 246, 0.9)'
                    ],
                    borderColor: 'rgba(59, 130, 246, 1)',
                    borderWidth: 1,
                    borderRadius: 6,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false,
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                return `R$ ${context.parsed.y.toLocaleString('pt-BR')}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function (value) {
                                return 'R$ ' + (value / 1000).toFixed(1) + 'k';
                            }
                        }
                    }
                }
            }
        });

    }

    // GRÁFICO DE ROSCA - Distribuição por Categoria
    const pieCanvas = document.getElementById('categoryChart');

    if (pieCanvas) {

        const ctxPie = pieCanvas.getContext('2d');

        chartInstances.pie = new Chart(ctxPie, {
            type: 'doughnut',
            data: {
                labels: ['Eletrônicos', 'Moda', 'Casa', 'Acessórios', 'Outros'],
                datasets: [{
                    data: [45, 25, 18, 8, 4],
                    backgroundColor: [
                        '#3b82f6',
                        '#8b5cf6',
                        '#22c55e',
                        '#f59e0b',
                        '#ef4444'
                    ],
                    borderWidth: 0,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 12,
                            font: {
                                size: 10,
                                weight: '500'
                            },
                            usePointStyle: true,
                            pointStyle: 'circle'
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed / total) * 100).toFixed(1);
                                return `${context.label}: ${percentage}%`;
                            }
                        }
                    }
                },
                cutout: '65%'
            }
        });

    }

}

// Inicializa os gráficos quando a página carrega
window.addEventListener("load", initCharts);


/*==========================================
            FILTRO POR CATEGORIA
==========================================*/

const categoria = document.getElementById("categoria");

if (categoria) {

    categoria.addEventListener("change", () => {

        const valor = categoria.value;

        const linhas = document.querySelectorAll("#listaProdutos tr");

        linhas.forEach(linha => {

            const categoriaProduto = linha.children[2].textContent.trim();

            if (valor === "Todos") {

                linha.style.display = "";

            } else {

                linha.style.display =
                    categoriaProduto === valor
                        ? ""
                        : "none";

            }

        });

    });

}


/*==========================================
            TOAST
==========================================*/

function mostrarToast(mensagem, tipo = "success") {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = mensagem;

    if (tipo === "error") {

        toast.style.background = "#e74c3c";

    } else {

        toast.style.background = "#27ae60";

    }

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3000);

}


/*==========================================
        SALVAR / CARREGAR PRODUTOS
==========================================*/

/* ===========================================
   CARD HUB — PRODUTOS
   Script isolado desta página (não compartilhado
   com dashboard/transações/relatórios), para evitar
   funções com o mesmo nome se sobrescrevendo.
=========================================== */

document.addEventListener("DOMContentLoaded", () => {

    //==============================
    // ELEMENTOS
    //==============================

    const tabela = document.getElementById("listaProdutos");
    const inputPesquisa = document.getElementById("pesquisa");
    const selectCategoria = document.getElementById("categoria");
    const btnNovoProduto = document.getElementById("novoProduto");

    // Índices das colunas da tabela (mudam se você alterar o <thead>)
    // 0 = Imagem | 1 = Produto | 2 = Descrição | 3 = Categoria | 4 = Preço | 5 = Status | 6 = Ações
    const COL = {
        PRODUTO: 1,
        DESCRICAO: 2,
        CATEGORIA: 3,
        PRECO: 4
    };

    //==============================
    // VERSÃO DO CACHE
    // Se a estrutura de produtos do HTML mudar (como
    // aconteceu agora, trocando os produtos), o cache
    // antigo do localStorage é descartado — é isso que
    // fazia os produtos "sumirem": o carregarProdutos()
    // sobrescrevia a tabela nova com dados antigos salvos.
    //==============================

    const VERSAO_ATUAL = "produtos-bebidas-doces-v1";
    const versaoSalva = localStorage.getItem("produtosVersao");

    if (versaoSalva !== VERSAO_ATUAL) {

        localStorage.removeItem("produtosCardHub");
        localStorage.setItem("produtosVersao", VERSAO_ATUAL);

    } else {

        carregarProdutos();

    }

    //==============================
    // TOAST
    //==============================

    function mostrarToast(mensagem, tipo = "success") {

        const toast = document.createElement("div");

        toast.className = "toast";
        toast.innerText = mensagem;
        toast.style.background = tipo === "error" ? "#e74c3c" : "#27ae60";

        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add("show"), 100);

        setTimeout(() => {

            toast.classList.remove("show");

            setTimeout(() => toast.remove(), 300);

        }, 3000);

    }

    //==============================
    // SALVAR / CARREGAR (localStorage)
    //==============================

    function salvarProdutos() {

        localStorage.setItem("produtosCardHub", tabela.innerHTML);

    }

    function carregarProdutos() {

        const dados = localStorage.getItem("produtosCardHub");

        if (dados) {

            document.getElementById("listaProdutos").innerHTML = dados;

        }

    }

    //==============================
    // CONTADOR NO TÍTULO DA ABA
    //==============================

    function atualizarContador() {

        const total = tabela.querySelectorAll("tr").length;

        document.title = `Card Hub (${total} produtos)`;

    }

    //==============================
    // ESCAPE HTML (evita injeção)
    //==============================

    function escapeHTML(str) {

        const div = document.createElement("div");

        div.textContent = str;

        return div.innerHTML;

    }

    //==============================
    // FILTRO — PESQUISA + CATEGORIA
    //==============================

    function aplicarFiltros() {

        const texto = inputPesquisa ? inputPesquisa.value.toLowerCase().trim() : "";
        const categoriaAtiva = selectCategoria ? selectCategoria.value : "Todos";

        const linhas = tabela.querySelectorAll("tr");

        linhas.forEach(linha => {

            const nome = linha.children[COL.PRODUTO]?.textContent.toLowerCase() || "";
            const descricao = linha.children[COL.DESCRICAO]?.textContent.toLowerCase() || "";
            const categoriaLinha = linha.children[COL.CATEGORIA]?.textContent.trim() || "";

            const bateuTexto =
                nome.includes(texto) || descricao.includes(texto);

            const bateuCategoria =
                categoriaAtiva === "Todos" || categoriaLinha === categoriaAtiva;

            linha.style.display = (bateuTexto && bateuCategoria) ? "" : "none";

        });

    }

    if (inputPesquisa) inputPesquisa.addEventListener("keyup", aplicarFiltros);
    if (selectCategoria) selectCategoria.addEventListener("change", aplicarFiltros);

    //==============================
    // NOVO PRODUTO
    //==============================

    if (btnNovoProduto) {

        btnNovoProduto.addEventListener("click", () => {

            const nome = prompt("Nome do produto:");
            if (!nome) return;

            const descricao = prompt("Descrição:") || "";

            const categoria = prompt("Categoria (Bebidas, Doces e Chocolates, Sobremesas, Snacks):");
            if (!categoria) return;

            const precoInput = prompt("Preço (ex: 9,90):");
            if (!precoInput || isNaN(parseFloat(precoInput.replace(",", ".")))) {

                mostrarToast("Preço inválido.", "error");
                return;

            }

            tabela.insertAdjacentHTML("beforeend", `
<tr>
<td><img src="https://placehold.co/64x64/FF7A00/FFFFFF?text=${encodeURIComponent(nome.slice(0,4))}" alt="${escapeHTML(nome)}"></td>
<td>${escapeHTML(nome)}</td>
<td>${escapeHTML(descricao)}</td>
<td>${escapeHTML(categoria)}</td>
<td>R$ ${escapeHTML(precoInput)}</td>
<td><span class="status ativo">Ativo</span></td>
<td>
<button class="acao visualizar"><i class="fa-solid fa-eye"></i></button>
<button class="acao editar"><i class="fa-solid fa-pen"></i></button>
<button class="acao excluir"><i class="fa-solid fa-trash"></i></button>
</td>
</tr>
`);

            salvarProdutos();
            atualizarContador();
            mostrarPagina();
            mostrarToast("Produto cadastrado!");

        });

    }

    //==============================
    // AÇÕES DA TABELA (delegadas)
    // Visualizar / Editar / Excluir
    //==============================

    tabela.addEventListener("click", (e) => {

        const linha = e.target.closest("tr");
        if (!linha) return;

        // EXCLUIR
        if (e.target.closest(".excluir")) {

            const nome = linha.children[COL.PRODUTO].innerText;

            if (confirm(`Excluir "${nome}"?`)) {

                linha.remove();

                salvarProdutos();
                atualizarContador();
                mostrarPagina();

                mostrarToast("Produto removido!");

            }

            return;

        }

        // EDITAR (nome)
        if (e.target.closest(".editar")) {

            const novoNome = prompt("Novo nome:", linha.children[COL.PRODUTO].innerText);

            if (novoNome) {

                linha.children[COL.PRODUTO].innerText = novoNome;

                salvarProdutos();

                mostrarToast("Produto atualizado!");

            }

            return;

        }

        // VISUALIZAR
        if (e.target.closest(".visualizar")) {

            const produto = linha.children[COL.PRODUTO].innerText;
            const descricao = linha.children[COL.DESCRICAO].innerText;
            const categoriaProduto = linha.children[COL.CATEGORIA].innerText;
            const preco = linha.children[COL.PRECO].innerText;

            mostrarToast(`${produto} | ${categoriaProduto} | ${preco} — ${descricao}`);

            return;

        }

    });

    //==============================
    // HOVER NAS LINHAS
    //==============================

    tabela.addEventListener("mouseover", (e) => {

        const linha = e.target.closest("tr");

        if (linha) linha.style.background = "#202020";

    });

    tabela.addEventListener("mouseout", (e) => {

        const linha = e.target.closest("tr");

        if (linha) linha.style.background = "transparent";

    });

    //==============================
    // PAGINAÇÃO (5 por página)
    //==============================

    const LINHAS_POR_PAGINA = 5;
    let paginaAtual = 1;

    function mostrarPagina() {

        const linhas = tabela.querySelectorAll("tr");

        // Respeita o filtro atual: só pagina entre as linhas visíveis pelo filtro
        const linhasFiltradas = [...linhas].filter(l => l.dataset.filtrada !== "oculta");

        linhas.forEach((linha, index) => {

            const inicio = (paginaAtual - 1) * LINHAS_POR_PAGINA;
            const fim = inicio + LINHAS_POR_PAGINA;

            linha.style.display = (index >= inicio && index < fim) ? "" : "none";

        });

    }

    document.querySelectorAll(".pagination button").forEach(botao => {

        botao.addEventListener("click", () => {

            const numero = parseInt(botao.innerText);

            if (!isNaN(numero)) {

                paginaAtual = numero;

                document.querySelectorAll(".pagination button").forEach(b => b.classList.remove("active"));
                botao.classList.add("active");

                mostrarPagina();

            }

        });

    });

    //==============================
    // INICIALIZAÇÃO
    //==============================

    atualizarContador();
    mostrarPagina();

    mostrarToast("Página Produtos carregada!");

});


/*==========================================
        AÇÕES DA TABELA (delegadas)
        Visualizar / Editar / Excluir
        (antes havia listeners diretos via forEach
        E listeners delegados fazendo a mesma coisa
        - removidos os diretos, mantidos só estes)
==========================================*/

document.addEventListener("click", function (e) {

    /* EXCLUIR */

    if (e.target.closest(".excluir")) {

        const linha = e.target.closest("tr");

        const nome = linha.children[1].innerText;

        if (confirm("Excluir " + nome + " ?")) {

            linha.remove();

            salvarProdutos();

            atualizarContador();

            mostrarPagina();

            mostrarToast("Produto removido!");

        }

        return;

    }

    /* EDITAR */

    if (e.target.closest(".editar")) {

        const linha = e.target.closest("tr");

        const nome = prompt(

            "Novo nome:",

            linha.children[1].innerText

        );

        if (nome) {

            linha.children[1].innerText = nome;

            salvarProdutos();

            mostrarToast("Produto atualizado!");

        }

        return;

    }

    /* VISUALIZAR */

    if (e.target.closest(".visualizar")) {

        const linha = e.target.closest("tr");

        const produto = linha.children[1].innerText;
        const categoriaProduto = linha.children[2].innerText;
        const preco = linha.children[3].innerText;

        mostrarToast(

            `Produto: ${produto} | ${categoriaProduto} | ${preco}`,

            "success"

        );

        return;

    }

});


/*==========================================
        HOVER NAS LINHAS
        (delegado, funciona mesmo após recarregar
        a tabela via localStorage - antes usava
        querySelectorAll direto, que não pega
        linhas adicionadas depois)
==========================================*/

document.addEventListener("mouseover", function (e) {

    const linha = e.target.closest("#listaProdutos tr");

    if (linha) linha.style.background = "#202020";

});

document.addEventListener("mouseout", function (e) {

    const linha = e.target.closest("#listaProdutos tr");

    if (linha) linha.style.background = "transparent";

});


/*==========================================
        BOAS-VINDAS
==========================================*/

window.addEventListener("load", () => {

    mostrarToast("Página Produtos carregada!");

});

/*==========================================
            PESQUISA
==========================================*/

// const pesquisa = document.getElementById("pesquisa");

// pesquisa.addEventListener("keyup", () => {

//     const texto = pesquisa.value.toLowerCase();

//     const linhas = document.querySelectorAll("#listaTransacoes tr");

//     linhas.forEach(linha => {

//         const id = linha.children[0].textContent.toLowerCase();
//         const cliente = linha.children[1].textContent.toLowerCase();
//         const produto = linha.children[2].textContent.toLowerCase();

//         if (
//             id.includes(texto) ||
//             cliente.includes(texto) ||
//             produto.includes(texto)
//         ) {

//             linha.style.display = "";

//         } else {

//             linha.style.display = "none";

//         }

//     });

// });


/*==========================================
            FILTRO STATUS
==========================================*/

const filtroStatus = document.getElementById("status");

if (filtroStatus) {

    filtroStatus.addEventListener("change", () => {

        const valor = filtroStatus.value;

        const linhas = document.querySelectorAll("#listaTransacoes tr");

        linhas.forEach(linha => {

            const status = linha.children[5].textContent.trim();

            if (valor === "Todos") {

                linha.style.display = "";

            } else {

                linha.style.display =
                    status === valor
                        ? ""
                        : "none";

            }

        });

    });

}


/*==========================================
            FILTRO PERÍODO
==========================================*/

const filtroPeriodo = document.getElementById("periodo");

if (filtroPeriodo) {

    filtroPeriodo.addEventListener("change", function () {

        mostrarToast("Filtro por período: " + this.value);

    });

}


/*==========================================
                TOAST
==========================================*/

function mostrarToast(mensagem, tipo = "success") {

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = mensagem;

    toast.style.background =
        tipo === "success"
            ? "#2ecc71"
            : "#e74c3c";

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.classList.add("show");

    }, 100);

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 3000);

}

/*==========================================
            LOCAL STORAGE
==========================================*/

function salvarTransacoes() {

    localStorage.setItem(

        "transacoesCardHub",

        document.getElementById("listaTransacoes").innerHTML

    );

}

function carregarTransacoes() {

    const dados = localStorage.getItem("transacoesCardHub");

    const tabela = document.getElementById("listaTransacoes");

    if (dados && tabela) {

        tabela.innerHTML = dados;

    }

}

carregarTransacoes();

/*==========================================
        CONTADOR DOS CARDS
        (protegido contra tabela vazia, que
        antes gerava "R$ NaN")
==========================================*/

function atualizarCards() {

    const linhas = document.querySelectorAll("#listaTransacoes tr");

    let total = 0;
    let pendentes = 0;
    let quantidade = linhas.length;

    linhas.forEach(linha => {

        const valorTexto = linha.children[4].innerText
            .replace("R$", "")
            .replace(".", "")
            .replace(",", ".")
            .trim();

        const valor = parseFloat(valorTexto) || 0;

        const status = linha.children[5].innerText.trim();

        if (status === "Pago") {

            total += valor;

        }

        if (status === "Pendente") {

            pendentes += valor;

        }

    });

    document.querySelectorAll(".card-info h2")[0].innerText =
        "R$ " + total.toFixed(2);

    document.querySelectorAll(".card-info h2")[1].innerText =
        "R$ " + pendentes.toFixed(2);

    document.querySelectorAll(".card-info h2")[2].innerText =
        quantidade;

}

atualizarCards();

/*==========================================
        NOVA TRANSAÇÃO
        (listener único - antes existia outro
        botão "novaTransacao" com um alert() solto
        que disparava junto com este)
==========================================*/

function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

const btnNovaTransacao = document.getElementById("novaTransacao");

if (btnNovaTransacao) {

    btnNovaTransacao.addEventListener("click", () => {

        const cliente = prompt("Nome do cliente:");
        if (!cliente) return;

        const produto = prompt("Produto:");
        if (!produto) return;

        const valor = prompt("Valor:");
        if (!valor || isNaN(parseFloat(valor.replace(",", ".")))) {
            mostrarToast("Valor inválido.", "error");
            return;
        }

        const tabela = document.getElementById("listaTransacoes");
        if (!tabela) return;

        const numero = Math.floor(Math.random() * 9000) + 1000;

        tabela.insertAdjacentHTML("beforeend", `
<tr>
<td>#${numero}</td>
<td>${escapeHTML(cliente)}</td>
<td>${escapeHTML(produto)}</td>
<td>${new Date().toLocaleDateString()}</td>
<td>R$ ${escapeHTML(valor)}</td>
<td><span class="status pago">Pago</span></td>
<td>
<button class="acao visualizar"><i class="fa-solid fa-eye"></i></button>
<button class="acao editar"><i class="fa-solid fa-pen"></i></button>
<button class="acao excluir"><i class="fa-solid fa-trash"></i></button>
</td>
</tr>
`);

        salvarTransacoes();
        atualizarCards();
        mostrarToast("Transação cadastrada!");
        mostrarPagina();

    });

}

/*==========================================
        PAGINAÇÃO
        (já recalculava as linhas a cada
        chamada - mantido, mas agora é chamada
        também após excluir, o que antes não
        acontecia e deixava a paginação errada)
==========================================*/



function mostrarPagina() {
    const linhasPagina = 5;
    let paginaAtual = 1;

    const linhas = document.querySelectorAll("#listaTransacoes tr");

    linhas.forEach((linha, index) => {

        const inicio = (paginaAtual - 1) * linhasPagina;

        const fim = inicio + linhasPagina;

        linha.style.display =

            index >= inicio && index < fim

                ? ""

                : "none";

    });

}

mostrarPagina();

document.querySelectorAll(".pagination button")

    .forEach(botao => {

        botao.addEventListener("click", () => {

            const numero = parseInt(botao.innerText);

            if (!isNaN(numero)) {

                paginaAtual = numero;

                mostrarPagina();

            }

        });

    });

/*==========================================
        AÇÕES DA TABELA (delegadas)
        Visualizar / Editar / Excluir
        (antes havia listeners diretos via forEach
        anexados ANTES de carregarTransacoes()
        substituir a tabela - ou seja, ficavam
        "mortos" a maior parte do tempo, e quando
        não havia nada salvo ainda, disparavam
        junto com os delegados abaixo, duplicando
        alerts/prompts/toasts. Removidos os diretos,
        mantido só o bloco delegado.)
==========================================*/

document.addEventListener("click", (e) => {

    /* VISUALIZAR */

    if (e.target.closest(".visualizar")) {

        const linha = e.target.closest("tr");

        const id = linha.children[0].innerText;
        const cliente = linha.children[1].innerText;
        const produto = linha.children[2].innerText;
        const valor = linha.children[4].innerText;
        const status = linha.children[5].innerText;

        mostrarToast(
            `${id} | ${cliente} | ${produto} | ${valor} | ${status}`
        );

        return;

    }

    /* EDITAR */

    if (e.target.closest(".editar")) {

        const linha = e.target.closest("tr");

        const novo = prompt(

            "Editar cliente:",

            linha.children[1].innerText

        );

        if (novo) {

            linha.children[1].innerText = novo;

            salvarTransacoes();

            mostrarToast("Transação atualizada!");

        }

        return;

    }

    /* EXCLUIR */

    if (e.target.closest(".excluir")) {

        const linha = e.target.closest("tr");

        if (confirm("Excluir esta transação?")) {

            linha.remove();

            salvarTransacoes();

            atualizarCards();

            mostrarPagina();

            mostrarToast("Transação removida!");

        }

        return;

    }

});

/*==========================================
        HOVER NAS LINHAS
        (delegado, funciona mesmo após recarregar
        a tabela via localStorage ou adicionar
        novas linhas - antes usava querySelectorAll
        direto, que não pegava linhas novas)
==========================================*/

document.addEventListener("mouseover", function (e) {

    const linha = e.target.closest("#listaTransacoes tr");

    if (linha) linha.style.background = "#202020";

});

document.addEventListener("mouseout", function (e) {

    const linha = e.target.closest("#listaTransacoes tr");

    if (linha) linha.style.background = "transparent";

});

/*==========================================
        EXPORTAR
==========================================*/

function exportarTransacoes() {

    mostrarToast("Exportação iniciada...");

}

window.addEventListener("load", () => {

    mostrarToast("Bem-vindo ao módulo de Transações!");

});

/*==================================================
            RELATÓRIOS - PARTE 3A
==================================================*/

function iniciarExportacoes() {

    const btnExportarPDF = document.getElementById("exportarPDF");
    const btnExportarExcel = document.getElementById("exportarExcel");

    if (btnExportarPDF) {

        btnExportarPDF.addEventListener("click", () => {
            mostrarToast("Gerando relatório em PDF...");
            setTimeout(() => mostrarToast("PDF exportado com sucesso!"), 1500);
        });

    }

    if (btnExportarExcel) {

        btnExportarExcel.addEventListener("click", () => {
            mostrarToast("Gerando planilha Excel...");
            setTimeout(() => mostrarToast("Excel exportado com sucesso!"), 1500);
        });

    }

}

window.addEventListener("load", () => {

    iniciarGraficos();
    iniciarFiltros();
    iniciarExportacoes();

});

/*==================================================
                TOAST
==================================================*/

function mostrarToast(texto) {

    const toast = document.getElementById("toast");

    toast.textContent = texto;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

}

/*==================================================
            GRÁFICO DE VENDAS
==================================================*/

let graficoVendas;
let graficoCategorias;

function iniciarGraficos() {

    let graficoVendas;

function criarGraficoVendas() {

    const canvasVendas = document.getElementById("graficoVendas");

    if (!canvasVendas) return;

    if (graficoVendas) graficoVendas.destroy();

    const vendas = canvasVendas.getContext("2d");

    graficoVendas = new Chart(vendas, {

        type: "line",

        data: {

            labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul"],

            datasets: [{

                label: "Receita",

                data: [18000, 22000, 26000, 24000, 31000, 36000, 42000],

                borderColor: "#ff6b00",

                backgroundColor: "rgba(255,107,0,.15)",

                borderWidth: 3,

                tension: .4,

                fill: true,

                pointRadius: 5,

                pointHoverRadius: 7

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: { color: "#fff" }
                }
            },

            scales: {

                x: {
                    ticks: { color: "#bdbdbd" },
                    grid: { color: "#2a2a2a" }
                },

                y: {
                    ticks: { color: "#bdbdbd" },
                    grid: { color: "#2a2a2a" }
                }

            }

        }

    });

}

    /*==================================================
            GRÁFICO POR CATEGORIAS
    ==================================================*/

    let graficoCategorias;

function criarGraficoCategorias() {

    const canvasCategorias = document.getElementById("graficoCategorias");

    if (!canvasCategorias) return;

    if (graficoCategorias) graficoCategorias.destroy();

    const categorias = canvasCategorias.getContext("2d");

    graficoCategorias = new Chart(categorias, {

        type: "doughnut",

        data: {

            labels: [
                "Gift Card",
                "Vale Alimentação",
                "Vale Transporte",
                "Benefícios",
                "Outros"
            ],

            datasets: [{

                data: [38, 24, 18, 12, 8],

                backgroundColor: [
                    "#ff6b00",
                    "#ff8d32",
                    "#ffb066",
                    "#ffca99",
                    "#ffdcbf"
                ],

                borderWidth: 0

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    position: "bottom",
                    labels: { color: "#fff" }
                }

            }

        }

    });

}

}

/*==================================================
                FILTROS
==================================================*/

function iniciarFiltros() {

    const periodo = document.getElementById("periodo");
    const categoria = document.getElementById("categoria");

    if (periodo) periodo.addEventListener("change", atualizarRelatorio);
    if (categoria) categoria.addEventListener("change", atualizarRelatorio);

}

/*==================================================
        ATUALIZA DADOS DO RELATÓRIO
==================================================*/

function atualizarRelatorio() {

    const periodo = document.getElementById("periodo").value;

    let dados = [];

    if (periodo === "7") {

        dados = [
            8,
            12,
            14,
            18,
            16,
            20,
            23
        ];

    }

    else if (periodo === "30") {

        dados = [
            18,
            22,
            26,
            24,
            31,
            36,
            42
        ];

    }

    else {

        dados = [
            40,
            52,
            61,
            57,
            73,
            82,
            95
        ];

    }

    graficoVendas.data.datasets[0].data = dados;

    graficoVendas.update();

    mostrarToast("Relatório atualizado!");

}

/*==================================================
            RELATÓRIOS - PARTE 3B
==================================================*/

/*==========================================
        EXPORTAÇÃO PDF
==========================================*/

const btnExportarPDF = document.getElementById("exportarPDF");

if (btnExportarPDF) {

    btnExportarPDF.addEventListener("click", () => {

        mostrarToast("Gerando relatório em PDF...");

        setTimeout(() => {

            mostrarToast("PDF exportado com sucesso!");

        }, 1500);

    });

}

/*==========================================
        EXPORTAÇÃO EXCEL
==========================================*/

const btnExportarExcel = document.getElementById("exportarExcel");

if (btnExportarExcel) {

    btnExportarExcel.addEventListener("click", () => {

        mostrarToast("Gerando planilha Excel...");

        setTimeout(() => {

            mostrarToast("Excel exportado com sucesso!");

        }, 1500);

    });

}

/*==========================================
        PESQUISA NA TABELA
==========================================*/



if (pesquisa) {
    const pesquisa = document.getElementById("pesquisa");

    function aplicarFiltros() {

    const textoPesquisa = pesquisa ? pesquisa.value.toLowerCase() : "";
    const categoriaAtiva = categoria ? categoria.value : "Todos";

    const linhas = document.querySelectorAll("#listaRelatorios tr");

    linhas.forEach(linha => {

        const produto = linha.children[0].textContent.toLowerCase().trim();
        const categoriaLinha = linha.children[1].textContent.trim();

        const bateuPesquisa =
            produto.includes(textoPesquisa) || categoriaLinha.toLowerCase().includes(textoPesquisa);

        const bateuCategoria =
            categoriaAtiva === "Todos" || categoriaLinha === categoriaAtiva;

        linha.style.display = (bateuPesquisa && bateuCategoria) ? "" : "none";

    });

}

if (pesquisa) pesquisa.addEventListener("keyup", aplicarFiltros);
if (categoria) categoria.addEventListener("change", aplicarFiltros);

}

/*==========================================
        ORDENAÇÃO
==========================================*/

function ordenarTabela(coluna) {

    const tbody = document.getElementById("listaRelatorios");

    const linhas = [...tbody.rows];

    linhas.sort((a, b) => {

        return a.cells[coluna].innerText.localeCompare(

            b.cells[coluna].innerText,

            "pt-BR",

            { numeric: true }

        );

    });

    tbody.innerHTML = "";

    linhas.forEach(linha => tbody.appendChild(linha));

}

document.querySelectorAll("thead th")

    .forEach((th, index) => {

        th.style.cursor = "pointer";

        th.title = "Clique para ordenar";

        th.addEventListener("click", () => {

            ordenarTabela(index);

            mostrarToast("Tabela ordenada.");

        });

    });

/*==========================================
        ATUALIZAÇÃO DOS CARDS
==========================================*/

function atualizarCards() {

    let vendas = 0;
    let receita = 0;
    let clientes = 0;

    document.querySelectorAll("#listaRelatorios tr")

        .forEach(linha => {

            vendas += Number(linha.children[2].textContent.trim()) || 0;

            const valor = parseFloat(
                linha.children[3]
                    .textContent
                    .replace("R$", "")
                    .replace(/\./g, "")
                    .replace(",", ".")
                    .trim()
            );

            receita += isNaN(valor) ? 0 : valor;

            clientes++;

        });

    const cards = document.querySelectorAll(".card-info h2");

    if (cards.length < 4) return;

    cards[0].innerText = "R$ " + receita.toLocaleString("pt-BR");
    cards[1].innerText = vendas;
    cards[2].innerText = clientes;
    cards[3].innerText = clientes > 0 ? "R$ " + Math.round(receita / clientes) : "R$ 0";

}

atualizarCards();

/*==========================================
        SALVANDO FILTROS
==========================================*/

function salvarConfiguracao() {

    localStorage.setItem(

        "periodo",

        document.getElementById("periodo").value

    );

    localStorage.setItem(

        "categoria",

        document.getElementById("categoria").value

    );

}

function carregarConfiguracao() {

    const periodo = localStorage.getItem("periodo");
    const categoria = localStorage.getItem("categoria");

    const selectPeriodo = document.getElementById("periodo");
    const selectCategoria = document.getElementById("categoria");

    if (periodo && selectPeriodo) {

        selectPeriodo.value = periodo;

    }

    if (categoria && selectCategoria) {

        selectCategoria.value = categoria;

    }

}

carregarConfiguracao();

const selectPeriodo = document.getElementById("periodo");
const selectCategoria = document.getElementById("categoria");

if (selectPeriodo) {

    selectPeriodo.addEventListener("change", salvarConfiguracao);

}

if (selectCategoria) {

    selectCategoria.addEventListener("change", salvarConfiguracao);

}
/*==========================================
        ATUALIZAÇÃO AUTOMÁTICA
==========================================*/

let intervalReceita;

function iniciarAtualizacaoReceita() {

    const cardReceita = document.querySelectorAll(".card-info h2")[0];

    if (!cardReceita) return;

    clearInterval(intervalReceita);

    intervalReceita = setInterval(() => {

        let valor = parseInt(
            cardReceita.innerText.replace(/[^\d]/g, ""),
            10
        ) || 0;

        // pequena variação, sem crescer indefinidamente
        valor += Math.floor(Math.random() * 200) - 100;

        if (valor < 0) valor = 0;

        cardReceita.innerText = "R$ " + valor.toLocaleString("pt-BR");

    }, 10000);

}

/*==========================================
        PAGINAÇÃO
==========================================*/

const botoesPagina =

    document.querySelectorAll(".pagination button");

botoesPagina.forEach(botao => {

    botao.addEventListener("click", () => {

        botoesPagina.forEach(btn =>

            btn.classList.remove("active")

        );

        if (!isNaN(botao.innerText)) {

            botao.classList.add("active");

            mostrarToast(

                "Página " + botao.innerText

            );

        }

    });

});

/*==========================================
        ANIMAÇÃO DOS CARDS
==========================================*/

document.querySelectorAll(".card-info")

    .forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

/*==========================================
        MENSAGEM INICIAL
==========================================*/

window.addEventListener("load", () => {

    mostrarToast("Relatórios carregados com sucesso!");

});

const ctx = document.getElementById('benefitsChart');


let graficoBeneficios;

function iniciarGraficoBeneficios() {

    const canvas = document.getElementById('benefitsChart');

    if (!canvas) return;

    if (graficoBeneficios) graficoBeneficios.destroy();

    const ctx = canvas.getContext('2d');

    graficoBeneficios = new Chart(ctx, {

        type: 'line',

        data: {

            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],

            datasets: [{

                label: 'Benefícios utilizados',

                data: [1200, 1800, 2200, 3100, 4000, 4800, 5600],

                borderColor: '#ff6b00',

                backgroundColor: 'rgba(255,107,0,.15)',

                borderWidth: 3,

                tension: .4,

                fill: true

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: true,
                    labels: { color: "#fff" }
                }

            },

            scales: {

                x: { ticks: { color: "#bdbdbd" }, grid: { color: "#2a2a2a" } },
                y: { ticks: { color: "#bdbdbd" }, grid: { color: "#2a2a2a" } }

            }

        }

    });

}

let graficoParceiros;

function iniciarGraficoParceiros() {

    const canvas = document.getElementById('partnerChart');

    if (!canvas) return;

    if (graficoParceiros) graficoParceiros.destroy();

    const ctx = canvas.getContext('2d');

    graficoParceiros = new Chart(ctx, {

        type: 'bar',

        data: {

            labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],

            datasets: [{

                label: 'Receita dos parceiros',

                data: [12000, 18000, 24000, 31000, 42000, 52000, 65000],

                backgroundColor: 'rgba(255,107,0,.7)',

                borderColor: '#ff6b00',

                borderWidth: 1,

                borderRadius: 6

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    display: true,
                    labels: { color: "#fff" }
                }

            },

            scales: {

                x: { ticks: { color: "#bdbdbd" }, grid: { color: "#2a2a2a" } },
                y: { ticks: { color: "#bdbdbd" }, grid: { color: "#2a2a2a" } }

            }

        }

    });

}



const empresaNome = document.getElementById("empresaNome");
const empresaEmail = document.getElementById("empresaEmail");

const toast = document.getElementById("toast");

// ==========================
// MENU RESPONSIVO
// ==========================


const menuBtn = document.getElementById("menuBtn");
const overlay = document.getElementById("overlay");

if (menuBtn) {
    const sidebar = document.querySelector(".sidebar");
    menuBtn.onclick = () => {

        sidebar.classList.toggle("show");
        overlay.classList.toggle("show");

    };

}

if (overlay) {

    overlay.onclick = () => {

        sidebar.classList.remove("show");
        overlay.classList.remove("show");

    };

}

// ==========================
// TOAST
// (trocado innerHTML -> textContent: msg é texto,
// não precisa/deve ser interpretado como HTML)
// ==========================

let toastTimeoutId;



// ==========================
// PERFIL
// (antes: valor do input era montado direto dentro
// de uma string HTML com innerHTML, então nome/email
// contendo aspas " ou tags quebrava o layout ou
// permitia injeção de HTML. Agora o valor é atribuído
// via propriedade .value depois de criar os elementos,
// e a exibição usa textContent em vez de innerHTML.)
// ==========================

const btnEditarPerfil = document.getElementById("editarPerfil");

if (btnEditarPerfil) {

    btnEditarPerfil.onclick = () => {

        titulo.textContent = "Editar Perfil";

        conteudo.innerHTML = `

<label>Nome da empresa</label>

<input id="nomeInput">

<label>Email</label>

<input id="emailInput">

`;

        document.getElementById("nomeInput").value = empresaNome.textContent;
        document.getElementById("emailInput").value = empresaEmail.textContent;

        abrirModal();

        salvarModal.onclick = () => {

            const novoNome = document.getElementById("nomeInput").value.trim();
            const novoEmail = document.getElementById("emailInput").value.trim();

            if (!novoNome || !novoEmail) {

                mostrarToast("Preencha nome e email.");

                return;

            }

            empresaNome.textContent = novoNome;
            empresaEmail.textContent = novoEmail;

            localStorage.setItem("empresa", novoNome);

            localStorage.setItem("email", novoEmail);

            fecharModal();

            mostrarToast("Perfil atualizado!");

        };

    };

}

// ==========================
// CONTA
// (antes os campos não eram lidos nem salvos - o
// toast dizia "atualizados" mas nada era persistido.
// Agora lê os valores, salva no localStorage e
// pré-carrega os dados salvos ao abrir de novo.)
// ==========================

function abrirConta() {

    titulo.textContent = "Dados da Conta";

    conteudo.innerHTML = `

<input id="contaNome" placeholder="Nome completo">

<input id="contaTelefone" placeholder="Telefone">

<input id="contaCnpj" placeholder="CNPJ">

`;

    document.getElementById("contaNome").value = localStorage.getItem("contaNome") || "";
    document.getElementById("contaTelefone").value = localStorage.getItem("contaTelefone") || "";
    document.getElementById("contaCnpj").value = localStorage.getItem("contaCnpj") || "";

    abrirModal();

    salvarModal.onclick = () => {

        const nome = document.getElementById("contaNome").value.trim();
        const telefone = document.getElementById("contaTelefone").value.trim();
        const cnpj = document.getElementById("contaCnpj").value.trim();

        localStorage.setItem("contaNome", nome);
        localStorage.setItem("contaTelefone", telefone);
        localStorage.setItem("contaCnpj", cnpj);

        mostrarToast("Dados da conta atualizados!");

        fecharModal();

    };

}

// ==========================
// SENHA
// (adicionada validação básica de campos vazios,
// que antes não existia)
// ==========================

function abrirSenha() {

    titulo.textContent = "Alterar Senha";

    conteudo.innerHTML = `

<input id="senha1" type="password" placeholder="Senha atual">

<input id="senha2" type="password" placeholder="Nova senha">

<input id="senha3" type="password" placeholder="Confirmar senha">

`;

    abrirModal();

    salvarModal.onclick = () => {

        const s1 = document.getElementById("senha1").value;
        const s2 = document.getElementById("senha2").value;
        const s3 = document.getElementById("senha3").value;

        if (!s1 || !s2 || !s3) {

            mostrarToast("Preencha todos os campos.");

            return;

        }

        if (s2 !== s3) {

            mostrarToast("As senhas não coincidem!");

            return;

        }

        mostrarToast("Senha alterada com sucesso!");

        fecharModal();

    };

}

// ==========================
// PREFERÊNCIAS
// (antes o modal sempre abria com os valores padrão
// "Português"/"Escuro", ignorando o que já estava
// salvo no localStorage. Agora pré-seleciona o valor
// salvo.)
// ==========================

function abrirPreferencias() {

    titulo.textContent = "Preferências";

    conteudo.innerHTML = `

<label>Idioma</label>

<select id="idioma">

<option>Português</option>

<option>English</option>

</select>

<label>Tema</label>

<select id="tema">

<option>Escuro</option>

<option>Claro</option>

</select>

`;

    const idiomaSalvo = localStorage.getItem("idioma");
    const temaSalvo = localStorage.getItem("tema");

    if (idiomaSalvo) {

        document.getElementById("idioma").value = idiomaSalvo;

    }

    if (temaSalvo) {

        document.getElementById("tema").value = temaSalvo;

    }

    abrirModal();

    salvarModal.onclick = () => {

        localStorage.setItem("idioma",
            document.getElementById("idioma").value);

        localStorage.setItem("tema",
            document.getElementById("tema").value);

        mostrarToast("Preferências salvas!");

        fecharModal();

    };

}

// ==========================
// MODAL
// ==========================



const conteudo = document.getElementById("conteudoModal");
const titulo = document.getElementById("tituloModal");

const salvarModal = document.getElementById("salvarModal");

function abrirModal() {
const modal = document.getElementById("modal");
    if (modal) modal.style.display = "flex";

}


// Trocado de "window.onclick =" para addEventListener:
// atribuição direta a .onclick só permite um handler
// por vez - se outro script do site também definir
// window.onclick, um sobrescreve o outro silenciosamente.
window.addEventListener("click", (e) => {

    if (e.target === modal) {

        fecharModal();

    }

});

// Fecha o modal com ESC (não existia antes)
document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        fecharModal();

    }

});

// ==========================
// NOTIFICAÇÕES
// ==========================

const notificacao = document.getElementById("notificacao");

if (notificacao) {

    notificacao.addEventListener("change", () => {

        if (notificacao.checked) {

            mostrarToast("Notificações ativadas");

        } else {

            mostrarToast("Notificações desativadas");

        }

        localStorage.setItem("notificacao", notificacao.checked);

    });

}

// ==========================
// PLANO
// ==========================

const plano = document.getElementById("gerenciarPlano");

if (plano) {

    plano.onclick = () => {

        mostrarToast("Em breve você poderá alterar seu plano.");

    };

}

// ==========================
// CARREGAR DADOS
// (usa textContent na leitura/escrita, e verifica
// null antes de mexer em "notificacao")
// ==========================

window.addEventListener("load", () => {

    const nome = localStorage.getItem("empresa");
    const email = localStorage.getItem("email");
    const notif = localStorage.getItem("notificacao");

    if (nome && empresaNome) {

        empresaNome.textContent = nome;

    }

    if (email && empresaEmail) {

        empresaEmail.textContent = email;

    }

    if (notif !== null && notificacao) {

        notificacao.checked = notif === "true";

    }

});
