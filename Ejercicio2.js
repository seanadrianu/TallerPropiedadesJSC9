//Ejercicio 2: Lista de Compras (Array + for)
function ListaCompras() {
  this.productos = [];
  this.agregar = function(producto) {
    this.productos.push(producto);
  };

  this.mostrar = function() {
    console.log("Lista de compras:");
    for (let i = 0; i < this.productos.length; i++) {
      console.log(`${i + 1}. ${this.productos[i]}`);
    }
  };
}
const lista = new ListaCompras();
lista.agregar("Manzanas");
lista.agregar("Carne");
lista.agregar("Pasta");
lista.mostrar();
