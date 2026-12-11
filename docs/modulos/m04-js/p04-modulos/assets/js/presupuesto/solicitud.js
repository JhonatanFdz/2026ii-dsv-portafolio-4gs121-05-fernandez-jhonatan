/* solicitud.js — Formulario de solicitud con validación.
   Práctica 4 · Paso 4.2. Casi todo se COPIA de tu Práctica 3. */
import * as plan from "./plan.js";
import { totalTexto, especie } from "./tabla.js";

const formSolicitud = document.querySelector("#form-solicitud");
const resumen = document.querySelector("#resumen");
const { dueno, correo, mascota, fecha } = formSolicitud.elements;
const campos = [dueno, correo, mascota, fecha];

function mensajePara(campo) {
  const v = campo.validity;
  if (v.valueMissing) return "Este dato es obligatorio.";
  if (v.typeMismatch) return "Escribe un correo válido, por ejemplo nombre@dominio.com.";
  if (v.tooShort) return `Escribe al menos ${campo.minLength} caracteres.`;
  if (v.customError) return campo.validationMessage;
  return "";
}

function mostrarError(campo) {
  const mensaje = mensajePara(campo);
  document.querySelector(`#error-${campo.id}`).textContent = mensaje;
  campo.classList.toggle("invalido", mensaje !== "");
}

function revisarFecha() {
  fecha.setCustomValidity("");
  if (fecha.value) {
    const dia = new Date(`${fecha.value}T12:00`).getDay();
    if (dia === 0) {
      fecha.setCustomValidity(
        "La clínica no atiende los domingos. Elige otro día."
      );
    }
  }
}

export function iniciarSolicitud() {
  formSolicitud.addEventListener("input", (event) => {
    if (event.target === fecha) revisarFecha();
    mostrarError(event.target);
  });

  formSolicitud.addEventListener("submit", (event) => {
    event.preventDefault();

    revisarFecha();
    campos.forEach(mostrarError);

    if (!formSolicitud.checkValidity()) {
      campos.find((c) => !c.validity.valid).focus();
      resumen.textContent = "Revisa los datos marcados.";
      return;
    }

    if (plan.listar().length === 0) {
      resumen.textContent =
        "Agrega al menos un servicio a tu plan antes de enviar la solicitud.";
      return;
    }

    const datos = Object.fromEntries(new FormData(formSolicitud));
    const solicitud = {
      ...datos,
      especie: especie(),
      servicios: plan.listar(),
      total: totalTexto(),
    };

    console.log("Solicitud enviada:", solicitud);
    resumen.textContent =
      `Gracias, ${solicitud.dueno}. Recibimos la solicitud para ${solicitud.mascota} ` +
      `(${solicitud.servicios.length} servicio(s), ${solicitud.total}) para el ${solicitud.fecha}. ` +
      `Te escribiremos a ${solicitud.correo}.`;
    formSolicitud.reset();
  });
}

export const botonEnviar = formSolicitud.querySelector("button");
