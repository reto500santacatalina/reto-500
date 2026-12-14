const BANCO_PREGUNTAS = [
  // MATEMÁTICAS
  {
    id: "MAT-01",
    area: "Matemáticas",
    subarea: "Estadística y Probabilidad",
    competencia: "Interpretación y representación",
    contexto: "En la I.E.T. Agropecuaria de Santa Catalina se registró la producción de yuca (en toneladas) de 4 parcelas escolares durante el semestre: Parcela A: 12 t, Parcela B: 18 t, Parcela C: 15 t y Parcela D: 15 t.",
    pregunta: "¿Cuál es el promedio de producción por parcela en el semestre?",
    opciones: [
      "A. 12 toneladas",
      "B. 15 toneladas",
      "C. 16 toneladas",
      "D. 60 toneladas"
    ],
    correcta: 1
  },
  {
    id: "MAT-02",
    area: "Matemáticas",
    subarea: "Geometría y Medición",
    competencia: "Formulación y ejecución",
    contexto: "Un estanque piscícola en Galerazamba tiene forma rectangular de 20 metros de largo por 10 metros de ancho y una profundidad uniforme de 1.5 metros.",
    pregunta: "¿Cuál es el volumen máximo de agua que puede contener el estanque?",
    opciones: [
      "A. 30 metros cúbicos",
      "B. 200 metros cúbicos",
      "C. 300 metros cúbicos",
      "D. 450 metros cúbicos"
    ],
    correcta: 2
  },

  // LECTURA CRÍTICA
  {
    id: "LEC-01",
    area: "Lectura Crítica",
    subarea: "Textos Continuos Argumentativos",
    competencia: "Reflexión y evaluación",
    contexto: "«La conservación de los manglares en la ciénaga de Totumo no solo protege la biodiversidad marina, sino que actúa como una barrera natural indispensable frente a la erosión costera que amenaza a las comunidades vecinas».",
    pregunta: "Según el fragmento, ¿cuál es la función doble de los manglares?",
    opciones: [
      "A. Fomentar el turismo ecológico y la pesca industrial.",
      "B. Resguardar especies marinas y frenar el desgaste de la costa.",
      "C. Aumentar la salinidad del agua y evitar inundaciones urbanas.",
      "D. Sustituir las obras de ingeniería civil en las playas."
    ],
    correcta: 1
  },
  {
    id: "LEC-02",
    area: "Lectura Crítica",
    subarea: "Comprensión Literal e Inferencial",
    competencia: "Articulación de partes del texto",
    contexto: "«Aunque el acceso a internet en zonas rurales ha aumentado, la brecha digital persiste debido a la falta de dispositivos adecuados y alfabetización tecnológica en los hogares».",
    pregunta: "La palabra 'Aunque' al inicio de la oración introduce:",
    opciones: [
      "A. Una consecuencia directa del aumento de internet.",
      "B. Una condición necesaria para cerrar la brecha digital.",
      "C. Una concesión que contrasta un avance con un problema aún vigente.",
      "D. Una causa económica de la falta de dispositivos."
    ],
    correcta: 2
  },

  // SOCIALES Y CIUDADANAS
  {
    id: "SOC-01",
    area: "Sociales y Ciudadanas",
    subarea: "Constitución y Democracia",
    competencia: "Pensamiento social",
    contexto: "Los habitantes de un corregimiento de Santa Catalina llevan tres meses sin servicio continuo de agua potable. La comunidad decide presentar un mecanismo constitucional para proteger su derecho fundamental a la salud y a una vida digna.",
    pregunta: "¿Cuál es el mecanismo constitucional más adecuado e inmediato para este caso?",
    opciones: [
      "A. Un referendo derogatorio.",
      "B. Una acción de tutela.",
      "C. Un plebiscito municipal.",
      "D. Una moción de censura."
    ],
    correcta: 1
  },
  {
    id: "SOC-02",
    area: "Sociales y Ciudadanas",
    subarea: "Historia y Geografía de Colombia",
    competencia: "Interpretación y análisis de perspectivas",
    contexto: "Durante el siglo XIX, la ubicación estratégica entre Cartagena y Barranquilla convirtió a las rutas del norte de Bolívar en corredores clave para el comercio y el transporte fluvial y terrestre.",
    pregunta: "¿Qué impacto principal tuvo esta posición geográfica en los municipios de la zona?",
    opciones: [
      "A. El aislamiento total respecto a las políticas del gobierno central.",
      "B. El intercambio constante de productos agrícolas, sal y mercancías entre puertos.",
      "C. La desaparición completa de las actividades pesqueras tradicionales.",
      "D. La industrialización pesada temprana en todas las zonas rurales."
    ],
    correcta: 1
  },

  // CIENCIAS NATURALES
  {
    id: "CIE-01",
    area: "Ciencias Naturales",
    subarea: "Entorno Vivo (Ecosistemas)",
    competencia: "Explicación de fenómenos",
    contexto: "En las salinas de Galerazamba, ciertos microorganismos halófilos tiñen el agua de color rosado intenso cuando aumenta la concentración de sal por alta evaporación.",
    pregunta: "¿Por qué sobreviven estos microorganismos en condiciones donde otros morirían?",
    opciones: [
      "A. Porque realizan fotosíntesis sin necesidad de luz solar.",
      "B. Porque poseen adaptaciones celulares que evitan la deshidratación osmótica.",
      "C. Porque transforman la sal en oxígeno líquido.",
      "D. Porque carecen completamente de membrana celular."
    ],
    correcta: 1
  },
  {
    id: "CIE-02",
    area: "Ciencias Naturales",
    subarea: "Entorno Físico (Energía)",
    competencia: "Uso comprensivo del conocimiento científico",
    contexto: "Una institución educativa instala paneles solares en sus techos para alimentar los ventiladores y computadores de las aulas.",
    pregunta: "¿Qué transformación de energía ocurre principalmente en los paneles solares?",
    opciones: [
      "A. Energía térmica a energía mecánica.",
      "B. Energía lumínica (radiación solar) a energía eléctrica.",
      "C. Energía química a energía nuclear.",
      "D. Energía eólica a energía potencial."
    ],
    correcta: 1
  },

  // INGLÉS
  {
    id: "ING-01",
    area: "Inglés",
    subarea: "Avisos y Vocabulario Cotidiano",
    competencia: "Comprensión pragmática",
    contexto: "Notice at the school library door: 'PLEASE KEEP SILENCE. STUDENTS ARE TAKING AN EXAM.'",
    pregunta: "¿Dónde es más probable encontrar este aviso y qué indica?",
    opciones: [
      "A. En la cafetería; indica que está cerrada.",
      "B. En la biblioteca; pide no hacer ruido porque hay un examen.",
      "C. En la cancha; invita a los estudiantes a jugar.",
      "D. En la entrada del colegio; prohíbe el ingreso de padres."
    ],
    correcta: 1
  },
  {
    id: "ING-02",
    area: "Inglés",
    subarea: "Gramática y Estructuras",
    competencia: "Uso del lenguaje en contexto",
    contexto: "Complete the dialogue: Teacher: 'Have you finished your science project yet?' Student: 'No, I _____ working on it right now.'",
    pregunta: "¿Cuál opción completa correctamente la respuesta del estudiante?",
    opciones: [
      "A. is",
      "B. are",
      "C. am",
      "D. were"
    ],
    correcta: 2
  }
];
