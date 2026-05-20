const contenedor = document.getElementById("productos-container");
const carritoContainer = document.getElementById("carrito-container");
const mensaje = document.getElementById("mensaje-compra");

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

fetch("productos.json")
.then(res => res.json())
.then(data => {

    data.forEach(p => {

        const card = document.createElement("div");
        card.classList.add("card");

       card.innerHTML = `
    <img src="${p.imagen}" alt="${p.nombre}">

    <div class="card-content">

        <h2>${p.nombre}</h2>

        <p class="categoria">${p.categoria}</p>

        <p class="precio">₡${p.precio}</p>

        <p class="descripcion">${p.descripcion}</p>

        <p class="beneficios">
            <strong>Beneficios:</strong> ${p.beneficios}
        </p>

        <button>Comprar</button>

    </div>
`;

        card.querySelector("button").addEventListener("click", () => {

            carrito.push(p);
            localStorage.setItem("carrito", JSON.stringify(carrito));

            mostrarMensaje(" Producto agregado al carrito", "#00ff88");

            renderCarrito();

        });

        contenedor.appendChild(card);

    });

});



function renderCarrito(){

    if(!carritoContainer) return;

    carritoContainer.innerHTML = "";

    carrito.forEach((p,i)=>{

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <img src="${p.imagen}">
            <div class="card-content">
                <h2>${p.nombre}</h2>
                <p>₡${p.precio}</p>
                <button onclick="eliminar(${i})">Eliminar</button>
            </div>
        `;

        carritoContainer.appendChild(card);

    });

}



function eliminar(i){

    carrito.splice(i,1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    renderCarrito();

    mostrarMensaje("Producto eliminado", "#ff4d4d");

}



function comprarTodo(){

    if(carrito.length === 0){

        mostrarMensaje("Tu carrito está vacío", "#ff4d4d");

        return;

    }

    carrito = [];

    localStorage.removeItem("carrito");

    renderCarrito();

    mostrarMensaje("✔ Compra realizada con éxito", "#00ff88");

}



function mostrarMensaje(texto, color){

    if(!mensaje) return;

    mensaje.innerText = texto;
    mensaje.style.color = color;

    mensaje.style.opacity = "1";

    setTimeout(()=>{

        mensaje.style.opacity = "0";

    }, 2500);

}

renderCarrito();