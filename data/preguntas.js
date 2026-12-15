const BANCO_PREGUNTAS = [
  ...(typeof PREGUNTAS_MATEMATICAS !== 'undefined' ? PREGUNTAS_MATEMATICAS : []),
  ...(typeof PREGUNTAS_LECTURA !== 'undefined' ? PREGUNTAS_LECTURA : []),
  ...(typeof PREGUNTAS_SOCIALES !== 'undefined' ? PREGUNTAS_SOCIALES : []),
  ...(typeof PREGUNTAS_CIENCIAS !== 'undefined' ? PREGUNTAS_CIENCIAS : []),
  ...(typeof PREGUNTAS_INGLES !== 'undefined' ? PREGUNTAS_INGLES : [])
];
