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

| Rama               | Descripción                                                                                                                                    |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `main`             | Contiene el código estable y las versiones finales del proyecto. Solo se fusiona código probado desde `dev`.                                   |
| `dev`              | Rama de integración donde se combinan las funcionalidades antes de una entrega.                                                                |
| `feature/<nombre>` | Ramas temporales creadas a partir de `dev` para el desarrollo de nuevas funcionalidades. Ejemplo: `feature/login`, `feature/registro-usuario`. |
| `fix/<nombre>`     | Ramas destinadas a la corrección de errores puntuales.                                                                                         |
| `docs/<nombre>`    | Ramas creadas para actualizar o mejorar documentación sin interferir con el código.                                                            |

**Flujo de trabajo resumido:**

1. Cada integrante crea una rama `feature/...` a partir de `dev`.
2. Al finalizar su tarea, hace un commit y push al repositorio remoto.
3. Se crea un Pull Request hacia `dev`.
4. Otro miembro del equipo revisa y aprueba el PR antes del merge.
5. Luego de realizar revisiones, `dev` se fusiona con `main` para generar una versión estable.

---

#### Pautas de _commits_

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

- **Título y descripción general** del proyecto.
- **Objetivos principales** del sistema.
- **Integrantes del equipo.**
- **Instrucciones de instalación y ejecución**, incluyendo dependencias y pasos para configurar el entorno.
- **Estructura del repositorio** y explicación de carpetas principales.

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

#### Métodos de Investigación Utilizados

Para la definición de los requisitos del proyecto se aplicó una investigación mixta, combinando métodos cualitativos y cuantitativos con el fin de obtener una visión integral de las necesidades de los usuarios y del funcionamiento de soluciones similares.

Se utilizaron los siguientes métodos:

- **Encuesta:** aplicada a potenciales usuarios para recopilar datos cuantitativos sobre hábitos, preferencias y expectativas respecto al uso del sistema.
  - [Análisis de la encuesta](assets/Resultado%20de%20encuestas%20Presentacion.pdf)
  - [Respuestas de la encuesta](/docs/assets/Resultados%20de%20la%20encuesta.pdf)

- **Entrevista:** realizada a un usuario con conocimiento en el dominio, con el fin de obtener información cualitativa más profunda sobre sus necesidades, frustraciones y criterios de uso.
  - [Transcripcion Entrevista Nicolas Weisz](assets/Entrevista%20a%20Nicolas%20Weisz.pdf)
  - [Resumen entrevista Nicolas Weisz](assets/Resumen%20de%20entrevista%20a%20Nicolas%20Weisz.pdf)

- **Segunda Entrevista:** realizada a un usuario con conocimiento en el area de la contaduria y trabajo con clientes, con el fin de obtener de su experiecia directa con usuarios información cualitativa más profunda sobre las necesidades, frustraciones y criterios de uso de las personas con poco o ningun conocimento en inversiones .
  - [Transcripcion Entrevista a Contador](assets/Entrevista%20a%20Valentin%20Aranda.pdf)
  - [Resumen entrevista con Contador](assets/Resumen%20de%20Entrevista%20a%20Valentin%20Aranda.pdf)

- **Análisis de GUI (Ingeniería Reversa):** se analizaron plataformas similares existentes (particularmente Binance) para identificar buenas prácticas, características valoradas y aspectos mejorables en la experiencia de usuario y en las funcionalidades principales.
  - [Análisis de GUI](assets/Análisis%20de%20GUI.pdf)

- **Análisis Documental:** consistió en la revisión de materiales existentes relevantes para el diseño y desarrollo de la plataforma. Se examinaron normativas regulatorias locales e internacionales. Además, se analizaron los términos y condiciones de diversas aplicaciones, así como las pautas de accesibilidad digital. Permitiendo identificar requerimientos de seguridad, accesibilidad y cumplimiento normativo
  - [Análisis Documental](assets/Análisis%20Documental.pdf)

#### Conclusión

La investigación permitió comprender a fondo las necesidades de los usuarios y las limitaciones de las soluciones actuales. Los hallazgos obtenidos justifican las decisiones tomadas en el diseño y desarrollo del proyecto, asegurando que la solución propuesta sea funcional, centrada en el usuario y competitiva frente a las alternativas existentes.

---

## RF & RNF (Requisitos Funcionales y No Funcionales)

El conjunto de **Requisitos Funcionales (RF)** y **Requisitos No Funcionales (RNF)** se encuentran detallados en la siguiente hoja de cálculo, diferenciados por ID, ordenados por sección y priorizados.
[RF & RNF](/docs/assets/Requerimientos%20Funcionales%20y%20No%20Funcionales.xlsx)

---

## User Stories & Use Cases

Al igual que en la sección anterior, los **Use Cases (UC)** fueron definidos en un archivo excel al que le corresponde un ID por hoja de cálculo y las **User Stories (US)** en un pdf.
[Use Cases](/docs/assets/USE%20CASES.xlsx)
[User Stories](/docs/assets/User%20Stories.pdf)

---

## Modelo de Dominio

- En base a la información que se obtuvo, se realizó el siguiente diagrama UML ![UML](/docs/assets/Diagrama_UML.png)
- Detalle de principales relaciones:

| Nº  | Relación                                              | Descripción                                                                                                      |
| --- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 1   | **Usuario – Sesión (inicia)**                         | Un usuario puede iniciar una sesión en la plataforma para autenticarse y acceder a su cuenta.                    |
| 2   | **Sesión – Autenticación (valida 2FA)**               | La sesión se valida mediante el sistema de autenticación, que incluye mecanismos de seguridad como doble factor. |
| 3   | **Usuario – Términos y Condiciones (acepta)**         | Para operar, el usuario debe aceptar los términos legales de uso y privacidad del servicio.                      |
| 4   | **Usuario – Preferencia de Privacidad (define)**      | Cada usuario puede configurar su nivel de visibilidad y control sobre sus datos (por ejemplo, ocultar saldos).   |
| 5   | **Usuario – Documento de Identidad (presenta)**       | El usuario debe presentar su documentación para validación KYC y cumplir con la normativa del BCU.               |
| 6   | **BCU – Cuenta (supervisa)**                          | El Banco Central del Uruguay supervisa la correcta regulación de las cuentas y movimientos financieros.          |
| 7   | **Usuario – Cuenta (posee)**                          | El usuario puede tener una o varias cuentas de inversión dentro de la plataforma.                                |
| 8   | **Cuenta – Método de Pago (usa)**                     | Cada cuenta puede asociarse con uno o varios medios de pago locales (tarjeta, PREX, transferencia).              |
| 9   | **Cuenta – Billetera Cripto (vincula)**               | La cuenta puede estar vinculada a una billetera de criptomonedas para operar con activos digitales.              |
| 10  | **Cuenta – Depósito (acredita)**                      | Registra los movimientos de entrada de dinero hacia la cuenta.                                                   |
| 11  | **Depósito – Comisión (aplica)**                      | Las operaciones de depósito pueden incluir un cargo por comisión.                                                |
| 12  | **Cuenta – Retiro (debita)**                          | Registra los movimientos de salida de dinero desde la cuenta del usuario hacia un medio externo.                 |
| 13  | **Cuenta – Orden (genera)**                           | El usuario puede generar órdenes de compra o venta de activos desde su cuenta.                                   |
| 14  | **Orden – Operación (ejecuta)**                       | Cada orden, una vez validada, se convierte en una operación ejecutada en el mercado.                             |
| 15  | **Operación – Comisión (cobra)**                      | Las operaciones de trading generan una comisión cobrada por la plataforma.                                       |
| 16  | **Orden – Activo (opera sobre)**                      | Una orden se asocia a un activo específico (por ejemplo, una acción o criptomoneda).                             |
| 17  | **Cuenta – Simulación (realiza)**                     | La cuenta puede ejecutar simulaciones para practicar estrategias sin riesgo real.                                |
| 18  | **Simulación – Activo (involucra)**                   | Las simulaciones usan los mismos activos disponibles en el entorno real.                                         |
| 19  | **Activo – Cotización (cotiza)**                      | Cada activo tiene una cotización actual que refleja su valor de mercado.                                         |
| 20  | **Cotización – Mercado (pertenece a)**                | La cotización forma parte del mercado al que pertenece el activo (por ejemplo, Forex o Cripto).                  |
| 21  | **Activo – Gráfico en Tiempo Real (visualiza)**       | El activo se puede analizar a través de gráficos de precios actualizados al instante.                            |
| 22  | **Activo – Histórico de Precio (almacena)**           | Registra las variaciones de precios pasadas para análisis técnico o histórico.                                   |
| 23  | **Usuario – Favorito (marca)**                        | El usuario puede marcar activos o mercados como favoritos para acceso rápido.                                    |
| 24  | **Favorito – Activo (referencia)**                    | El favorito apunta a un activo o mercado específico.                                                             |
| 25  | **Cuenta – Alerta (dispara)**                         | La cuenta puede generar alertas automáticas sobre eventos o cambios relevantes.                                  |
| 26  | **Cuenta – Notificación (recibe)**                    | Las cuentas reciben notificaciones del sistema (depósitos, alertas, confirmaciones, etc.).                       |
| 27  | **Noticia – Activo (relacionada con)**                | Las noticias se asocian a los activos que pueden verse afectados por ellas.                                      |
| 28  | **Calendario Económico – Activo (impacta)**           | Los eventos económicos impactan en los precios o el rendimiento de los activos.                                  |
| 29  | **Noticia – Notificación (genera aviso)**             | Una noticia relevante puede generar una notificación automática para los usuarios.                               |
| 30  | **Usuario – Tutorial (sigue)**                        | El usuario puede acceder a tutoriales interactivos dentro de la plataforma.                                      |
| 31  | **Usuario – Glosario de Términos (consulta)**         | El usuario puede consultar definiciones y conceptos financieros básicos.                                         |
| 32  | **Glosario de Términos – Tutorial (referencia)**      | Los tutoriales pueden contener enlaces a definiciones dentro del glosario.                                       |
| 33  | **FAQ – Glosario de Términos (incluye)**              | La sección de preguntas frecuentes puede remitir a términos del glosario.                                        |
| 34  | **Centro de Contacto – Ticket de Soporte (gestiona)** | El área de soporte administra los tickets abiertos por los usuarios.                                             |
| 35  | **Usuario – Ticket de Soporte (abre)**                | El usuario puede abrir un ticket para reportar un problema o solicitar asistencia.                               |
| 36  | **Cuenta – Ticket de Soporte (vincula)**              | Cada ticket puede estar asociado a una cuenta específica.                                                        |
| 37  | **Cuenta – Reporte Mensual (emite)**                  | La cuenta genera reportes mensuales con movimientos y resultados.                                                |
| 38  | **Usuario – Reporte Mensual (recibe)**                | El usuario recibe su reporte mensual consolidado por correo o dentro del sistema.                                |
| 39  | **Usuario – Perfil Público (expone)**                 | El usuario puede optar por mostrar un perfil visible para la comunidad.                                          |
| 40  | **Perfil Público – Publicación (crea)**               | Los perfiles públicos pueden generar publicaciones o análisis.                                                   |
| 41  | **Usuario – Seguimiento (realiza)**                   | El usuario puede seguir a otros perfiles dentro de la comunidad.                                                 |
| 42  | **Seguimiento – Perfil Público (sigue)**              | El seguimiento establece una conexión entre usuarios interesados en otros perfiles.                              |

- Detalle de Entidades del UML:

| Nº  | Nombre                              | Descripción                                                                                                        |
| --- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 1   | **Usuario**                         | Persona que utiliza la plataforma. Puede registrarse, operar, recibir notificaciones y administrar sus cuentas.    |
| 2   | **Sesión**                          | Controla el inicio y cierre de sesión del usuario. Se vincula con el proceso de autenticación (login y 2FA).       |
| 3   | **Autenticación**                   | Gestiona la validación de credenciales, contraseñas y seguridad de acceso (incluye autenticación de dos factores). |
| 4   | **Términos y Condiciones**          | Documento legal que el usuario debe aceptar para operar en la plataforma.                                          |
| 5   | **Preferencia de Privacidad**       | Define configuraciones de visibilidad del usuario, como ocultar saldos o limitar información pública.              |
| 6   | **Documento de Identidad**          | Información utilizada para validar la identidad del usuario (proceso KYC). Incluye fotos y comprobantes.           |
| 7   | **BCU (Banco Central del Uruguay)** | Entidad reguladora que supervisa la legalidad y cumplimiento financiero de la plataforma.                          |
| 8   | **Cuenta**                          | Representa la cuenta de inversión del usuario. Contiene saldos, operaciones, alertas y configuraciones.            |
| 9   | **Método de Pago**                  | Medios financieros para depósitos y retiros (tarjetas, transferencias, PREX, etc.).                                |
| 10  | **Billetera Cripto**                | Permite gestionar fondos mediante criptomonedas, vinculada a la cuenta principal.                                  |
| 11  | **Depósito**                        | Movimiento de entrada de dinero a la cuenta. Puede generar comisiones y requiere validación rápida.                |
| 12  | **Retiro**                          | Movimiento de salida de fondos hacia una cuenta o billetera externa. No tiene comisión.                            |
| 13  | **Comisión**                        | Cargos aplicados a depósitos u operaciones de trading. Determinan el ingreso de la plataforma.                     |
| 14  | **Activo**                          | Instrumentos de inversión disponibles (acciones, criptomonedas, bonos, divisas, etc.).                             |
| 15  | **Mercado**                         | Agrupación de activos según su tipo (Forex, Bolsa, Cripto, Mercado Local).                                         |
| 16  | **Cotización**                      | Valor actual de un activo en el mercado. Se actualiza en tiempo real.                                              |
| 17  | **Gráfico en Tiempo Real**          | Interfaz visual que muestra las variaciones de precios y permite análisis técnico.                                 |
| 18  | **Histórico de Precio**             | Registro de valores pasados de un activo para análisis y comparación de tendencias.                                |
| 19  | **Orden**                           | Instrucción del usuario para comprar o vender un activo. Precede a la ejecución de una operación.                  |
| 20  | **Operación**                       | Ejecución efectiva de una orden de compra o venta. Registra resultados y comisiones.                               |
| 21  | **Alerta**                          | Notificación automática sobre cambios de precios, riesgos o eventos definidos por el usuario.                      |
| 22  | **Notificación**                    | Mensajes del sistema que informan al usuario sobre alertas, reportes o movimientos.                                |
| 23  | **Favorito**                        | Permite al usuario marcar activos o mercados de interés para acceso rápido.                                        |
| 24  | **Simulación**                      | Herramienta de práctica que permite operar con dinero virtual sin riesgo real.                                     |
| 25  | **Reporte Mensual**                 | Documento que resume operaciones, ganancias, pérdidas y comisiones del usuario.                                    |
| 26  | **Glosario de Términos**            | Base de definiciones financieras que ayuda a usuarios nuevos a comprender conceptos.                               |
| 27  | **Tutorial**                        | Guías interactivas que explican el uso de la plataforma y sus funciones principales.                               |
| 28  | **FAQ (Preguntas Frecuentes)**      | Sección de ayuda con respuestas a las dudas más comunes.                                                           |
| 29  | **Centro de Contacto**              | Área encargada de gestionar consultas y reclamos de los usuarios.                                                  |
| 30  | **Ticket de Soporte**               | Registro formal de una solicitud o reclamo gestionado por el soporte técnico.                                      |
| 31  | **Noticia**                         | Publicaciones de información relevante sobre mercados y eventos financieros.                                       |
| 32  | **Calendario Económico**            | Agenda de eventos que afectan los mercados (reuniones, anuncios, indicadores, etc.).                               |
| 33  | **Perfil Público**                  | Versión visible del usuario para la comunidad (puede mostrar desempeño o análisis).                                |
| 34  | **Publicación**                     | Contenido generado por un usuario dentro de su perfil público (análisis, gráficos, etc.).                          |
| 35  | **Seguimiento**                     | Relación que permite a un usuario seguir a otros perfiles y recibir sus actualizaciones.                           |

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

Decidimos utilizar una planilla de Excel para registrar y detallar las tareas realizadas, junto con el tiempo empleado en cada una

- [Reporte de Actividades y horarios](/docs/assets/Reporte%20de%20actividades%20y%20horarios.xlsx)

---

## Reflexión

Como grupo, consideramos que el trabajo en equipo fue en general una buena experiencia, aunque al principio nos costó bastante organizarnos. La comunicación no fue la mejor en las primeras etapas, ya que nos manejábamos casi exclusivamente por mensajes y no siempre quedaba claro quién hacía qué. Con el tiempo, fuimos encontrando una mejor forma de coordinarnos, dividiendo las tareas de manera más equilibrada y confiando en que cada integrante iba a cumplir con su parte.

Uno de los principales desafíos fue conseguir personas para realizar las entrevistas. Si bien no era una tarea complicada, requirió tiempo y coordinación, lo que nos hizo darnos cuenta de la importancia de planificar mejor y anticiparnos a los posibles obstáculos.

A medida que avanzamos, la dinámica del grupo mejoró mucho. Empezamos a trabajar de forma más ordenada y aprendimos que el trabajo asincrónico puede ser una buena opción cuando los horarios no coinciden. También valoramos la importancia de mantener una comunicación constante, aunque sea breve, para evitar malentendidos y mantenernos alineados.

En conjunto, aprendimos que la confianza y la responsabilidad compartida son claves para que un equipo funcione bien. Más allá de los problemas iniciales, logramos adaptarnos, cumplir con los objetivos y sacar aprendizajes que sin duda nos van a servir en futuros proyectos.
