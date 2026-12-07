/* Validación — configuración de grupos para verificación docente.
   Estas claves son ejemplos: reemplazar/añadir claves según cursos reales.
   No activa acreditación automática ni modifica el número de ensayos. */
window.VALIDACION_CURSOS = Object.freeze({
  'grupo-01': { etiqueta: 'Grupo 01' },
  'grupo-02': { etiqueta: 'Grupo 02' }
});

/* Reclutamiento público y estudiantil: asignar cada código a un investigador en una
   tabla privada. No incluir nombres ni reutilizar códigos. */
window.VALIDACION_RECLUTADORES = Object.freeze({
  'inv-01': true,
  'inv-02': true,
  'inv-03': true,
  'inv-04': true,
  'inv-05': true,
  'inv-06': true,
  'inv-07': true,
  'inv-08': true,
  'inv-09': true,
  'inv-10': true
});
