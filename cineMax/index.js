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
    } else if(mayor === comedia){
        genero = "Comedia";
    } else if(mayor === drama){
        genero = "Drama";
    } else if(mayor === ciencia){
        genero = "Ciencia Ficción";
    } else {
        genero = "Terror";
    }

    let historial = JSON.parse(localStorage.getItem("historialCineMax")) || [];
    historial.push(genero);
    localStorage.setItem("historialCineMax", JSON.stringify(historial));

    document.getElementById("resultado").innerHTML =
    "Tu género favorito es: <b>" + genero + "</b>";

    mostrarPeliculas(genero, historial);
}

function mostrarPeliculas(genero, historial){

    let lista = [];

    if(genero === "Acción"){
        lista = ["Mad Max: Fury Road", "John Wick", "Misión Imposible"];
    }
    else if(genero === "Comedia"){
        lista = ["The Mask", "Superbad", "Son como niños"];
    }
    else if(genero === "Drama"){
        lista = ["Forrest Gump", "Titanic", "The Pursuit of Happyness"];
    }
    else if(genero === "Ciencia Ficción"){
        lista = ["Interstellar", "Matrix", "Avatar"];
    }
    else if(genero === "Terror"){
        lista = ["El Conjuro", "It", "La Monja"];
    }

    // Regla nueva 1: recomendar contenido similar
    if(genero === "Ciencia Ficción"){
        lista.push("Serie similar: Stranger Things");
    }

    // Regla nueva 2: según historial
    if(historial.length > 1 && historial.includes("Acción")){
        lista.push("Recomendación extra: Fast & Furious");
    }

    // Popular si hay poco historial
    if(historial.length === 1){
        lista.push("Película popular: Avengers");
    }

    let html = "<h3>Películas recomendadas:</h3><ul>";

    for(let i = 0; i < lista.length; i++){
        html += "<li>" + lista[i] + "</li>";
    }

    html += "</ul>";

    document.getElementById("peliculas").innerHTML = html;
}
