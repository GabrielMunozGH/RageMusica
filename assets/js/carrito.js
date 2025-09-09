function carrito(){
    document.addEventListener("DOMContentLoaded", () => {
      const listaCarrito = document.getElementById("listaCarrito");
      const totalElemento = document.getElementById("total");
      const botones = document.querySelectorAll(".botonCarrito");

      if (botones.length > 0) {
        // Página de productos (cds.html)
        botones.forEach(boton => {
          boton.addEventListener("click", () => {
            const producto = boton.closest(".producto");
            const nombre = producto.querySelector("h3").textContent;
            const precio = producto.querySelector("p").textContent;
            const precioSumar = parseInt(precio.replace(/\$|\./g, '').replace(' CLP', ''));

            const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
            carrito.push({ nombre, precio: precioSumar });
            localStorage.setItem("carrito", JSON.stringify(carrito));

            console.log("Producto agregado:", { nombre, precio: precioSumar });
          });
        });
      } else if (listaCarrito && totalElemento) {
        // Página del carrito (carrito.html)
        const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        let total = 0;

        carrito.forEach(producto => {
          const item = document.createElement("li");
          item.textContent = `${producto.nombre} - $${producto.precio.toLocaleString()} CLP`;
          listaCarrito.appendChild(item);
          total += producto.precio;
        });

        totalElemento.textContent = `Total: $${total.toLocaleString()} CLP`;
      }
    });
}
carrito();