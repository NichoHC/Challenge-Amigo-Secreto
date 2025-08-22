// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo(){
    let nombres=document.getElementById("amigo").value;
    if(nombres==""){
        alert("Por favor escriba un nombre");
    }else if(!isNaN(nombres)){
        alert("No se aceptan numeros");
    }else{
    amigos.push(nombres);
    console.log(amigos);
    }
    document.getElementById("amigo").value = "";
    agregarAmigoLista()
}

function agregarAmigoLista(){
    let lista= document.getElementById("listaAmigos");
    lista.innerHTML = "";
    for(let i=0; i<amigos.length ;i++ ){
        lista.innerHTML+=`<li>${amigos[i]}</li>`;
    }
}

function sortearAmigo(){
    if(amigos.length === 0){
        alert("Por favor escriba un nombre");
        return;
    }
    let randomNumber= Math.floor(Math.random() * amigos.length);
    let resultado= document.getElementById("resultado");
    let lista= document.getElementById("listaAmigos");
    let amigoSorteo= amigos[randomNumber];
    resultado.innerHTML=`<li>El amigo secreto es: ${amigoSorteo}</li>`;
    lista.innerHTML = "";
    amigos=[];
}