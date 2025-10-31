//Ejercicio 1: Libro (Objeto básico + if)
function Libro(titulo, autor) {
  this.titulo = titulo;
  this.autor = autor;
  this.prestado = false;
  this.prestar = function() {
    if (this.prestado === false) {
      this.prestado = true;
      console.log(`El libro "${this.titulo}" ha sido prestado.`);
    } else {
      console.log(`Error: el libro "${this.titulo}" ya está prestado.`);
    }
  };
}
const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez");
libro1.prestar(); 
libro1.prestar(); 
