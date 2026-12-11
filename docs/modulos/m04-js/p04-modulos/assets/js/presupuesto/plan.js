/* plan.js — Estado del plan: patrón módulo y Singleton.
   Práctica 4 · Paso 2. Completa los TODO con la guía abierta. */

const codigos = [];   // privado: los códigos elegidos, sin repetir
const oyentes = [];   // funciones a las que se avisa cuando el plan cambia

function avisar() {
  for (const oyente of oyentes) {
    oyente(listar());
  }
}

export function agregar(codigo) {
  if (!codigo || codigos.includes(codigo)) return;
  codigos.push(codigo);
  avisar();
}

export function quitar(codigo) {
  const indice = codigos.indexOf(codigo);
  if (indice === -1) return;
  codigos.splice(indice, 1);
  avisar();
}

export function contiene(codigo) {
  return codigos.includes(codigo);
}

export function listar() {
  return [...codigos];
}

export function alCambiar(funcion) {
  if (typeof funcion === "function") {
    oyentes.push(funcion);
  }
}
