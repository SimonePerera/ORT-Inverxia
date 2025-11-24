/*
Jest por defecto usa el modo CommonJS (usa require()), pero usamos módulos ES (usa import/export).
Jest necesita saber que debe correr en modo ECMAScript Modules (ESM).
para que se use el entorno Node (no el de navegador),
y que no transforme los archivos (porque ya son ES modules nativos).
*/
/* 
Configuración de Jest para proyectos con ES Modules.
Evita duplicados en cobertura y normaliza rutas de imports.
*/
export default {
  testEnvironment: "node",
  transform: {},

  // Activa cobertura
  collectCoverage: true,
  collectCoverageFrom: [
    "src/domain/entities/**/*.js", // solo medimos entidades
    "src/domain/services/**/*.js", // si querés incluir servicios
  ],

  // Normaliza rutas para evitar duplicados
  moduleNameMapper: {
    "^entities/(.*)$": "<rootDir>/src/domain/entities/$1",
    "^services/(.*)$": "<rootDir>/src/domain/services/$1",
  },

  // Limpia mocks entre tests
  clearMocks: true,
};
