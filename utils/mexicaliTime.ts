
/**
 * Retorna la fecha actual en formato ISO ajustada a la zona horaria de Mexicali (America/Tijuana)
 */
export const getMexicaliISO = () => {
  const now = new Date();
  return now.toLocaleString("sv-SE", { timeZone: "America/Tijuana" }).replace(' ', 'T');
};

/**
 * Retorna solo la fecha actual (YYYY-MM-DD) en horario Mexicali
 */
export const getMexicaliDate = () => {
  return new Intl.DateTimeFormat('sv-SE', { 
    timeZone: 'America/Tijuana',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
};

/**
 * Retorna un objeto Date que representa el "Ahora" en Mexicali
 */
export const getMexicaliNow = () => {
  const iso = getMexicaliISO();
  return new Date(iso);
};
