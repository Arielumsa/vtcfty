function ingresar() {
  var nombre;
  var respuesta;

  nombre = document.getElementById("nombre").value;
  respuesta = document.getElementById("respuesta").value;

  if (nombre == "") {
    document.getElementById("mensaje").innerHTML = "Ingrese su nombre.";

    document.getElementById("foto").src = "";
  } else if (respuesta == "") {
    document.getElementById("mensaje").innerHTML = "Seleccione una opción.";

    document.getElementById("foto").src = "";
  } else if (respuesta == "no") {
    document.getElementById("mensaje").innerHTML =
      "Gracias " +
      nombre +
      ". Usted decidió no ingresar a la sección de danzas.";

    document.getElementById("foto").src = "";
  } else {
    document.getElementById("mensaje").innerHTML =
      "Bienvenido " +
      nombre +
      ". La Morenada es una de las danzas más representativas del departamento de La Paz.";

    document.getElementById("foto").src = "../img/morenada.png";
  }
}
