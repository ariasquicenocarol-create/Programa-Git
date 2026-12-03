
// INVENTARIO INICIAL
let inventario = [
    { nombre: "Queso campesino", precio: 18000, cantidad: 50 },
    { nombre: "Queso doble crema", precio: 22000, cantidad: 40 },
    { nombre: "Queso costeño", precio: 20000, cantidad: 35 }
];

let ventas = [];

// INICIAR SESIÓN
function iniciarSesion() {
    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();

    if (usuario === "" || contrasena === "") {
        alert("Por favor, ingrese usuario y contraseña.");
        return;
    }

    document.getElementById("login").classList.add("oculto");
    document.getElementById("aplicacion").classList.remove("oculto");

    mostrarModulo("inicio");
    actualizarInventario();
    actualizarInformes();
}

// CERRAR SESIÓN
function cerrarSesion() {
    document.getElementById("aplicacion").classList.add("oculto");
    document.getElementById("login").classList.remove("oculto");
    document.getElementById("usuario").value = "";
    document.getElementById("contrasena").value = "";
}

// CAMBIAR DE MÓDULO
function mostrarModulo(nombre) {
    const modulos = document.querySelectorAll(".modulo");

    modulos.forEach(function(modulo) {
        modulo.classList.add("oculto");
    });

    document.getElementById(nombre).classList.remove("oculto");
}

// CALCULAR TOTAL DE LA VENTA
function calcularTotal() {
    const producto = document.getElementById("producto").value;
    const cantidad = Number(document.getElementById("cantidad").value);

    const seleccionado = inventario.find(function(item) {
        return item.nombre === producto;
    });

    const total = seleccionado ? seleccionado.precio * cantidad : 0;

    document.getElementById("totalVenta").textContent =
        "Total: $" + total.toLocaleString("es-CO");
}

// ACTUALIZAR INVENTARIO
function actualizarInventario() {
    const tabla = document.getElementById("tablaInventario");
    tabla.innerHTML = "";

    inventario.forEach(function(item) {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${item.nombre}</td>
            <td>$${item.precio.toLocaleString("es-CO")}</td>
            <td>${item.cantidad}</td>
        `;

        tabla.appendChild(fila);
    });
}

// REGISTRAR UNA VENTA
document.getElementById("formVenta").addEventListener("submit", function(evento) {
    evento.preventDefault();

    const cliente = document.getElementById("cliente").value.trim();
    const producto = document.getElementById("producto").value;
    const cantidad = Number(document.getElementById("cantidad").value);

    const seleccionado = inventario.find(function(item) {
        return item.nombre === producto;
    });

    if (!cliente || !Number.isInteger(cantidad) || cantidad < 1) {
        alert("Verifique los datos de la venta.");
        return;
    }

    if (!seleccionado || cantidad > seleccionado.cantidad) {
        alert("No hay suficiente inventario para esta venta.");
        return;
    }

    const total = seleccionado.precio * cantidad;

    seleccionado.cantidad -= cantidad;

    ventas.push({
        cliente: cliente,
        producto: producto,
        cantidad: cantidad,
        total: total
    });

    document.getElementById("mensajeVenta").textContent =
        "¡Venta registrada correctamente!";

    document.getElementById("formVenta").reset();
    document.getElementById("cantidad").value = 1;

    actualizarInventario();
    actualizarInformes();
    calcularTotal();
});

// ACTUALIZAR INFORMES
function actualizarInformes() {
    const totalIngresos = ventas.reduce(function(suma, venta) {
        return suma + venta.total;
    }, 0);

    const totalProductos = ventas.reduce(function(suma, venta) {
        return suma + venta.cantidad;
    }, 0);

    document.getElementById("numeroVentas").textContent = ventas.length;

    document.getElementById("ingresos").textContent =
        "$" + totalIngresos.toLocaleString("es-CO");

    document.getElementById("productosVendidos").textContent =
        totalProductos;
}

// ACTUALIZAR TOTAL AL CAMBIAR PRODUCTO O CANTIDAD
document.getElementById("producto").addEventListener("change", calcularTotal);
document.getElementById("cantidad").addEventListener("input", calcularTotal);
