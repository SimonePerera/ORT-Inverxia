# Informe Académico 1

## Repositorio Git

El repositorio del proyecto se organizó siguiendo buenas prácticas de desarrollo colaborativo con Git.
La estructura principal se definió para separar el código fuente, la documentación y los recursos asociados, facilitando el trabajo en equipo y el versionado de cada componente.

**Estructura general del repositorio:**

```
proyecto-n3a-guldenstern-gonzatto-perera/
├─ src/                 → Código fuente de la aplicación
│  ├─ domain/           → Lógica de negocio principal y sus respectivos tests.
│  └─ interface/        → Componentes de la interfaz de usuario y la lógica de presentación.   
├─ docs/                → Documentación del proyecto
│  └─ assets/           → Material complementario a la documentación (Diagramas, PDF, capturas y otros anexos)
├─ package.json         → Archivo de configuración de npm, que gestiona dependencias y scripts.
├─ eslint.config.js     → Configuración de ESLint para mantener un código limpio y consistente.
└─README.md             → Descripción general del proyecto

```

Esta organización permite que cada integrante del equipo trabaje de forma independiente en su módulo, manteniendo la documentación y el código sincronizados en el mismo repositorio.

---

#### Estrategia de branches

Adoptamos una estrategia basada en **Git Flow**, adaptada al tamaño del equipo.
Las ramas principales y secundarias se utilizan de la siguiente manera:

| Rama | Descripción |
| ---- | ----------- |
| `main` | Contiene el código estable y las versiones finales del proyecto. Solo se fusiona código probado desde `dev`.                                   |
| `dev` | Rama de integración donde se combinan las funcionalidades antes de una entrega.                                                                    |
| `feature/<nombre>` | Ramas temporales creadas a partir de `dev` para el desarrollo de nuevas funcionalidades. Ejemplo: `feature/login`, `feature/registro-usuario`. |
| `fix/<nombre>`     | Ramas destinadas a la corrección de errores puntuales.                                                   |
| `docs/<nombre>`    | Ramas creadas para actualizar o mejorar documentación sin interferir con el código.                                                                |

**Flujo de trabajo resumido:**

1. Cada integrante crea una rama `feature/...` a partir de `dev`.
2. Al finalizar su tarea, hace un commit y push al repositorio remoto.
3. Se crea un Pull Request hacia `dev`.
4. Otro miembro del equipo revisa y aprueba el PR antes del merge.
5. Luego de realizar revisiones, `dev` se fusiona con `main` para generar una versión estable.

---

#### Pautas de *commits*

Para mantener un historial claro y legible, adoptamos la convención **Conventional Commits**, que facilita entender el propósito de cada cambio.

**Formato general:**

```
<tipo>(<área opcional>): <mensaje descriptivo>
```

**Tipos utilizados:**

| Tipo        | Significado                                  |
| ----------- | -------------------------------------------- |
| `feat:`     | Nueva funcionalidad agregada                 |
| `fix:`      | Corrección de errores                        |
| `docs:`     | Cambios en documentación                     |
| `style:`    | Cambios de formato o estilo de código        |
| `refactor:` | Mejora del código sin alterar comportamiento |
| `test:`     | Adición o modificación de pruebas            |
| `chore:`    | Tareas menores o de mantenimiento            |

**Ejemplos:**

```
feat(login): agregar validación de credenciales
docs: actualizar diagrama UML en documentación
```

---

#### README del proyecto

Este archivo permite que cualquier usuario o colaborador comprenda rápidamente el propósito del proyecto y cómo ponerlo en marcha.

El archivo `README.md` contiene:

* **Título y descripción general** del proyecto.
* **Objetivos principales** del sistema.
* **Integrantes del equipo.**
* **Instrucciones de instalación y ejecución**, incluyendo dependencias y pasos para configurar el entorno.
* **Estructura del repositorio** y explicación de carpetas principales.

---

#### Evidencia del repositorio

A continuación se presentan capturas de la estructura del repositorio y las ramas utilizadas:

**Evidencia 1 – Estructura de carpetas:**

```
Capturas de Git
```

**Evidencia 2 – Ramas activas en GitHub:**

```
Captura de las Ramas
```




---

## Investigación

* Métodos de investigación utilizados: entrevistas, encuestas, análisis documental, ingeniería reversa, personas de usuario, etc.
* Presentar los hallazgos clave que fundamentan el proyecto.
* Justificar por qué la investigación respalda las decisiones de requisitos.
* Mostrar que fue exhaustiva (varias fuentes, más de un método).

---


## RF & RNF (Requisitos Funcionales y No Funcionales)

* Listar claramente los **Requisitos Funcionales (RF)**: qué debe hacer el sistema.
* Listar los **Requisitos No Funcionales (RNF)**: calidad, seguridad, rendimiento, usabilidad, restricciones de dominio, etc.
* Priorizar los requisitos (ej: MoSCoW, numeración).
* Asegurarse de que estén completos y sin ambigüedad.

---

## User Stories & Use Cases

* **User Stories (US):** Definidas con el formato *Como \[actor] quiero \[acción] para \[beneficio]*.
* Incluir criterios **INVEST** (independientes, negociables, valiosos, estimables, pequeños, testeables).
* Priorizar las US.
* **Use Cases (UC):** Diagramas o descripciones con actores, escenarios principales y alternativos.

---

## Modelo de Dominio

* Presentar un **Modelo Entidad-Relación (MER)** o **diagrama UML de clases**.
* Definir los conceptos principales y sus relaciones.
* Explicar brevemente cada entidad/concepto.

---

## Verificación y Validación

* **Verificación:** describir cómo comprobaron que los RF/RNF cumplen con lo especificado (revisiones, checklist, trazabilidad).
* **Validación:** actividades con usuarios (feedback de encuestas, entrevistas, prototipos).
* Mostrar resultados obtenidos y cómo influyeron en futuras mejoras al proyecto.

---

## Descripción del Trabajo Individual

* Detallar el trabajo de cada integrante:

  * Fechas
  * Actividades realizadas
  * Participantes
  * Cantidad de horas invertidas
* Incluir un cuadro o tabla con el resumen por persona (horas totales, tareas clave).

---

## Reflexión

* Reflexionar como equipo sobre:

  * Dinámica de trabajo y comunicación.
  * Dificultades y desafíos encontrados.
  * Qué funcionó bien y qué no.
  * Lecciones aprendidas hasta ahora.
* Mantener un tono crítico y constructivo, no sólo descriptivo.

