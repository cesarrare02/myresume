export const formatDate = (
  fecha: string | Date,
  locale: string = 'en-US'
): string => {
  const fechaObj = typeof fecha === 'string' ? new Date(fecha) : fecha;

  return fechaObj.toLocaleDateString(locale, {
    month: 'short',
    year: 'numeric',
  });
};
