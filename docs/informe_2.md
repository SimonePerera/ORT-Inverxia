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

* Describir estándares de calidad seguidos (ej: ESLint).
* Explicar cómo se estructuró el código (Interfaz independiente de lógica de negocio).
* Indicar herramientas utilizadas para análisis estático, formateo o linting.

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

* Analizar cómo funcionó el equipo en esta etapa:

  * Organización y comunicación.
  * Cómo resolvieron problemas surgidos durante la implementación.
  * Desafíos técnicos y de coordinación.
  * Aprendizajes respecto a la entrega anterior.
* Ser críticos y específicos, no sólo describir.
* Señalar qué mejorarían para próximas etapas del proyecto.

---
