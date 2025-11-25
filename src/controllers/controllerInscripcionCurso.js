// src/controllers/controllerInscripcionCurso.js
import { getData, registrarInscripcion } from "../helpers/local-storage.js";

const contenedor = document.getElementById("infoCurso");
const btnConfirmar = document.getElementById("btnConfirmar");

const idCurso = getData("cursoSeleccionado");
const cursos = getData("cursos");
const cursoSeleccionado = cursos.find(c => c.id == idCurso);

if (cursoSeleccionado) {
  contenedor.innerHTML = `
    <h2>${cursoSeleccionado.nombre}</h2>
    <p><strong>Duración:</strong> ${cursoSeleccionado.duracion}</p>
    <p><strong>Descripción:</strong> ${cursoSeleccionado.descripcion}</p>
  `;
}

btnConfirmar.addEventListener("click", () => {
  registrarInscripcion(cursoSeleccionado.id);

  localStorage.removeItem("cursoSeleccionado");

  window.location.href = "./confirmacion.html";
});
