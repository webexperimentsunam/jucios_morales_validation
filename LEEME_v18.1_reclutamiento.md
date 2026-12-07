# Validación v18.1 — reclutamiento público

Parche sobre el ZIP del repositorio suministrado. Sustituir únicamente index.html, validacion-config.js y validacion-grupos.js en la raíz del repositorio, preferentemente en un periodo sin sesiones activas. Conservar todos los demás archivos. No republicar desde ExpBuilder ni cambiar el experimentID, la configuración de Firebase, el batch o el timeout.

## Enlaces de producción

- Investigador 01: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-01
- Investigador 02: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-02
- Investigador 03: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-03
- Investigador 04: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-04
- Investigador 05: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-05
- Investigador 06: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-06
- Investigador 07: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-07
- Investigador 08: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-08
- Investigador 09: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-09
- Investigador 10: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-10

- General: https://webexperimentsunam.github.io/jucios_morales_validation/
- Estudiante: https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-01

Asignar los códigos en una tabla privada, fuera del repositorio. La lista permitida está en validacion-config.js. No reutilizar los códigos ni quitar los de sesiones activas. Los códigos son metadatos de procedencia, no credenciales ni pruebas de identidad. Un enlace reenviado mantiene su atribución original.

## Datos y pruebas

- `vm_reclutador`: código público, o cadena vacía si es general o estudiante. Los CSV anteriores no tienen este campo. El código se fija por sessionId en localStorage. Reabrir sin el parámetro conserva el código anterior; intentar cambiarlo en una sesión iniciada se rechaza. Las sesiones antiguas con registro de grupo se conservan sin atribución; no se reescriben eventos ya guardados.
- Probar https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-01&prueba=3 y https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-02&prueba=3 en perfiles independientes; comprobar los CSV y sus campos `vm_reclutador`, `vm_modalidad`, `vm_prueba`.
- Probar acceso general y estudiante (añadir `prueba=3`); `vm_reclutador` debe estar vacío. Comprobar código de estudiante y guardado confirmado.
- Los pilotos guardan datos reales en Drive; excluir `vm_prueba=true` de los recuentos de reclutamiento. Contar sesiones únicas por `sessionId`, no filas. Separar las sesiones completas de las expiradas y aplicar criterios de inclusión del estudio por igual a todos los reclutadores.

## Verificación local

Sintaxis JavaScript correcta. Nueve grupos de pruebas del módulo en Node, incluidos 10 códigos, modalidad general, piloto, estudiante, reentrada, sesiones antiguas y rechazo de enlaces inválidos. Bloque del script generado anterior a las propiedades globales de jsPsych idéntico al original. La única propiedad adicional es vm_reclutador; no se tocó el guardado, los ensayos ni el HTML de control. Sin prueba remota de exportación en esta versión. Los archivos de diagnóstico originales documentan v18, no la nueva versión.
