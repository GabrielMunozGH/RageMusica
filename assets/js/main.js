
const btnMenu = document.getElementById('btn-menu');
const nav = document.querySelector('nav');

btnMenu?.addEventListener('click', () => {
    nav.classList.toggle('mostrar-menu');
});


const formBuscar = document.getElementById('form-buscar');
const inputBuscar = document.getElementById('input-buscar');

formBuscar?.addEventListener('submit', e => {
    e.preventDefault();
    const termino = inputBuscar.value.trim();
    if (termino) {
        alert(`Buscando álbum: "${termino}"`);

    }
});

const botonesAgregar = document.querySelectorAll('.btn-agregar');
const listaCarrito = document.getElementById('lista-carrito');

botonesAgregar.forEach(boton => {
    boton.addEventListener('click', () => {
        const producto = boton.closest('.producto');
        const nombre = producto.querySelector('h3')?.textContent;
        const precio = producto.querySelector('p')?.textContent;

        if (nombre && precio && listaCarrito) {
            const item = document.createElement('li');
            item.textContent = `${nombre} - ${precio}`;
            listaCarrito.appendChild(item);
        }
    });
});
