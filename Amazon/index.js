function recomendarProducto(){

    let producto = document.getElementById("producto").value.toLowerCase();

    let recomendacion = "";

    if(producto === "celular"){
        recomendacion = "Audífonos";
    }

    else if(producto === "portátil" || producto === "portatil"){
        recomendacion = "Mouse";
    }

    else if(producto === "televisor"){
        recomendacion = "Barra de sonido";
    }

    else if(producto === "libro"){
        recomendacion = "Lámpara de lectura";
    }

    else if(producto === "consola"){
        recomendacion = "Control adicional";
    }

    else{
        recomendacion = "No tenemos recomendación para ese producto";
    }

    document.getElementById("resultado").innerHTML =
    "Producto recomendado: <b>" + recomendacion + "</b>";

}