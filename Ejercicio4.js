/*Ejercicio 4: Carrito de Compras con Descuentos (manejo de estados en un objeto
usando métodos y condicionales (if/else).*/
function Carrito() {
  this.productos = [];
  this.total = 0;
  this.agregarProducto = function(nombre, precio) {
    this.productos.push({ nombre, precio });
    this.total += precio;
    console.log(`Producto agregado: ${nombre} ($${precio})`);
  };
  this.calcularDescuento = function() {
    let descuento = 0;
    if (this.total > 100) {
      descuento = this.total * 0.10;
      console.log(`Descuento del 10% aplicado: $${descuento.toFixed(2)}`);
    } else if (this.total > 50) {
      descuento = this.total * 0.05;
      console.log(`Descuento del 5% aplicado: $${descuento.toFixed(2)}`);
    } else {
      console.log("No se aplica descuento.");
    }
    let totalConDescuento = this.total - descuento;
    console.log(`Total final: $${totalConDescuento.toFixed(2)}`);
  };
}
const carrito1 = new Carrito();
carrito1.agregarProducto("Corbata", 27);
carrito1.agregarProducto("Buso", 45);
carrito1.agregarProducto("Jeans", 62);
carrito1.agregarProducto("chaqueta", 70);
carrito1.calcularDescuento();
