// =========================================
// FLASH CARDS - DALTONISMO
// SCRIPT.JS
// =========================================


// =========================================
// ESPERAR O HTML CARREGAR
// =========================================

document.addEventListener("DOMContentLoaded", function () {


    // =====================================
    // ELEMENTOS DO HTML
    // =====================================

    const cards = document.querySelectorAll(".card");

    const btnTema = document.getElementById("tema");

    const btnFonte = document.getElementById("fonte");

    const btnResetar = document.getElementById("resetar");

    const seletor = document.getElementById(
        "modoDaltonismo"
    );


    // =====================================
    // VERIFICAR SE OS ELEMENTOS EXISTEM
    // =====================================

    if (!btnTema || !btnFonte || !btnResetar || !seletor) {

        console.error(
            "Erro: algum botão ou seletor não foi encontrado."
        );

        return;

    }


    // =====================================
    // MODOS DISPONÍVEIS
    // =====================================

    const modos = [
        "protanopia",
        "deuteranopia",
        "tritanopia",
        "acromatopsia"
    ];


    // =====================================
    // VARIÁVEL DA FONTE
    // =====================================

    let fonteGrande = false;


    // =====================================
    // FUNÇÃO PARA VIRAR UM CARD
    // =====================================

    function virarCard(card) {

        card.classList.toggle("flip");

    }


    // =====================================
    // CLIQUE NOS CARDS
    // =====================================

    cards.forEach(function (card) {

        card.addEventListener("click", function () {

            virarCard(card);

        });


        // Permitir utilização pelo teclado

        card.setAttribute(
            "tabindex",
            "0"
        );

        card.setAttribute(
            "role",
            "button"
        );


        card.addEventListener(
            "keydown",
            function (evento) {

                if (
                    evento.key === "Enter" ||
                    evento.key === " "
                ) {

                    evento.preventDefault();

                    virarCard(card);

                }

            }
        );

    });


    // =====================================
    // TEMA ESCURO
    // =====================================

    btnTema.addEventListener(
        "click",
        function () {

            document.body.classList.toggle(
                "dark"
            );


            salvarPreferencias();

            atualizarTextoTema();

        }
    );


    // =====================================
    // ATUALIZAR TEXTO DO BOTÃO TEMA
    // =====================================

    function atualizarTextoTema() {

        const temaAtivo =
            document.body.classList.contains("dark");


        if (temaAtivo) {

            btnTema.textContent =
                "☀️ Tema claro";

        } else {

            btnTema.textContent =
                "🌙 Tema escuro";

        }

    }


    // =====================================
    // AUMENTAR FONTE
    // =====================================

    btnFonte.addEventListener(
        "click",
        function () {

            fonteGrande = !fonteGrande;


            document.body.classList.toggle(
                "fonte-grande",
                fonteGrande
            );


            salvarPreferencias();

            atualizarTextoFonte();

        }
    );


    // =====================================
    // ATUALIZAR TEXTO DO BOTÃO FONTE
    // =====================================

    function atualizarTextoFonte() {

        if (fonteGrande) {

            btnFonte.textContent =
                "🔡 Fonte normal";

        } else {

            btnFonte.textContent =
                "🔠 Aumentar fonte";

        }

    }


    // =====================================
    // MUDAR MODO DE DALTONISMO
    // =====================================

    seletor.addEventListener(
        "change",
        function () {

            aplicarModoDaltonismo(
                seletor.value
            );


            salvarPreferencias();

        }
    );


    // =====================================
    // APLICAR MODO
    // =====================================

    function aplicarModoDaltonismo(modo) {


        // Remover todos os modos anteriores

        modos.forEach(function (classe) {

            document.body.classList.remove(
                classe
            );

        });


        // Se não for normal,
        // adicionar o modo escolhido

        if (
            modo !== "normal" &&
            modos.includes(modo)
        ) {

            document.body.classList.add(
                modo
            );

        }

    }


    // =====================================
    // BOTÃO RESETAR
    // =====================================

    btnResetar.addEventListener(
        "click",
        function () {


            // -------------------------------
            // Remover tema escuro
            // -------------------------------

            document.body.classList.remove(
                "dark"
            );


            // -------------------------------
            // Remover fonte grande
            // -------------------------------

            document.body.classList.remove(
                "fonte-grande"
            );


            // -------------------------------
            // Remover modo de daltonismo
            // -------------------------------

            modos.forEach(function (classe) {

                document.body.classList.remove(
                    classe
                );

            });


            // -------------------------------
            // Fechar todos os cards
            // -------------------------------

            cards.forEach(function (card) {

                card.classList.remove(
                    "flip"
                );

            });


            // -------------------------------
            // Voltar valores ao padrão
            // -------------------------------

            fonteGrande = false;

            seletor.value = "normal";


            // -------------------------------
            // Atualizar botões
            // -------------------------------

            atualizarTextoTema();

            atualizarTextoFonte();


            // -------------------------------
            // Apagar configurações
            // -------------------------------

            localStorage.removeItem(
                "tema"
            );

            localStorage.removeItem(
                "fonte"
            );

            localStorage.removeItem(
                "modo"
            );


            console.log(
                "Configurações resetadas."
            );

        }
    );


    // =====================================
    // SALVAR PREFERÊNCIAS
    // =====================================

    function salvarPreferencias() {


        // -------------------------------
        // Tema
        // -------------------------------

        localStorage.setItem(
            "tema",
            document.body.classList.contains(
                "dark"
            )
        );


        // -------------------------------
        // Fonte
        // -------------------------------

        localStorage.setItem(
            "fonte",
            document.body.classList.contains(
                "fonte-grande"
            )
        );


        // -------------------------------
        // Modo
        // -------------------------------

        localStorage.setItem(
            "modo",
            seletor.value
        );

    }


    // =====================================
    // CARREGAR PREFERÊNCIAS
    // =====================================

    function carregarPreferencias() {


        // =================================
        // TEMA
        // =================================

        const temaSalvo =
            localStorage.getItem("tema");


        if (temaSalvo === "true") {

            document.body.classList.add(
                "dark"
            );

        }


        // =================================
        // FONTE
        // =================================

        const fonteSalva =
            localStorage.getItem("fonte");


        if (fonteSalva === "true") {

            document.body.classList.add(
                "fonte-grande"
            );

            fonteGrande = true;

        }


        // =================================
        // MODO DALTONISMO
        // =================================

        const modoSalvo =
            localStorage.getItem("modo");


        if (
            modoSalvo &&
            (
                modoSalvo === "normal" ||
                modos.includes(modoSalvo)
            )
        ) {

            seletor.value =
                modoSalvo;


            aplicarModoDaltonismo(
                modoSalvo
            );

        }


        // =================================
        // ATUALIZAR BOTÕES
        // =================================

        atualizarTextoTema();

        atualizarTextoFonte();

    }


    // =====================================
    // ATALHOS DO TECLADO
    // =====================================

    document.addEventListener(
        "keydown",
        function (evento) {


            // Verificar qual elemento está selecionado

            const elemento =
                document.activeElement;


            // Não executar os atalhos enquanto
            // o usuário estiver utilizando o select

            if (
                elemento.tagName === "INPUT" ||
                elemento.tagName === "TEXTAREA" ||
                elemento.tagName === "SELECT"
            ) {

                return;

            }


            // Converter para minúsculo

            const tecla =
                evento.key.toLowerCase();


            // =================================
            // T = TEMA
            // =================================

            if (tecla === "t") {

                btnTema.click();

            }


            // =================================
            // F = FONTE
            // =================================

            if (tecla === "f") {

                btnFonte.click();

            }


            // =================================
            // R = RESETAR
            // =================================

            if (tecla === "r") {

                btnResetar.click();

            }

        }
    );


    // =====================================
    // INICIALIZAR
    // =====================================

    carregarPreferencias();


    // =====================================
    // MENSAGEM NO CONSOLE
    // =====================================

    console.log(
        "✅ Projeto Daltonismo carregado com sucesso!"
    );

});
