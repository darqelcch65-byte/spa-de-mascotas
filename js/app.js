// Array de los productos de la tienda
const productos = [
    { 
        id: 1, 
        nombre: "Shampoo Perro", 
        precio: 15, 
        img: "imagenes/descarga (4).jpg" 
    },
    { 
        id: 2, 
        nombre: "Juguete Hueso", 
        precio: 8, 
        img: "imagenes/descarga (5).jpg" 
    },
    { 
        id: 3, 
        nombre: "Correa Paseo", 
        precio: 12, 
        img: "imagenes/descarga (6).jpg" 
    },
    { 
        id: 4, 
        nombre: "Comida 1kg", 
        precio: 20, 
        img: "imagenes/descarga (7).jpg" 
    },
    {
        id: 5,
        nombre: "Cama Mascota",
        precio: 30,
        img: "imagenes/descarga (8).jpg"
    },
    {
        id: 6,
        nombre: "Cepillo Pelo",
        precio: 10,
        img: "imagenes/descarga (9).jpg"
    },
];

// Variable para guardar lo que el usuario compra
let carrito = [];

// Esta función oculta todas las secciones y muestra solo la que queremos ver
function cambiarSeccion(idSeccion) {
    // 1. Ocultar todas
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(seccion => {
        seccion.classList.add('oculta');
        seccion.classList.remove('activa');
    });

    // 2. Mostrar la elegida
    const seccionActiva = document.getElementById(idSeccion);
    seccionActiva.classList.remove('oculta');
    seccionActiva.classList.add('activa');
}

// Cargar los productos en el HTML de la tienda
function cargarTienda() {
    const contenedor = document.getElementById('lista-productos');
    contenedor.innerHTML = ''; // Limpiar el contenedor al cargar la pagina

    // Recorre el array de productos
    productos.forEach(producto => {
        const div = document.createElement('div');
        div.classList.add('tarjeta');
        div.innerHTML = `
            <img src="${producto.img}" alt="${producto.nombre}">
            <h3>${producto.nombre}</h3>
            <p>Precio: $${producto.precio}</p>
            <button class="btn-primary" onclick="agregarAlCarrito(${producto.id})">Agregar</button>
        `;
        contenedor.appendChild(div);
    });
}

// Función para agregar productos al carrito
function agregarAlCarrito(id) {
    // Busca el producto en el array 
    const productoEncontrado = productos.find(p => p.id === id);
    
    // Lo metemos al array del carrito
    carrito.push(productoEncontrado);
    
    // Aviso al usuario
    alert("Producto agregado: " + productoEncontrado.nombre);
    
    // Actualizamos el contador 
    actualizarCarritoVisual();
}

// Función para actualizar el contador y la lista del modal
function actualizarCarritoVisual() {
    // Actualizar el numerito rojo del carrito
    const contadores = document.querySelectorAll('.contador-carrito');
    contadores.forEach(span => {
        span.innerText = carrito.length;
    });
    
    // Actualizar la lista dentro del modal
    const lista = document.getElementById('items-carrito');
    lista.innerHTML = ''; // Borrar lista anterior
    
    let total = 0;

    carrito.forEach(item => {
        const li = document.createElement('li');
        li.innerText = `${item.nombre} - $${item.precio}`;
        lista.appendChild(li);
        total = total + item.precio; // Sumar al total
    });

    // Muestra el total
    document.getElementById('total-pagar').innerText = total;
}

// Función para el botón de WhatsApp
function enviarPedido() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    // Armar el mensaje
    let mensaje = "Hola, quiero pedir estos productos:%0A";
    let total = 0;
    
    carrito.forEach(item => {
        mensaje += `- ${item.nombre} ($${item.precio})%0A`;
        total += item.precio;
    });

    mensaje += `%0ATotal a Pagar: $${total}`;

    // Abre WhatsApp con el mensaje
    window.open(`https://wa.me/59173016473?text=${mensaje}`, '_blank');
}

// Formulario de citas
document.getElementById('form-cita').addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que se recargue la página
    
    const cliente = document.getElementById('cliente').value;
    const mascota = document.getElementById('mascota').value;
    const servicio = document.getElementById('servicio').value;
    const estilista = document.getElementById('estilista').value;
    const fecha = document.getElementById('fecha').value;

    alert(`Gracias ${cliente}, tu cita para ${mascota} (${servicio}) con ${estilista} ha sido registrada para el ${fecha}.`);
    
    // Limpiar formulario
    this.reset();
});

// Al cargar la página, muestramos los productos
window.onload = function() {
    cargarTienda();
};