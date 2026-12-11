/* estado.js — Función fábrica para la región de estado de la carga.
   Práctica 4 · Paso 3. Completa los TODO con la guía abierta. */

export function crearEstado({ contenedor, mensaje, reintentar, controles }) {
  const listaControles = Array.isArray(controles) ? controles.filter(Boolean) : [];

  function fijarDeshabilitados(deshabilitado) {
    for (const control of listaControles) {
      control.disabled = deshabilitado;
    }
  }

  return {
    cargando(texto = "Cargando servicios…") {
      if (contenedor) contenedor.hidden = false;
      if (mensaje) mensaje.textContent = texto;
      if (reintentar) reintentar.hidden = true;
      fijarDeshabilitados(true);
    },
    listo() {
      if (contenedor) contenedor.hidden = true;
      if (reintentar) reintentar.hidden = true;
      fijarDeshabilitados(false);
    },
    error(texto) {
      if (contenedor) contenedor.hidden = false;
      if (mensaje) mensaje.textContent = texto;
      if (reintentar) reintentar.hidden = false;
      fijarDeshabilitados(true);
    },
  };
}

export function mensajeDeError(error) {
  if (error instanceof SyntaxError) {
    return "El archivo de servicios tiene un formato JSON inválido.";
  }
  if (error instanceof TypeError) {
    return "No se pudo conectar para cargar los servicios. Revisa la conexión o el servidor.";
  }
  return error?.message || "No se pudieron cargar los servicios desde data/servicios.json.";
}
