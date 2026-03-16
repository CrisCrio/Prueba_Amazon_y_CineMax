function recomendarProducto(){

    let producto = document.getElementById("producto").value.toLowerCase().trim();
    let recomendacion = "";

    // Historial simple de compras
    let historial = JSON.parse(localStorage.getItem("historialAmazon")) || [];
    historial.push(producto);
    localStorage.setItem("historialAmazon", JSON.stringify(historial));

    if(producto === "celular"){
        recomendacion = "Audífonos inalámbricos (producto similar y complementario)";
    }

    else if(producto === "portátil" || producto === "portatil"){
        recomendacion = "Mouse ergonómico";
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

    // Nueva regla 1: categoría gamer
    else if(producto === "videojuegos"){
        recomendacion = "Accesorios gamer";
    }

    // Nueva regla 2: categoría lectura especializada
    else if(producto === "libro ciencia ficción"){
        recomendacion = "Películas de ciencia ficción";
    }

    // Recomendación según historial
    else if(historial.length > 1 && historial.includes("celular")){
        recomendacion = "Cargador portátil, porque antes compraste un celular";
    }

    // Recomendación popular si no hay coincidencia
    else{
        recomendacion = "Producto popular: Parlante Bluetooth";
    }

    document.getElementById("resultado").innerHTML =
    "Producto recomendado: <b>" + recomendacion + "</b>";
}
