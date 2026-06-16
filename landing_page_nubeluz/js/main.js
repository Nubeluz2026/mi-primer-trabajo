document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("header").innerHTML = crearHeader(empresa, menu);
    document.getElementById("empresa").innerHTML = crearEmpresa(empresa);
    document.getElementById("servicios").innerHTML = crearTarjetas("Servicios", servicios);
    document.getElementById("productos").innerHTML = crearProductos(productos);
    document.getElementById("gestion").innerHTML = crearGestion(gestionDatos);
    document.getElementById("contacto").innerHTML = crearContacto(empresa);
    document.getElementById("footer").innerHTML = crearFooter();
});
