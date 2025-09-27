/*buscador*/ 
const buscador = document.getElementById("buscador");
const btnBuscar = document.getElementById("btn-buscar");
const modelos = document.querySelectorAll(".modelo");

btnBuscar.addEventListener("click", function() {
  const texto = buscador.value.toLowerCase();
  modelos.forEach(modelo => {
    const contenido = modelo.innerText.toLowerCase();
    modelo.style.display = contenido.includes(texto) ? "block" : "none";
  });
});


