function recomendar(){

    let accion = Number(document.getElementById("accion").value);
    let comedia = Number(document.getElementById("comedia").value);
    let drama = Number(document.getElementById("drama").value);
    let ciencia = Number(document.getElementById("ciencia").value);
    let terror = Number(document.getElementById("terror").value);

    let mayor = Math.max(accion, comedia, drama, ciencia, terror);

    let genero = "";

    if(mayor === accion){
        genero = "Acción";
    }

    else if(mayor === comedia){
        genero = "Comedia";
    }

    else if(mayor === drama){
        genero = "Drama";
    }

    else if(mayor === ciencia){
        genero = "Ciencia Ficción";
    }

    else if(mayor === terror){
        genero = "Terror";
    }

    document.getElementById("resultado").innerHTML =
    "Tu género favorito es: <b>" + genero + "</b>";

    mostrarPeliculas(genero);

    }

function mostrarPeliculas(genero){

    let lista = [];

    if(genero === "Acción"){
        lista = ["Mad Max: Fury Road","John Wick","Gladiator"];
    }

    else if(genero === "Comedia"){
        lista = ["Superbad","The Mask","Son como niños"];
    }

    else if(genero === "Drama"){
        lista = ["Forrest Gump","The Pursuit of Happyness","Titanic"];
    }

    else if(genero === "Ciencia Ficción"){
        lista = ["Interstellar","Matrix","Avatar"];
    }

    else if(genero === "Terror"){
        lista = ["El Conjuro","It","La Monja"];
    }

    let html = "<h3>Películas recomendadas:</h3><ul>";

    for(let i=0;i<lista.length;i++){
        html += "<li>" + lista[i] + "</li>";
    }

    html += "</ul>";

    document.getElementById("peliculas").innerHTML = html;

}
