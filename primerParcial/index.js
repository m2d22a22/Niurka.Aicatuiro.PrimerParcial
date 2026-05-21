let hamburguesas = [
    {'id': 1, 'nombre': 'Armonia', 'precio': 12000, 'descripcion': 'Doble medallón de carne, queso cheddar, queso roquefort, huevo frito y pan con queso gratinado.', 'img': '/assets/hamburguesas/burga-1.jpg'},
    {'id': 2, 'nombre': 'Doble batalla', 'precio': 15000, 'descripcion': 'Doble medallón de carne, doble queso cheddar, doble beacon, cebolla caramelizada y pan con semillas de sésamo.', 'img': '/assets/hamburguesas/burga-2.jpg'},
    {'id': 3, 'nombre': 'Clásica Law', 'precio': 9000, 'descripcion': 'Medallón de carne, queso cheddar, panceta, cebolla crispy, salsa barbacoa, tomate, lechuga y pan con semillas de sésamo.', 'img': '/assets/hamburguesas/burga-3.jpg'},
    {'id': 4, 'nombre': 'Exotically', 'precio': 16500, 'descripcion': 'Medallón de carne, doble queso roquefort, rúcula, cebolla caramelizada, tomate, hongo portobello salteado y pan brioche con semillas.', 'img': '/assets/hamburguesas/burga-4.jpg'},
    {'id': 5, 'nombre': 'La Bestia', 'precio': 19000, 'descripcion': 'Quíntuple medallón de carne, 5 capas de cheddar, panceta en cada piso, cheddar en cada piso, queso especial derretido y pan con queso gratinado.', 'img': '/assets/hamburguesas/burga-5.jpg'},
    {'id': 6, 'nombre': 'Nuggy Chop', 'precio': 14500, 'descripcion': 'Doble medallón de carne, doble queso cheddar, doble panceta, cebolla caramelizada, Nuggets de muzzarella y pan con queso gratinado.', 'img': '/assets/hamburguesas/burga-6.jpg'},
]

let bebidas = [
     {'id': 7, 'nombre': 'Agua sin gas (1L)', 'precio': 2000, 'descripcion': 'Botella 1 litro agua Villavicencio sin gas.', 'img': '/assets/bebidas/agua-con-gas.png'},
    {'id': 8, 'nombre': 'Agua con gas (1L)', 'precio': 1500, 'descripcion': 'Botella 1 litro agua Saldan con gas.', 'img': '/assets/bebidas/agua-sin-gas.png'},
    {'id': 9, 'nombre': 'Aquarius Manzana (3L)', 'precio': 5500, 'descripcion': 'Botella 3 litros agua saborizada Aquarius de manzana.', 'img': '/assets/bebidas/aquarius-manzana.png'},
    {'id': 10, 'nombre': 'Aquarius Pomelo (3L)', 'precio': 5500, 'descripcion': 'Botella 3 litros agua saborizada Aquarius de pomelo.', 'img': '/assets/bebidas/aquarius-pomelo.png'},
    {'id': 11, 'nombre': 'Aquarius Naranja (3L)', 'precio': 5500, 'descripcion': 'Botella 3 litros agua saborizada Aquarius de naranja.', 'img': '/assets/bebidas/aquarius-naranja.png'},
    {'id': 12, 'nombre': 'Coca-Cola (1.5L)', 'precio': 4500, 'descripcion': 'Botella 1.5 litros de Coca-Cola.', 'img': '/assets/bebidas/coca-cola.png'},
    {'id': 13, 'nombre': 'Sprite (1.5L)', 'precio': 4500, 'descripcion': 'Botella 1.5 litros de Sprite.', 'img': '/assets/bebidas/sprite.png'},
]

let tragos = [
    {'id': 14, 'nombre': 'Campari', 'precio': 6000, 'descripcion': 'Vaso de Campari y jugo de naranja.', 'img': '/assets/tragos/campari.png'},
    {'id': 15, 'nombre': 'Fernet', 'precio': 7000, 'descripcion': 'Vaso de Coca-Cola y Fernet.', 'img': '/assets/tragos/fernet.png'},
    {'id': 16, 'nombre': 'Gancia', 'precio': 6000, 'descripcion': 'Vaso de Gancia y Sprite.', 'img': '/assets/tragos/gancia.png'},
    {'id': 17, 'nombre': 'Ron Havana Club', 'precio': 9000, 'descripcion': 'Vaso de Ron y Coca-Cola.', 'img': '/assets/tragos/ron.png'},
    {'id': 18, 'nombre': 'Daiquiri', 'precio': 7000, 'descripcion': 'Vaso de Daiquiri.', 'img': '/assets/tragos/daiquiri.png'},
]

/* 2-a) Crear dinámicamente los productos en el HTML(Hamburguesas, Bebidas, Tragos) 
desde JavaScript con una función llamada mostrarProductos.  */
let listadoHamburguesas = document.getElementById("listado-hamburguesa");
let listadoBebidas = document.getElementById("listado-bebidas");
let listadoTragos = document.getElementById("listado-bebidas");

function mostrarProductos(){
    hamburguesas.forEach(hamburgesa => { 
        listadoHamburguesas.innerHTML += `
        <li class="li-hamburguesa">
                    <img class="img-producto" src="${hamburgesa.imagen}" alt="">
                    
                    <div>
                        <h3 class="nombre-producto"> ${hamburgesa.nombre} </h3>
                        <p class="precio-producto"> ${hamburgesa.precio} </p>
                        <p class="descripcion-producto"> ${hamburgesa.descripcion} </p>
                    
                    </div>
                
                    <button class="btn-sumar-a-carrito" onclick="sumarAlCarrito(${hamburgesa.id})"> + </button>
                    <button class="btn-restar-a-carrito" onclick="restarDelCarrito(${hamburgesa.id})"> - </button>
                </li>`
    });

    bebidas.forEach(bebida => { 
        listadoBebidas.innerHTML +=` 
        <li class="li-bebida">
            <img class="img-producto" src="${bebida.imagen}" alt="">
                    
            <div>
                <h3 class="nombre-producto"> ${bebida.nombre} </h3>
                <p class="precio-producto"> ${bebida.precio} </p>
                <p class="descripcion-producto"> ${bebida.descripcion} </p>
                
            </div>
                
            <button class="btn-sumar-a-carrito" onclick="sumarAlCarrito(${bebida.id})"> + </button>
            <button class="btn-restar-a-carrito" onclick="restarDelCarrito(${bebida.id})"> - </button>
        </li>
        `
    });

    tragos.forEach(trago => {
        listadoTragos.innerHTML += ` 
        <li class="li-tragos">
            <img class="img-producto" src="${trago.imagen}" alt="">
                    
            <div>
                <h3 class="nombre-producto"> ${trago.nombre} </h3>
                <p class="precio-producto"> ${trago.precio} </p>
                <p class="descripcion-producto"> ${trago.descripcion} </p>
                
            </div>
                
            <button class="btn-sumar-a-carrito" onclick="sumarAlCarrito(${trago.id})"> + </button>
            <button class="btn-restar-a-carrito" onclick="restarDelCarrito(${trago.id})"> - </button>
        </li>`
    });

};

    

mostrarProductos()

/* Lograr que en el INICIO al tocar el botón "+" sobre un producto se guarde en 
LocalStorage dentro de un listado (array). 

Considerar que, si no existía el producto previamente, se deberá agregar y 
comenzando su cantidad en 1

Considerar que, si existía previamente el producto, solo se deberá aumentar el 
campo "cantidad" del producto en 1. 
*/
let productos = [] ;

hamburguesas.forEach(hamburguesa => {
    productos.push(hamburguesa);
});

bebidas.forEach(bebida => {
    productos.push(bebida);
});

tragos.forEach(trago => {
    productos.push(trago);
});

function sumarAlCarrito(idProducto) {
    let carrito = JSON.parse(localStorage.getItem("carrito"));
    let productoExistente = carrito.find(producto => producto.id === idProducto);

    if(carrito === null){
        carrito=[];
    }

    

    if(productoExistente){
        productoExistente.cantidad++;
    }else{

        let productoOriginal = productos.find(producto => producto.id === idProducto);
        productoOriginal.cantidad = 1;
        carrito.push(productoOriginal);
    }

    console.log(carrito);
    localStorage.setItem("carrito",JSON.stringify(carrito));

    let productoAgregado = productos.find(producto => producto.id === idProducto);
    alert(`una :${productoAgregado.nombre} fue agregado al carrito`);
}

function restarDelCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito"));
    let productoExistente = carrito.find(producto => producto.id === idProducto);

    if (carrito == null || carrito.length == 0){
        alert("no hay ningun producto en el carrito");
        return;
    }

    if(!productoExistente){
        let productoOriginal = productos.find(producto => producto.id === idProducto);
        alert(`no hay ${productoOriginal.nombre} en el carrito`);
    }
}


