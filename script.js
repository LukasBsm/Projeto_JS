const comentarios = [
    {nome: "Ana",    texto: "bon jovi"},
    {nome: "Gean", texto: "o monster tava caro"},
    {nome: "Lucas", texto:"agora eu entendi, agora eu saquei!"}
];

const mural = document.querySelector("#mural");

function exibirComentarios(){
    mural.textContent = "";

  for(let i = 0; i < comentarios.length; i++)
  {
    const item = document.createElement("li");
    item.textContent = comentarios[i].nome + " - " + comentarios[i].texto;
    mural.append(item);
  }
}

exibirComentarios();

const formulario = document.querySelector("#formulario");
const nome = document.querySelector("#nome");
const texto = document.querySelector("#texto");

formulario.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const novoComentario ={
        nome: nome.value.trim(),
        texto: texto.value.trim()
    };

    if(!novoComentario.nome || !novoComentario.texto) return;
    comentarios.push(novoComentario);
    exibirComentarios();
    formulario.reset();
    nome.focus();
});



const botaoTema = document.querySelector("#tema");
let tema = localStorage.getItem("aulas-20-24-tema") ?? "claro";

function aplicarTema(){
    document.body.classList.toggle("escuro", tema === "escuro");
    botaoTema.textContent = tema === "escuro"
    ? "ativar tema claro"
    : "ativar tema escuro";
}

botaoTema.addEventListener("click", () => {
    tema = tema ==="claro" ? "escuro" : "claro";
    localStorage.setItem("aulas-20-24-tema", tema);
    aplicarTema();
});

aplicarTema();