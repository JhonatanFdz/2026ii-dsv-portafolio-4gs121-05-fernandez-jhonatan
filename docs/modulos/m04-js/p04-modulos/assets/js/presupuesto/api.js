/* api.js — Acceso a los datos. Es el único módulo que sabe de dónde salen
   los servicios. No toca el DOM.
   Práctica 4 · Paso 1.2. Completa el TODO con la guía abierta. */

const URL_SERVICIOS = "data/servicios.json"; // privado del módulo

export async function obtenerServicios() {
  const respuesta = await fetch(URL_SERVICIOS);
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status} al cargar ${URL_SERVICIOS}`);
  }

  const datos = await respuesta.json();
  return Array.isArray(datos) ? datos : (datos.servicios ?? []);
}
