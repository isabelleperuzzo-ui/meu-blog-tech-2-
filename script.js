// Mostra uma mensagem de interação
function mostrarMensagem() {
    alert("💜 Obrigado por visitar meu blog! Continue correndo atrás dos seus sonhos! 🚀");
}


// Leva o usuário para uma parte específica da página
function irPara(secao) {
    const elemento = document.getElementById(secao);

    if (elemento) {
        elemento.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// Mensagem quando a página termina de carregar
window.addEventListener("load", function () {
    console.log("💜 Meu Blog Tech foi carregado com sucesso!");
});
