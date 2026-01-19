// La idea es un agregado de mercaderia en una tienda donde al final me da el resumen de todo lo ingresado


const productos = [];
const cantidades = [];

// Agrega producto o suma cantidad si ya existe
function agregarProducto(nombre, cantidad) {
  let encontrado = false;

  for (let i = 0; i < productos.length; i++) {
    if (productos[i] === nombre) {
      cantidades[i] += cantidad;
      encontrado = true;
    }
  }

  if (encontrado === false) {
    productos.push(nombre);
    cantidades.push(cantidad);
  }
}


// Genera el resumen del stock
function generarResumen() {
  let resumen = "Resumen de mercadería recibida:\n";

  for (let i = 0; i < productos.length; i++) {
    resumen += `- ${productos[i]}: ${cantidades[i]} unidades\n`;
  }

  return resumen;
}

// Programa principal
let nombreProducto = prompt(
  "Ingresá el nombre del producto\nEscribí 'salir' para terminar"
);

while (nombreProducto !== "salir") {
  let cantidadProducto = Number(
    prompt(`Ingresá la cantidad recibida de ${nombreProducto}`)
  );

  if (cantidadProducto > 0) {
    agregarProducto(nombreProducto, cantidadProducto);
    alert("Producto registrado correctamente");
  } else {
    alert("Cantidad inválida. Debe ser mayor a 0");
  }

  nombreProducto = prompt(
    "Ingresá el nombre del producto\nEscribí 'salir' para terminar"
  );
}

// Mostrar resultado
if (productos.length > 0) {
  const resumenFinal = generarResumen();
  alert(resumenFinal);
  console.log(resumenFinal);
} else {
  alert("No se registró ningún producto");
}
