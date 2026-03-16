function recomendar(){

    let nombre = document.getElementById("nombre").value;
    let opcion = document.getElementById("opcion").value;

    let recomendacion = "";

    let historial = JSON.parse(localStorage.getItem("historialSistema")) || [];
    historial.push(opcion);
    localStorage.setItem("historialSistema", JSON.stringify(historial));

    if(opcion === "accion"){
        recomendacion = "Te recomendamos: Mad Max y John Wick";
    }
    else if(opcion === "comedia"){
        recomendacion = "Te recomendamos: The Mask";
    }
    else if(opcion === "drama"){
        recomendacion = "Te recomendamos: Forrest Gump";
    }
    else if(opcion === "ciencia"){
        recomendacion = "Te recomendamos: Interstellar";
    }
    else if(opcion === "terror"){
        recomendacion = "Te recomendamos: El Conjuro";
    }
    else if(opcion === "celular"){
        recomendacion = "Te recomendamos comprar también: Audífonos inalámbricos";
    }
    else if(opcion === "portatil"){
        recomendacion = "Te recomendamos comprar también: Mouse ergonómico";
    }
    else if(opcion === "televisor"){
        recomendacion = "Te recomendamos comprar también: Barra de sonido";
    }

    // Regla nueva 1: categoría gamer
    else if(opcion === "videojuegos"){
        recomendacion = "Te recomendamos accesorios gamer";
    }

    // Regla nueva 2: producto relacionado
    else if(opcion === "libro-ciencia"){
        recomendacion = "Te recomendamos películas de ciencia ficción";
    }

    // Historial de compras o gustos
    else if(historial.includes("celular")){
        recomendacion = "Como antes elegiste celular, sugerimos cargador portátil";
    }

    // Producto popular
    else{
        recomendacion = "Recomendación popular: Smartwatch";
    }

    document.getElementById("resultado").innerHTML =
    "Hola <b>" + nombre + "</b>, " + recomendacion;
}
