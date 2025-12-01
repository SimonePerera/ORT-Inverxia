# Informe Testing

- Link a Repositorio Testeado: https://github.com/IngSoft-FIS-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez

---

## Casos de Prueba

* **Configuración del entorno de pruebas**:

  * Sistema operativo: Windows 11
  * Navegador: Google Chrome y Edge
  * Casos de Prueba: [Casos de Prueba](/docs/assets/Trading%20Uruguay%20CP.xlsx).

---

## Sesiones de Prueba Exploratoria

Realizamos varias sesiones de prueba exploratoria para evaluar la funcionalidad y la usabilidad del software.
Adjuntamos las sesiones de prueba exploratoria en los archivos:
  * [Sesiones de Prueba Exploratoria](/docs/assets/Testing%20exploratorio%20AG.xlsx).
  * [Sesiones de Prueba Exploratoria](/docs/assets/Testing%20exploratorio%20FG.xlsx).
  * [Sesiones de Prueba Exploratoria](/docs/assets/Testing%20exploratorio%20SP.xlsx).

---

## Reporte de Issues

  ### Sumario de Issues

| Categoría                 | Cantidad |
|---------------------------|----------|
| **Total de Issues**       | 10       |
| **Por Tipo**              |          |
| • Funcionales             | 6        |
| • UI/Usabilidad           | 4        |
| **Por Severidad**         |          |
| • Crítico                 | 2        |
| • Mayor                   | 2        |
| • Menor                   | 6        |

### Detalle de Issues Reportados

| ID       | Título del Issue                                                               | Tipo           | Severidad  | Link               |
|----------|--------------------------------------------------------------------------------|----------------|------------|--------------------|
| ISSUE-01 | Reseteo Simulador                                                              | Funcional      | Menor      | [Ver](https://github.com/IngSoft-FIS-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/33) |
| ISSUE-02 | Boton Hamburguesa no funciona correctamente                                    | UI/Usabilidad  | Menor      | [Ver](https://github.com/IngSoft-FIS-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/34) |
| ISSUE-03 | Compras post-recarga pantalla                                                  | Funcional      | Mayor      | [Ver](https://github.com/ingsoft-fis-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/35) |
| ISSUE-04 | Monto final luego de compra y venta de un activo es incorrecto                 | Funcional      | Mayor      | [Ver](https://github.com/ingsoft-fis-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/36) |
| ISSUE-05 | Saldo Inicial en billetera cambia brevemente durante la carga                  | UI/Usabilidad  | Menor      | [Ver](https://github.com/ingsoft-fis-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/37) |
| ISSUE-06 | Historial Transacciones                                                        | Otros          | Critico    | [Ver](https://github.com/ingsoft-fis-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/38) |
| ISSUE-07 | Monto depositado de banco a billetera actualiza saldo de banco incorrectamente | Funcional      | Critico    | [Ver](https://github.com/ingsoft-fis-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/39) |
| ISSUE-08 | Opciones Bancarias - Muestra Retiro & Depósito simultaneo                      | UI/Usabilidad  | Menor      | [Ver](https://github.com/ingsoft-fis-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/40) |
| ISSUE-09 | Icono de Pagina muestra animacion sin realizar accion                          | UI/Usabilidad  | Menor      | [Ver](https://github.com/ingsoft-fis-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/41) |
| ISSUE-10 | Errores y Alerts detectados por WAVE                                           | UI/Usabilidad  | Menor      | [Ver](https://github.com/IngSoft-FIS-2025-2/proyecto-n3a-iglesias-rodriguez-gonzalez/issues/42) |
---

## Evaluación Global de Calidad

La evaluación global del software surge del análisis conjunto de las sesiones de prueba exploratoria y de los casos de prueba ejecutados. Los resultados indican la presencia de múltiples fallos, tanto funcionales como de usabilidad, varios de ellos catalogados como mayores o críticos. 

1. Funcionalidad

El sistema presenta errores funcionales relevantes en módulos clave como billetera, banco, y simulación. Los fallos detectados afectan directamente la correcta ejecución de los flujos principales, impidiendo en algunos casos completar operaciones críticas.

Los principales problemas identificados son:
 - Acciones que no generan el resultado esperado o no tienen efecto.
 - Flujos incompletos o interrumpidos por errores lógicos.
 - Cálculos incorrectos (por ejemplo, saldos y montos finales inconsistentes).
 - Inconsistencias entre pantallas, tanto en datos como en estados.
 - Ausencia o insuficiencia de validaciones, generando comportamientos inesperados.

La presencia de issues críticos como saldo incorrecto tras depósito (ISSUE-07) o historial de transacciones no funcional (ISSUE-06) evidencia que funcionalidades esenciales no están operativas, lo que compromete la estabilidad global del sistema.

2. Usabilidad y Accesibilidad

La experiencia del usuario se ve afectada tanto por fallos funcionales como por problemas propios de la interfaz:
 - Elementos visuales que no responden correctamente, como el botón hamburguesa (ISSUE-02) o íconos con animaciones no asociadas a acciones reales (ISSUE-09).
 - Falta de retroalimentación clara tras ejecutar acciones.
 - Breves parpadeos o cambios de estado no deseados, como el saldo inicial que cambia momentáneamente al cargar (ISSUE-05).
 - Comportamientos confusos en la navegación o en la presentación simultánea de opciones no compatibles, como retiro y depósito mostrados a la vez (ISSUE-08).

Estos aspectos reducen la claridad, aumentan la fricción de uso y generan incertidumbre sobre si una acción se realizó correctamente.

3. Confiabilidad

Los fallos detectados evidencian problemas importantes en la confiabilidad del sistema:
 - Alta tasa de errores en interacciones básicas.
 - Inconsistencias visibles entre operaciones consecutivas (compraventa, depósitos, consultas).
 - Ausencia de mecanismos robustos de validación o manejo de errores.
 - Imposibilidad de completar flujos esenciales sin encontrar fallas (por ejemplo, simulaciones o transacciones).

Esto indica que el sistema aún no alcanza un nivel estable que permita su uso continuo sin interrupciones.

4. Recomendaciones de Mejora
Prioridad Alta
 - Corregir los issues funcionales críticos (ISSUE-06, ISSUE-07, ISSUE-03, ISSUE-04).
 - Revisar la lógica de cálculo de saldos y movimientos.
 - Implementar validaciones robustas y manejo de errores para evitar comportamientos inesperados.
 - Revisar la arquitectura de los módulos afectados para detectar dependencias incorrectas o flujos mal definidos.

Prioridad Media
 - Mejorar la adaptación responsive para distintos tamaños de pantalla.
 - Incorporar mensajes claros de estado (éxito, error, carga) para guiar al usuario.
 - Corregir inconsistencias visuales y mejorar la coherencia de la interfaz.

Conclusión

En términos generales, el proyecto presenta una base funcional completa, aunque con una cantidad considerable de fallos que afectan directamente su funcionalidad, usabilidad y confiabilidad. Antes de avanzar con nuevas funcionalidades, es indispensable:
 - Corregir los errores existentes, especialmente los críticos y mayores.
 - Estabilizar los flujos principales para garantizar un comportamiento consistente.
 - Fortalecer la base funcional antes de ampliar el alcance del sistema.

---
