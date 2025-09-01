const CantidadMaxima = 5;
const form = document.getElementById('formUsuario');
const lista = document.getElementById('listaProductos');

let productos = JSON.parse(localStorage.getItem('productos')) || [];
mostrarProductos();

form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (productos.length >= CantidadMaxima) {
        alert("Máximo de productos permitidos");
        return;
    }

    const nombre = document.getElementById('nombre').value.trim();
    const cantidad = parseInt(document.getElementById('cantidad').value);

    if (!nombre) {
        alert("Nombre inválido.");
        return;
    }
    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Cantidad inválida.");
        return;
    }

    productos.push({ nombre, cantidad });
    localStorage.setItem('productos', JSON.stringify(productos));
    mostrarProductos();
    form.reset();
});

function MostrarProductos() {
    lista.innerHTML = '';
    productos.forEach((producto, i) => {
        const li = document.createElement('li');
        li.textContent = `${i + 1}. ${producto.nombre} - Cantidad: ${producto.cantidad}`;
        lista.appendChild(li);
    });
}