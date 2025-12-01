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
| **Total de Issues**       | 9        |
| **Por Tipo**              |          |
| • Funcionales             | 6        |
| • UI/Usabilidad           | 3        |
| **Por Severidad**         |          |
| • Crítico                 | 2        |
| • Mayor                   | 2        |
| • Menor                   | 5        |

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
---

## Evaluación Global de Calidad


La evaluación general del software se basa en los resultados consolidados de las sesiones de prueba exploratoria y casos de pruebas, en las cuales se registraron numerosos casos con resultado fallido. Esto permite obtener una visión clara del estado actual del proyecto y de los aspectos que requieren atención prioritaria.

1. Funcionalidad

El análisis realizado evidencia que el sistema presenta fallos funcionales tanto en la sección de billetera como en la de simulación. Identificamos que los flujos no se ejecutan correctamente lo que indica que las funcionalidades evaluadas no cumplen con los criterios esperados de comportamiento.

Los principales problemas identificados incluyen:

- Funciones que no se ejecutan o no generan el resultado esperado.
- Flujos incompletos o interrumpidos por errores.
- Inconsistencias entre pantallas, acciones que no producen efecto, o comportamientos no contemplados.
- Falta de manejo adecuado de errores o validaciones, lo que deriva en comportamientos impredecibles.

Este escenario sugiere que algunas funcionalidades principales aún no alcanzan un nivel operativo aceptable y requieren corrección inmediata para asegurar el cumplimiento de los requisitos del sistema.

2. Usabilidad y Accesibilidad

La usabilidad del sistema también se ve afectada como consecuencia de los múltiples fallos funcionales, pero además por elementos propios de la interfaz:

- Se observan problemas en la adaptación de la interfaz a distintos tamaños de pantalla.
- Falta de retroalimentación clara ante acciones del usuario, lo cual dificulta comprender si una operación se ejecutó o no.

Estos factores combinados impactan directamente en la experiencia del usuario final, generando confusión y dificultades de navegación.

3. Confiabilidad

Desde la perspectiva de confiabilidad, los fallos documentados indican problemas significativos:

- Alta tasa de errores y comportamientos inconsistentes ante acciones básicas.
- Imposibilidad de completar algunos flujos sin encontrar fallas.
- Ausencia de mecanismos robustos de validación o recuperación ante errores.

4. Recomendaciones de Mejora

A partir de los hallazgos obtenidos, se proponen las siguientes recomendaciones priorizadas para mejorar la calidad del sistema:

Prioridad Alta
- Corregir los fallos funcionales críticos que impiden la ejecución de los flujos principales.
- Implementar validaciones y manejo de errores para evitar comportamientos inesperados.
- Revisar la arquitectura de los módulos afectados para identificar problemas de lógica o dependencia.

Prioridad Media
- Optimizar la adaptación responsive para dispositivos y tamaños de pantalla variados.
- Agregar mensajes claros de retroalimentación, tanto para acciones exitosas como para errores.

Conclusión

El software se encuentra en un estado inicial, con una cantidad considerable de fallos que afectan directamente la funcionalidad, la usabilidad y la confiabilidad. Antes de avanzar hacia nuevas funcionalidades, se recomienda enfocar los esfuerzos en corregir los errores existentes, estabilizar la base del sistema y asegurar que los flujos principales funcionen correctamente.

---
