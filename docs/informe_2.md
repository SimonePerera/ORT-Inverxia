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

* Describir cómo se diseñó la **interfaz de usuario (UI)** y la **experiencia de usuario (UX)**.
* Mostrar capturas de pantallas, wireframes o prototipos.
* Explicar cómo se aplicaron principios de **usabilidad** (ej: Heurísticas de Nielsen).
* Indicar cómo se contemplaron **criterios de accesibilidad** (ej: WCAG).

---

## Calidad de código

* Describir estándares de calidad seguidos (ej: ESLint).
* Explicar cómo se estructuró el código (Interfaz independiente de lógica de negocio).
* Indicar herramientas utilizadas para análisis estático, formateo o linting.

---

## Pruebas Unitarias

* Describir el **alcance de las pruebas unitarias** implementadas.
* Indicar las librerías usadas (ej: Jest).
* Presentar la **cobertura de pruebas** (% general y en clases críticas, idealmente 100% en clases de dominio).
* Asegurarse de incluir **casos de borde y errores**.
* Resultados de ejecución (captura con cobertura).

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
