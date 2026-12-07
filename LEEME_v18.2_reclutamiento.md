# Validación v18.2 — reclutamiento público y estudiantil

Parche sobre v18.1, validada con los cuatro CSV de prueba. Sustituir index.html, validacion-config.js y validacion-grupos.js en la raíz del repositorio (no sustituir el repositorio completo). Conservar el resto de archivos. Instalar preferentemente sin sesiones activas. No republicar desde ExpBuilder ni cambiar el experimento, batch, timeout o IndexedDB.

## Enlaces

- General: https://webexperimentsunam.github.io/jucios_morales_validation/
- Investigador 01 público: https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-01
- Estudiante sin reclutador: https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-01
- Investigador 01, grupo 01: https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-01&reclutador=inv-01
- Investigador 02, grupo 01: https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-01&reclutador=inv-02
- Investigador 01, grupo 02: https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-02&reclutador=inv-01

Se mantienen los diez códigos inv-01 a inv-10 y los dos grupos configurados en v18.1. Las claves y etiquetas se editan en validacion-config.js. Mantener una tabla privada de correspondencias entre códigos e investigadores; no reutilizar ni retirar códigos de sesiones activas.

## Metadatos

`vm_reclutador`, `vm_modalidad`, `vm_curso`, `vm_etiqueta_curso`, `vm_codigo_participacion` y `vm_prueba` permanecen como antes, sin columnas nuevas. Se permite un reclutador válido tanto en modalidad pública como en estudiante. Los folios, la pantalla de confirmación y el modo de prueba no cambian. El código se fija por sessionId al iniciar la sesión y se conserva al reentrar; si se omite en una sesión existente se conserva el original. No se permite cambiarlo ni asignarlo retroactivamente a una sesión sin reclutador. Tampoco se permite cambiar modalidad, curso explícito o modo de prueba de una sesión iniciada. La clave local permanece idéntica para compatibilidad con sesiones previas. El código identifica la procedencia del enlace, no autentica al investigador o al participante.

## Pruebas después de instalar

Usar perfiles independientes o cerrar todas las ventanas de incógnito entre pruebas. Comprobar que el CSV contiene el código de reclutador, modalidad, curso y folio en todas las filas y que el folio coincide con la pantalla de confirmación.

- https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-01&reclutador=inv-01&prueba=3
- https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-01&reclutador=inv-02&prueba=3
- https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-02&reclutador=inv-01&prueba=3
- https://webexperimentsunam.github.io/jucios_morales_validation/?reclutador=inv-01&prueba=3
- https://webexperimentsunam.github.io/jucios_morales_validation/?modalidad=estudiante&curso=grupo-01&prueba=3
- https://webexperimentsunam.github.io/jucios_morales_validation/?prueba=3

Excluir `vm_prueba=true` y las pruebas técnicas anteriores identificadas de la muestra real. Contabilizar sesiones únicas completas y elegibles por reclutador, separar modalidad y curso, y contabilizar abandonos aparte.

## Verificación local

11 grupos de pruebas de Node con localStorage, DOM y jsPsych simulados: los 10 códigos públicos y las 20 combinaciones de grupos y reclutadores, folios, pilotos, reentrada, sesiones antiguas y enlaces inválidos. Sintaxis de todos los scripts inline y los módulos modificados correcta. Comparación binaria: index.html idéntico al de v18.1 salvo tres referencias de versión/cache. Se conserva el script generado completo, incluyendo los ensayos y el protocolo de guardado. No se hizo ejecución real de jsPsych ni exportación a Drive en esta versión; se deben verificar tras instalar el parche. No se modificaron los archivos de diagnóstico de la versión anterior.
