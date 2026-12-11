/* main.js — Punto de entrada del presupuesto (Práctica 4).
   Solo importa, conecta y arranca: no contiene lógica propia.
   Paso 5. Completa los TODO con la guía abierta. */

import { obtenerServicios } from "./api.js";
import { crearEstado, mensajeDeError } from "./estado.js";
import { usarServicios, iniciarTabla, pintarPlan } from "./tabla.js";
import { iniciarSolicitud, botonEnviar } from "./solicitud.js";

const btnReintentar = document.querySelector("#btn-reintentar");

const estado = crearEstado({
  contenedor: document.querySelector("#estado-carga"),
  mensaje: document.querySelector("#mensaje-carga"),
  reintentar: btnReintentar,
  controles: [
    document.querySelector("#filtro-categoria"),
    document.querySelector("#filtro-especie"),
    document.querySelector("#buscar"),
    botonEnviar,
  ],
});

async function cargarServicios() {
  estado.cargando("Cargando servicios…");
  try {
    const lista = await obtenerServicios();
    usarServicios(lista);
    estado.listo();
  } catch (error) {
    console.error("Error cargando servicios:", error);
    estado.error(mensajeDeError(error));
  }
}

if (btnReintentar) {
  btnReintentar.addEventListener("click", cargarServicios);
}

iniciarTabla();
iniciarSolicitud();
pintarPlan();
cargarServicios();
