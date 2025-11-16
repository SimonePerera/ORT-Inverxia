/*
Jest por defecto usa el modo CommonJS (usa require()), pero usamos módulos ES (usa import/export).
Jest necesita saber que debe correr en modo ECMAScript Modules (ESM).
para que se use el entorno Node (no el de navegador),
y que no transforme los archivos (porque ya son ES modules nativos).
*/
export default {
  testEnvironment: "node",
  transform: {},
};
