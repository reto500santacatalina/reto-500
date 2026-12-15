const PREGUNTAS_SOCIALES = [
  {
    id: "SOC-01",
    area: "Sociales y Ciudadanas",
    subarea: "Constitución y Democracia",
    competencia: "Pensamiento social",
    contexto: "Los habitantes de un corregimiento de Santa Catalina llevan tres meses sin servicio continuo de agua potable. La comunidad decide presentar un mecanismo constitucional para proteger su derecho fundamental a la salud y a una vida digna.",
    pregunta: "¿Cuál es el mecanismo constitucional más adecuado e inmediato para este caso?",
    pista: "Busca el mecanismo creado en la Constitución de 1991 para proteger derechos fundamentales vulnerados de forma inmediata.",
    opciones: ["A. Un referendo derogatorio.", "B. Una acción de tutela.", "C. Un plebiscito municipal.", "D. Una moción de censura."],
    correcta: 1,
    explicacion: "La acción de tutela (artículo 86 de la Constitución) protege de manera inmediata los derechos fundamentales cuando son vulnerados o amenazados, incluyendo el acceso al agua potable ligado a la vida y la salud."
  },
  {
    id: "SOC-02",
    area: "Sociales y Ciudadanas",
    subarea: "Economía y Sociedad",
    competencia: "Interpretación y análisis de perspectivas",
    contexto: "Observa la siguiente tabla sobre la distribución de actividades económicas y uso del suelo en tres zonas rurales del norte de Bolívar:",
    grafico: `<table class="tabla-icfes">
      <tr><th>Zona</th><th>Actividad Principal</th><th>Principal Riesgo Ambiental</th></tr>
      <tr><td>Zona Costera (Galerazamba)</td><td>Salinas y pesca artesanal</td><td>Erosión marina y salinización</td></tr>
      <tr><td>Zona Ciénaga (Totumo)</td><td>Turismo y pesca</td><td>Sedimentación y tala de manglar</td></tr>
      <tr><td>Zona Interior (Loma Arena)</td><td>Agricultura y ganadería</td><td>Sequías estacionales</td></tr>
    </table>`,
    pregunta: "Si la administración municipal desea implementar una política de desarrollo sostenible diferenciada, ¿qué conclusión se apoya directamente en la tabla?",
    pista: "Compara las actividades y riesgos de cada fila: ¿todas las zonas enfrentan el mismo problema?",
    opciones: [
      "A. Todas las zonas deben reemplazar su economía actual por ganadería extensiva.",
      "B. Cada territorio requiere medidas ambientales específicas según su vocación productiva y ecosistema.",
      "C. La pesca artesanal es la única causa de los problemas ambientales en todo el municipio.",
      "D. La zona interior no necesita planes de gestión del agua durante el año."
    ],
    correcta: 1,
    explicacion: "La tabla evidencia vocaciones productivas y riesgos distintos en costa, ciénaga e interior, por lo que una política eficaz debe adaptarse a las particularidades de cada zona."
  },
  {
    id: "SOC-03",
    area: "Sociales y Ciudadanas",
    subarea: "Ramas del Poder Público",
    competencia: "Pensamiento social",
    contexto: "En un municipio colombiano, el alcalde presenta un proyecto de acuerdo para modificar el presupuesto anual destinado a infraestructura educativa. Para que este proyecto se convierta en norma municipal obligatoria, debe ser debatido y aprobado por otra corporación pública elegida por voto popular.",
    pregunta: "¿Cuál institución tiene la función constitucional de aprobar o negar dicho proyecto municipal?",
    pista: "Piensa en la corporación político-administrativa que ejerce control político y aprueba acuerdos en cada municipio.",
    opciones: ["A. La Corte Constitucional.", "B. El Concejo Municipal.", "C. La Fiscalía General de la Nación.", "D. La Registraduría Nacional."],
    correcta: 1,
    explicacion: "Los Concejos Municipales son las corporaciones administrativas de elección popular encargadas de debatir y aprobar los proyectos de acuerdo (como el presupuesto) presentados por el alcalde."
  },
  {
    id: "SOC-04",
    area: "Sociales y Ciudadanas",
    subarea: "Historia de Colombia",
    competencia: "Pensamiento reflexivo y sistémico",
    contexto: "La Constitución Política de Colombia de 1991 reemplazó a la de 1886 e introdujo cambios profundos en la organización del Estado y la sociedad.",
    pregunta: "¿Cuál de los siguientes principios fue una innovación central de la Constitución de 1991?",
    pista: "Recuerda cómo define el artículo 1° a Colombia y cómo reconoció la diversidad cultural y religiosa del país.",
    opciones: [
      "A. El establecimiento de una religión oficial única para toda la nación.",
      "B. El reconocimiento de Colombia como un Estado Social de Derecho, pluriétnico y multicultural.",
      "C. La eliminación de la elección popular de alcaldes y gobernadores.",
      "D. La concentración de todos los poderes públicos en el presidente de la República."
    ],
    correcta: 1,
    explicacion: "La Carta de 1991 definió a Colombia como Estado Social de Derecho, reconoció la diversidad étnica y cultural, consagró la libertad de cultos y amplió la democracia participativa."
  },
  {
    id: "SOC-05",
    area: "Sociales y Ciudadanas",
    subarea: "Participación Ciudadana",
    competencia: "Pensamiento social",
    contexto: "Un grupo de ciudadanos considera que el alcalde de su municipio ha incumplido gravemente el programa de gobierno que inscribió cuando fue elegido hace dos años.",
    pregunta: "¿Qué mecanismo de participación ciudadana permite a los votantes dar por terminado el mandato del alcalde antes de que cumpla su periodo?",
    pista: "Este mecanismo aplica exclusivamente para alcaldes y gobernadores cuando incumplen su plan de gobierno.",
    opciones: ["A. Cabildo abierto.", "B. Revocatoria del mandato.", "C. Consulta previa.", "D. Iniciativa legislativa."],
    correcta: 1,
    explicacion: "La revocatoria del mandato es el derecho político mediante el cual los ciudadanos pueden dar por terminado el mandato que le han conferido a un gobernador o a un alcalde."
  },
  {
    id: "SOC-06",
    area: "Sociales y Ciudadanas",
    subarea: "Multiperspectivismo",
    competencia: "Interpretación y análisis de perspectivas",
    contexto: "Ante la propuesta de construir una vía pavimentada que atraviesa una zona de reserva forestal: los transportadores afirman que reducirá costos y tiempos de viaje; los ambientalistas advierten sobre la fragmentación del hábitat de especies nativas.",
    pregunta: "¿Qué refleja esta situación en el análisis de conflictos sociales?",
    pista: "Observa si alguno de los grupos tiene una intención maliciosa o si ambos defienden intereses legítimos distintos.",
    opciones: [
      "A. Que el desarrollo económico y la conservación ambiental siempre son imposibles de dialogar.",
      "B. La existencia de diferentes actores con intereses y prioridades legítimas que requieren concertación.",
      "C. Que los transportadores desconocen las leyes nacionales de tránsito.",
      "D. Que los ambientalistas se oponen al bienestar económico de los campesinos."
    ],
    correcta: 1,
    explicacion: "El multiperspectivismo consiste en comprender que en los conflictos territoriales convergen visiones distintas (conectividad económica vs. protección ecológica) que demandan soluciones equilibradas."
  },
  {
    id: "SOC-07",
    area: "Sociales y Ciudadanas",
    subarea: "Geografía y Territorio",
    competencia: "Pensamiento social",
    contexto: "Durante el siglo XIX, la ubicación estratégica entre Cartagena y Barranquilla convirtió a las rutas del norte de Bolívar en corredores clave para el comercio y el transporte.",
    pregunta: "¿Qué impacto principal tuvo esta posición geográfica en las poblaciones de la zona?",
    pista: "Piensa en lo que ocurre cuando una comunidad está ubicada justo en medio de dos grandes puertos comerciales.",
    opciones: [
      "A. El aislamiento total respecto a las dinámicas comerciales del Caribe.",
      "B. El intercambio constante de productos agrícolas, sal y mercancías entre puertos.",
      "C. La desaparición completa de las actividades pesqueras tradicionales.",
      "D. La prohibición del tránsito fluvial en toda la región."
    ],
    correcta: 1,
    explicacion: "Estar entre dos puertos principales dinamizó el comercio local de sal, pescado y productos agrícolas hacia los mercados urbanos de Cartagena y Barranquilla."
  },
  {
    id: "SOC-08",
    area: "Sociales y Ciudadanas",
    subarea: "Derechos Humanos",
    competencia: "Pensamiento reflexivo y sistémico",
    contexto: "En una institución educativa se prohíbe el ingreso a clase a un estudiante por pertenecer a una comunidad religiosa minoritaria y usar una prenda distintiva de su fe.",
    pregunta: "¿Cuál derecho fundamental se está vulnerando directamente en esta situación?",
    pista: "Relaciona la prohibición por motivos de fe con los derechos consagrados en los artículos 18 y 19 de la Constitución.",
    opciones: [
      "A. Derecho a la propiedad privada.",
      "B. Libertad de cultos y derecho a la educación sin discriminación.",
      "C. Derecho de petición ante autoridades.",
      "D. Libertad de empresa y competencia."
    ],
    correcta: 1,
    explicacion: "La Constitución garantiza la libertad de cultos (art. 19) y el derecho a la educación en condiciones de igualdad y no discriminación (art. 13 y 67)."
  },
  {
    id: "SOC-09",
    area: "Sociales y Ciudadanas",
    subarea: "Economía y Globalización",
    competencia: "Pensamiento reflexivo y sistémico",
    contexto: "Cuando un país importa grandes cantidades de alimentos subsidiados a precios muy bajos, los consumidores urbanos pueden comprar más barato, pero muchos agricultores locales pierden competitividad y abandonan sus cultivos.",
    pregunta: "¿Cuál es una consecuencia directa de este fenómeno económico a mediano plazo?",
    pista: "Analiza qué ocurre con la producción nacional de comida si los campesinos locales dejan de sembrar.",
    opciones: [
      "A. El fortalecimiento inmediato de la soberanía alimentaria rural.",
      "B. El aumento de la dependencia alimentaria externa y el desempleo en el campo.",
      "C. La desaparición total de las importaciones agrícolas.",
      "D. El incremento automático de las exportaciones campesinas."
    ],
    correcta: 1,
    explicacion: "Si los productores locales quiebran por competencia desigual, disminuye la producción interna y el país depende cada vez más de alimentos extranjeros."
  },
  {
    id: "SOC-10",
    area: "Sociales y Ciudadanas",
    subarea: "Organismos de Control",
    competencia: "Pensamiento social",
    contexto: "Se descubren irregularidades en el manejo de recursos públicos destinados a la alimentación escolar de un municipio.",
    pregunta: "¿Cuál entidad del Estado colombiano tiene como función principal vigilar la gestión fiscal y el buen uso de los dineros públicos?",
    pista: "Distingue entre quien investiga delitos penales (Fiscalía), quien vigila funcionarios (Procuraduría) y quien vigila el dinero público.",
    opciones: [
      "A. La Contraloría General de la República.",
      "B. El Banco de la República.",
      "C. El Ministerio de Cultura.",
      "D. La Defensoría del Pueblo."
    ],
    correcta: 0,
    explicacion: "La Contraloría General de la República es el máximo órgano de control fiscal encargado de vigilar el uso adecuado de los recursos y bienes públicos."
  }
];
