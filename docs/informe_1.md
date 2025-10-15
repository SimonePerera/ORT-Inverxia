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
/
```
![Raíz](/docs/assets/Captura_1.png)

```
/docs/
```
![Raíz](/docs/assets/Captura_2.png)

```
/src/
```
![Raíz](/docs/assets/Captura_3.png)
**Evidencia 2 – Ramas activas en GitHub previo a la fase de desarrollo**

![Ramas](/docs/assets/Captura_4.png)

---

## Investigación

* Métodos de investigación utilizados: entrevistas, encuestas, análisis documental, ingeniería reversa, personas de usuario, etc.
* Presentar los hallazgos clave que fundamentan el proyecto.
* Justificar por qué la investigación respalda las decisiones de requisitos.
* Mostrar que fue exhaustiva (varias fuentes, más de un método).

#### Métodos de Investigación Utilizados

Para la definición de los requisitos del proyecto se aplicó una investigación mixta, combinando métodos cualitativos y cuantitativos con el fin de obtener una visión integral de las necesidades de los usuarios y del funcionamiento de soluciones similares.

Se utilizaron los siguientes métodos:

* **Encuesta:** aplicada a potenciales usuarios para recopilar datos cuantitativos sobre hábitos, preferencias y expectativas respecto al uso del sistema.
  * [Análisis de la encuesta](assets/Resultado%20de%20encuestas%20Presentacion.pdf)
  * [Respuestas de la encuesta](/docs/assets/Respuestas%20de%20la%20encuesta.pdf)

* **Entrevista:** realizada a un usuario con conocimiento en el dominio, con el fin de obtener información cualitativa más profunda sobre sus necesidades, frustraciones y criterios de uso.

* **Análisis de GUI (Ingeniería Reversa):** se analizaron plataformas similares existentes (particularmente Binance) para identificar buenas prácticas, características valoradas y aspectos mejorables en la experiencia de usuario y en las funcionalidades principales.
  * [Análisis de GUI](assets/Análisis%20de%20GUI.pdf)

* **Análisis Documental:** consistió en la revisión de materiales existentes relevantes para el diseño y desarrollo de la plataforma. Se examinaron normativas regulatorias locales e internacionales. Además, se analizaron los términos y condiciones de diversas aplicaciones, así como las pautas de accesibilidad digital. Permitiendo identificar requerimientos de seguridad, accesibilidad y cumplimiento normativo
  * [Análisis Documental](assets/Análisis%20Documental.pdf)


#### Conclusión
La investigación permitió comprender a fondo las necesidades de los usuarios y las limitaciones de las soluciones actuales. Los hallazgos obtenidos justifican las decisiones tomadas en el diseño y desarrollo del proyecto, asegurando que la solución propuesta sea funcional, centrada en el usuario y competitiva frente a las alternativas existentes.

---


## RF & RNF (Requisitos Funcionales y No Funcionales)

El conjunto de **Requisitos Funcionales (RF)** y **Requisitos No Funcionales (RNF)** se encuentran detallados en la siguiente hoja de cálculo, diferenciados por ID, ordenados por sección y priorizados.
[RF & RNF](/docs/assets/Requerimientos%20Funcionales%20y%20No%20Funcionales.xlsx)

---

## User Stories & Use Cases

Al igual que en la sección anterior, las **User Stories (US)** y **Use Cases (UC)** fueron definidos en un archivo excel al que le corresponde un ID por hoja de cálculo.
[US & UC](/docs/assets/USE%20CASE%20-.xlsx)

---

## Modelo de Dominio

* Presentar un **Modelo Entidad-Relación (MER)** o **diagrama UML de clases**.
* Definir los conceptos principales y sus relaciones.
* Explicar brevemente cada entidad/concepto.

---

## Verificación y Validación

#### Verificación

La verificación se realizó con el objetivo de asegurar que los requerimientos funcionales y no funcionales cumplieran con las especificaciones establecidas en la etapa de análisis.

Se utilizó el documento [Checklist de requerimientos y casos de uso](/docs/assets/Checklist%20requerimientos%20y%20casos%20de%20uso.pdf) de los materiales del curso como guía para evaluar la calidad de los requerimientos y la consistencia de los casos de uso.

A través de este instrumento se verificaron los siguientes aspectos:
**Completitud:** que todos los requerimientos estuvieran correctamente definidos y priorizados.
**Verificabilidad y no ambigüedad**: que cada requerimiento tuviera una única interpretación y pudiera comprobarse mediante una revisión, demostración o prueba.
**Correctitud y consistencia:** que no existieran contradicciones entre requerimientos.
**Trazabilidad:** que cada requerimiento pudiera ser identificado de forma única y referenciado a su origen.

Durante la revisión se detectaron y corrigieron algunas descripciones ambiguas, y se ajustaron ciertas redacciones para mejorar la claridad y precisión de los requerimientos. Además, se agregaron los requerimientos referentes a las tecnologías.

#### Validación

La validación tuvo como propósito confirmar que los requerimientos definidos reflejaran correctamente las necesidades y expectativas de los futuros usuarios del sistema.

Dado que tuvimos contratiempos, la validación se llevó a cabo mediante un taller de requerimientos organizado en modalidad de llamadas virtual con compañeros de trabajo y personas de nuestro entorno interesados en la futura aplicación y las inversiones en general.

Esta sesión funcionó como un espacio colaborativo donde los participantes actuaron como stakeholders, aportando su experiencia y expectativas sobre las funcionalidades propuestas.

El taller nos permitió confirmar la adecuación general de los requerimientos y priorizar aquellos de mayor valor para los usuarios. 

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

Como grupo, consideramos que el trabajo en equipo fue en general una buena experiencia, aunque al principio nos costó bastante organizarnos. La comunicación no fue la mejor en las primeras etapas, ya que nos manejábamos casi exclusivamente por mensajes y no siempre quedaba claro quién hacía qué. Con el tiempo, fuimos encontrando una mejor forma de coordinarnos, dividiendo las tareas de manera más equilibrada y confiando en que cada integrante iba a cumplir con su parte.

Uno de los principales desafíos fue conseguir personas para realizar las entrevistas. Si bien no era una tarea complicada, requirió tiempo y coordinación, lo que nos hizo darnos cuenta de la importancia de planificar mejor y anticiparnos a los posibles obstáculos.

A medida que avanzamos, la dinámica del grupo mejoró mucho. Empezamos a trabajar de forma más ordenada y aprendimos que el trabajo asincrónico puede ser una buena opción cuando los horarios no coinciden. También valoramos la importancia de mantener una comunicación constante, aunque sea breve, para evitar malentendidos y mantenernos alineados.

En conjunto, aprendimos que la confianza y la responsabilidad compartida son claves para que un equipo funcione bien. Más allá de los problemas iniciales, logramos adaptarnos, cumplir con los objetivos y sacar aprendizajes que sin duda nos van a servir en futuros proyectos.