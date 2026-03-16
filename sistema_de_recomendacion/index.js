
function recomendar(){

    let nombre = document.getElementById("nombre").value;
    let opcion = document.getElementById("opcion").value;

    let recomendacion = "";

    if(opcion === "accion"){
        recomendacion = "Te recomendamos la película: Mad Max";
    }

    else if(opcion === "comedia"){
        recomendacion = "Te recomendamos la película: The Mask";
    }

    else if(opcion === "drama"){
        recomendacion = "Te recomendamos la película: Forrest Gump";
    }

    else if(opcion === "ciencia"){
        recomendacion = "Te recomendamos la película: Interstellar";
    }

    else if(opcion === "terror"){
        recomendacion = "Te recomendamos la película: El Conjuro";
    }

    else if(opcion === "celular"){
        recomendacion = "Te recomendamos comprar también: Audífonos";
    }

    else if(opcion === "portatil"){
        recomendacion = "Te recomendamos comprar también: Mouse";
    }

    else if(opcion === "televisor"){
        recomendacion = "Te recomendamos comprar también: Barra de sonido";
    }

    else if(opcion === "libro"){
        recomendacion = "Te recomendamos comprar también: Lámpara de lectura";
    }

    else if(opcion === "consola"){
        recomendacion = "Te recomendamos comprar también: Control adicional";
    }

    document.getElementById("resultado").innerHTML =
    "Hola <b>" + nombre + "</b>, " + recomendacion;

}