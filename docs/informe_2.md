# Informe Académico 2

## Selección de Funcionalidades

La selección de funcionalidades para esta entrega se definió siguiendo los objetivos generales del proyecto, las necesidades detectadas en la investigación de usuarios y los Requerimientos Funcionales (RF) y No Funcionales (RNF) previamente establecidos por los docentes.

El objetivo de esta entrega fue construir una base, capaz de soportar operaciones financieras básicas y ofrecer herramientas de inversión esenciales.

---

### Criterios de Priorización

Para determinar qué funcionalidades integrar, se aplicaron los siguientes criterios:

#### 1. Objetivos generales del proyecto

* Permitir operaciones financieras reales de forma segura.
* Proveer una experiencia de usuario ágil y confiable.
* Brindar herramientas básicas de inversión.
* Mantener compatibilidad con el modelo de negocio (simulaciones, compra/venta, bancos locales).

#### 2. Necesidades de los usuarios

Según los hallazgos de la investigación:

* Los usuarios requieren:
  - **seguridad y claridad** en sus transacciones.
  - **controlar la visibilidad de saldos**, control de privacidad y alertas.
  - **operativas básicas bancarias** (transferir, comprar/vender activos).
  - **simular inversiones sin riesgo**.
  - **conocer las comisiones antes de confirmar** una operación.

#### 3. Priorización según RF/RNF

Se priorizaron RF críticos (nivel 1) y algunos RF importantes (nivel 2) directamente asociados a las operaciones esenciales:

* Transferencias
* Compra/venta
* Comisiones
* Saldos
* Simulaciones
* Confirmación y notificación de operaciones
* Alertas de saldo insuficiente

A nivel RNF, se priorizaron:

* Fluidez de navegación básica
* Arquitectura modular
* Responsive (mínimo viable)

---

### Funcionalidades Priorizadas e Implementadas

A partir del análisis anterior se definió el siguiente **mapa priorizado de funcionalidades**:

#### Mapa de Prioridad (MoSCoW)

##### Funcionalidades MUST implementadas

| Código       | Funcionalidad                          | Justificación                                                        |
| ------------ | -------------------------------------- | -------------------------------------------------------------------- |
| **RF-09**    | Visualización y ocultamiento de saldos | Necesidad clave de privacidad del usuario.                           |
| **RF-18**    | Transferencias con bancos locales      | Operativa principal del sistema financiero.                          |
| **RF-19**    | Visualización de comisiones            | Necesidad crítica según investigación; transparencia en operaciones. |
| **RF-20**    | Compra y venta de activos              | Base del modelo de inversión.                                        |
| **RF-21**    | Simulación de inversiones              | Requerido por usuarios principiantes y objetivo del proyecto.        |
| **RF-23**    | Alerta de saldo insuficiente           | Evita errores y mejora usabilidad.                                   |
| **RF-05**    | Confirmación de transacción            | Seguridad y control sobre operaciones.                               |
| **RF-06**    | Notificación inmediata de resultado    | Feedback instantáneo (RNF-08).                                       |
| **RF-03**    | Inicio de sesión                       | Acceso básico al sistema.                                            |
| **RF-01/02** | Registro + Términos                    | Son precondición para usar el sistema.                               |

**RNF críticos incorporados:**

* RNF-12 y RNF-13 (responsive + portabilidad mínima)
* RNF-21 a RNF-27

---

##### Funcionalidades SHOULD implementadas


| Funcionalidad               | Motivo de inclusión                       |
| --------------------------- | ----------------------------------------- |
| Gestión de cuentas          | Base para todas las operaciones.          |
| Persistencia (LocalStorage) | Necesidad de mantener estado.             |
| Noticias financieras        | Aporta contexto de inversión.             |
| Plazos fijos                | Extiende la funcionalidad de inversiones. |

---

##### Funcionalidades COULD implementadas

Incluidas por mejorar la experiencia general:

| Funcionalidad                 | Motivo                  |
| ----------------------------- | ----------------------- |
| Modularización extra          | Alineado a RNF-28.      |

---

##### Funcionalidades Fuera de esta Entrega (WON’T)

A continuación se listan las funcionalidades que **no se integraron para la entrega**:

| Funcionalidad                                            | 
| -------------------------------------------------------- | 
| **RF-04 – Autenticación adicional / 2FA**                | 
| **RF-10 – Activos favoritos**                            | 
| **RF-11 – Lista ordenable de activos populares**         | 
| **RF-12/13/14 – Cotizaciones y gráficos en tiempo real** | 
| **RF-15 – Alertas de volatilidad**                       | 
| **RF-16/17/18 – Glosario, consejos y tutorial guiado**   |
| **RF-22 – Notificación de transferencia recibida**       | 
| **RF-24/25 – Soporte, contacto, tickets**                | 
| **RF-27 – Compartir aplicación**                         | 
| **RF-28 – Exportación de historial**                     | 
| **RF-29 – Perfiles públicos y posts**                    | 
| **Integraciones con BCU (RNF-06)**                       |
| **Gráficos en tiempo real (RF-12/RF-13)**                |


---

## Usabilidad y Accesibilidad

### Diseño de Interfaz de Usuario (UI)

En el obligatorio 1 no se hizo prototipo de la interfaz pero se definió que seria simple e intuitiva, por lo que se diseñó con principios de diseño centrado en el usuario, utilizando Bootstrap para consistencia visual y responsividad.

#### Componentes Principales

**Pantalla de Login**

* Diseño minimalista y centrado

* Campos claramente etiquetados

* Botón de visibilidad de contraseña

* Mensajes de error contextuales

![Raíz](/docs/assets/Captura_5.png)

**Dashboard Principal**

Organizado en secciones diferenciadas:

* Navbar superior: navegación con nombre de usuario y logout

* Sección de Saldo: tarjeta con saldo y botón para ocultarlo

* Noticias del Mercado: panel con últimas noticias financieras

* Mi Cartera: tabla detallada de activos con valorización

* Operaciones Financieras: formulario para compras, ventas y transferencias

* Mercado de Activos: listado de activos con precios actuales y opciones de compra y venta por unidad.

![Raíz](/docs/assets/Captura_6.png)

**Simulador**

* Interfaz similar al modo real para facilitar aprendizaje

* Saldo virtual independiente del saldo real

![Raíz](/docs/assets/Captura_7.png)

### Experiencia de Usuario (UX)

  

#### Flujo de Navegación Intuitivo

  

```

Login → Dashboard → Selección de Activo → Confirmación → Resultado

```

  

* Mínimo número de clics para operaciones comunes

#### Feedback Inmediato

* Alertas de éxito/error con colores semánticos (verde/rojo)

* Modales de confirmación para operaciones críticas

* Actualización automática de saldos post-operación

#### Prevención de Errores

* Validación de formularios en tiempo real

* Mensajes de error descriptivos

* Confirmación obligatoria para operaciones críticas

### Principios de Usabilidad (Heurísticas de Nielsen)

| Heurística | Aplicación |
|------------|------------|
| **Visibilidad del estado del sistema** | Feedback inmediato en operaciones |
| **Relación entre el sistema y el mundo real** | Terminología financiera familiar |
| **Control y libertad del usuario** | Modales cancelables |
| **Consistencia y estándares** | Bootstrap garantiza uniformidad |
| **Prevención de errores** | Validaciones y confirmaciones |
| **Reconocimiento en lugar de recuerdo** | Información siempre visible |
| **Flexibilidad y eficiencia de uso** | Acceso rápido a funciones comunes |
| **Estética y diseño minimalista** | Interfaz limpia |
| **Ayuda a usuarios a reconocer, entender y recuperarse de errores** | Mensajes claros con soluciones |
| **Ayuda y documentación** | Tooltips informativos |

  

### Criterios de Accesibilidad (WCAG 2.1)

Se uso la extension de Wave para verificar la accesibilidad de la aplicacion.

#### Nivel A (Básico)

* Contenido no textual: iconos con texto alternativo

* Info y relaciones: estructura semántica HTML5

* Teclado: navegación completa por teclado

* Titulado de páginas: títulos descriptivos

* Identificación de errores: mensajes claros

  

#### Nivel AA (Medio)

  

* Contraste entre texto y fondo

* Foco visible: indicadores de foco claros

* Identificación consistente: componentes uniformes

#### Características Adicionales

* Atributos ARIA: `aria-label`, `aria-labelledby`, `aria-controls`

* Semántica HTML: uso apropiado de `<button>`, `<label>`, `<input>`

* Responsive Design: adaptación a diferentes dispositivos

* Tooltips informativos: ayuda contextual

Ejemplo de accesibilidad previo al 10/10 de Wave:

![Raíz](/docs/assets/Captura_8.png)

---

## Calidad de código

La calidad del código del proyecto se abordó siguiendo criterios del modelo **ISO/IEC 25010**, parte de la familia **ISO 25000**, orientada a evaluar de manera integral la calidad del software. Las prácticas aplicadas durante el desarrollo se enfocaron, principalmente, en herramientas de análisis estático, formateo automático, pruebas unitarias y pruebas exploratorias.




#### ✔ Herramientas empleadas

- **ESLint**  
  Utilizado como analizador estático para reforzar buenas prácticas, evitar errores comunes y mantener consistencia en el estilo del código. Las reglas establecidas ayudaron a limitar la complejidad de las funciones, evitar anidaciones profundas, desalentar el uso de patrones obsoletos y asegurar que el formato general cumpliera con estándares definidos.

- **Prettier**  
  Integrado al flujo de desarrollo para garantizar un estilo uniforme en todos los archivos. Aporta claridad visual al código y reduce la fricción en el trabajo en equipo al automatizar decisiones de formato.

- **Jest**  
  Herramienta utilizada para validar la lógica del dominio mediante pruebas unitarias. Se alcanzó una **cobertura del 100%**, garantizando que todos los módulos principales fueran verificados de forma sistemática. Esto permitió detectar y corregir errores tempranamente y refactorizar con seguridad.

- **Bootstrap**  
  Implementado para mantener una interfaz coherente, accesible y visualmente consistente reduciendo la cantidad de estilos manuales. Esto mejora la mantenibilidad visual y simplifica futuras modificaciones de la UI.

- **Pruebas exploratorias**  
  Se realizaron **6 pruebas exploratorias** (2 por cada integrante del equipo), donde se identificaron fallos de funcionamiento y oportunidades de mejora. Los hallazgos fueron abordados antes de la entrega final. Las mismas de detallan a continuacion:

| Nº | Responsable | Link | Observaciones |
|----|-------------|------|----------------|
| 1  | Felix       | [Restriccion de campos](/docs/assets/Test_Exploratorio_1.xlsx) | Funcionabilidad correcta. |
| 2  | Felix       | [Operaciones incompletas](/docs/assets/Test_Exploratorio_2.xlsx) | Usabilidad mejorable. |
| 3  | Agustín     | [Explora Simulador](/docs/assets/Test_Exploratorio_3.xlsx) | Ejecucion correcta con detalles. |
| 4  | Agustín     | [Pruebas Interfaz](/docs/assets/Test_Exploratorio_4.xlsx) | Comportamiento mejorable en pantallas reducidas. |
| 5  | Simone      | [Flujo de op. finacieras](/docs/assets/Test_Exploratorio_5.xlsx) | Error en persistencia de Plaz F. |
| 6  | Simone      | [Enfoque en Accesibilidad](/docs/assets/Test_Exploratorio_6.xlsx) | Detalles a mejorar. |


- **Documentación de ciclos de prueba**  
  Se generaron dos documentos de validación:  
  - un documento inicial con un ciclo de prueba [Ciclo de Prueba](/docs/assets/CP_Met_Inverxia_2do_ciclo.xlsx)   
  - un documento posterior con dos ciclos adicionales, luego de resolver los errores hallados [Ciclo de Prueba](/docs/assets/CP_Met_Inverxia_2do_ciclo.xlsx) 



#### Estructura general del código

El proyecto fue organizado siguiendo principios de separación de responsabilidades, desacoplamiento y cohesión interna. La estructura se divide en tres capas principales:

#### *Interfaz (HTML, JavaScript y Bootstrap)*

- Aplicación basada en un único archivo HTML.
- La interacción con la UI se maneja desde JavaScript, manteniendo la presentación desacoplada de la lógica del dominio.
- Se prioriza el uso de clases de Bootstrap, reduciendo al mínimo el CSS manual.
- Esto favorece la consistencia visual, disminuye la carga cognitiva y mejora la mantenibilidad de la presentación.

#### *Domain*

- Contiene las **entidades** que representan el modelo del negocio, y sus .test correspondientes.
- Incluye **servicios** que encapsulan la lógica principal (exchange, simulation, bank).
- Esta separación permite que la lógica sea testeable, independiente de la interfaz.

#### *main.js*

- Funciona como **punto de orquestación** del sistema.
- Las funciones están agrupadas y separadas por comentarios claros.
- Algunas funciones interactúan con el DOM, mientras que otras delegan responsabilidades a los servicios del dominio.
- Promueve una estructura limpia con bajo acoplamiento y alta cohesión.


#### **Relación con los atributos de calidad de ISO/IEC 25010**


#### Mantenibilidad

- **Modularidad:** el código está dividido en entidades, servicios e interfaz, facilitando su comprensión.
- **Claridad estructural:** funciones bien delimitadas, comentadas y con responsabilidades claras.
- **Analizabilidad:** herramientas como ESLint y Prettier aseguran formato consistente y detectan errores tempranos.
- **Modificabilidad:** la arquitectura en capas permite realizar cambios sin comprometer otros módulos.
- **Capacidad de pruebas:** la lógica está diseñada para ser testeada mediante Jest, aumentando la seguridad de las modificaciones.

#### Fiabilidad

- Pruebas unitarias con **cobertura total** aumentan la confianza en la estabilidad del sistema.
- Pruebas exploratorias permiten identificar fallos en escenarios reales no contemplados inicialmente.
- La combinación de ambas técnicas facilita detectar defectos y mantener un comportamiento estable.

#### Adecuación funcional

- Las pruebas unitarias validan que cada método cumpla su función correctamente.
- Los servicios centralizan la lógica del negocio y aseguran un comportamiento homogéneo.
- La estructura modular facilita la validación del comportamiento esperado ante distintas entradas.

#### Usabilidad

- El uso de Bootstrap facilita la coherencia visual y reduce la necesidad de diseñar componentes desde cero.
- Minimizar el CSS manual reduce inconsistencias potenciales.
- La interfaz simple y directa mejora la experiencia del usuario final.

---


## Pruebas Unitarias

Las pruebas unitarias del proyecto se implementaron sobre las clases de la **capa de dominio**, utilizando la librería **Jest** como framework principal. El alcance de estas pruebas cubre las entidades y servicios esenciales del modelo de negocio (por ejemplo: `Cuenta`, `Usuario`, `Activo`, `Country`, `CountryList`, `Banco`, `ExchangeService` y `BankService`), garantizando el funcionamiento correcto de operaciones como cálculos de saldo, compra/venta de activos, validación de fondos disponibles, gestión de cartera y lógica interna de transferencias.

Se incorporaron **casos de borde y escenarios de error**, incluyendo saldos insuficientes, valores inválidos, activos inexistentes, operaciones no permitidas y validaciones de consistencia en las entidades. Esto asegura robustez en la lógica crítica del sistema. La **cobertura global** obtenida alcanza valores cercanos al **100% en las clases de dominio más críticas**, cumpliendo con los objetivos planteados para esta capa.

### Justificación por la ausencia de pruebas unitarias del simulador

El módulo de **Simulador** no cuenta con pruebas unitarias, y esta ausencia se debe a decisiones de arquitectura y  la evolución del proyecto. Inicialmente, el simulador se encontraba embebido en `index.html`, funcionando como componente puramente de interfaz y fuertemente acoplado al DOM del navegador. Posteriormente se recdiseño y movió a un archivo separado (`Simulador.html` y `Simulador.js` dentro de `src/interface/`), manteniendo su naturaleza de módulo **orientado a la UI**, sin lógica de negocio independiente ni funciones puras reutilizables dentro de la capa de dominio.

Dado que su comportamiento depende principalmente de eventos de usuario y manipulación directa del DOM (inputs, tablas, botones, alertas y modales), el simulador se considera más adecuado para **pruebas funcionales y exploratorias** que para pruebas unitarias clásicas. Incluir pruebas unitarias para este módulo implicaría un nivel de mockeo del DOM que excede el alcance decidido para esta etapa del proyecto y no aportaría el mismo valor que asegurar primero la cobertura total de la lógica de negocio.

En consecuencia, la estrategia de pruebas adoptada se resume en:

- **Capa de dominio (Domain):** cubierta mediante pruebas unitarias con Jest, con altos niveles de cobertura (idealmente cercana al 100%).
- **Capa de interfaz (Interface / Simulador):** verificada mediante pruebas exploratorias, pruebas manuales y validaciones de accesibilidad, priorizando el comportamiento integrado con la UI.

### Resultados de ejecución

Todas las pruebas unitarias definidas se ejecutaron correctamente con Jest, resultando en una suite de pruebas en estado **verde**. La cobertura obtenida y las capturas de ejecución correspondientes se incluyen como anexo:
![Raíz](/docs/assets/Captura_9.png)

---

## Descripción del Trabajo Individual

* Detallar el aporte de cada integrante en esta entrega:

  * Funcionalidades implementadas.
  * Tests realizados.
  * Diseño de UI/UX.
  * Validaciones con usuarios.
* Incluir fechas, tareas, horas y responsables.
* Presentar una tabla resumen con el total de horas y actividades clave por persona.

---

## Reflexión
* En esta etapa el equipo ya contaba con la ventaja de errores y aciertos de la etapa anterior. Esto contribuyó a la mejor comprensión y coordinación a la hora de desarrollar tareas. 
El hecho de realizar reuniones(llamadas) imprevistas en funcion de la necesidad de algun integrante por comunicar algo de manera más detallada, favorecio a reducir tiempo de respuestas. 
* El inicio de la segunda parte fue algo confuso debido a que inicialmente no se sabia por donde comenzar a encarar el proyecto. Se tomó como referencia y punto de partida el proyecto de countries. Comprender como estaba estructurado éste ultimo, fue clave para desarrollar de manera clara cada carpeta, tipo de archivo, y funcionalidades y responsabilidades
* Se tuvo especial cuidado en que cada integrante no pisara o sobreescribiera codigo a menos que sea estrictamente necesario. Esto definitivamente se tradujo en commits mas eficientes evitanto casi totalmente conflictos en procesos de merge. Ademas al detectar problemas o algo que se debia solucionar se daba aviso que esa rama sería intervenida por determinado integrante, o en su defecto, se crearía una rama extra para desarrollar en simultaneo una funcionalidad. Al igual que la posibilidad de compartir la vista de pantalla suma al momento de revisar codigo, evaluar funcionalidades y obtener devolucion u opinion en directo. 
* Compartir archivos o partes de codigo que en algunos casos debido a que un integrante estaba trabajando en esa rama, ayudó a reducir burocracias y a dar celeridad. Como contrapartida de este proceso es que alguno podía subir en su commit algun detalle o archivo resuelto por mas de un integrante. (este aspecto depende del enfoque que se lo quiera analizar por supuesto, en este caso se apostó a la dinámica  mejora constante del código, nadie exigió tener mayor o menor protagonismo de commits.)
* El proyecto abordó mucha carga teórico-práctica. Los tiempos fueron perceptiblemente cortos, se hizo lo posible por llegar a la meta de una presentación completamente funcional, accesible con cobertura al 100% de los requerimientos solicitados y algunos extras para obtener un proyecto sólido. Aunque por supuesto... siempre con detalles a mejorar.  
* En resumen, aunque se pretenda dar un enfoque Crítico, el balance fue sumamente positivo. Algo que hubiese sido interesante agregar es el apartado de TypeScript. El cual dieron una clase especifica los 3 compañeros adjuntos del curso. Para quienes no lo hemos utilizado, nos pareció sumamente interesante pero los tiempos y la curva de aprendizaje y aplicación de cada complemento se vuelve complicada. 

---
