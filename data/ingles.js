const PREGUNTAS_INGLES = [
  {
    id: "ING-01",
    area: "Inglés",
    subarea: "Parte 1: Avisos y Lugares",
    competencia: "Comprensión pragmática",
    contexto: "Notice on a door: 'PLEASE KEEP SILENCE. STUDENTS ARE TAKING AN EXAM.'",
    pregunta: "Where can you see this sign?",
    pista: "Busca palabras clave: 'silence' (silencio) y 'exam' (examen).",
    opciones: ["A. In a school hallway.", "B. At a soccer stadium.", "C. Inside a bus.", "D. At a beach."],
    correcta: 0,
    explicacion: "El aviso pide silencio porque los estudiantes están presentando un examen, lo cual ocurre en el pasillo o puerta de un salón escolar ('In a school hallway')."
  },
  {
    id: "ING-02",
    area: "Inglés",
    subarea: "Parte 1: Avisos y Lugares",
    competencia: "Comprensión pragmática",
    contexto: "Sign at the coast: 'DANGER: STRONG CURRENTS. DO NOT SWIM BEYOND THE RED FLAGS.'",
    pregunta: "Where would you find this warning?",
    pista: "'Swim' significa nadar y 'red flags' son banderas rojas de advertencia.",
    opciones: ["A. In a library.", "B. At a beach.", "C. In a hospital.", "D. In a supermarket."],
    correcta: 1,
    explicacion: "Las advertencias sobre corrientes fuertes ('strong currents') y prohibición de nadar más allá de las banderas rojas pertenecen a una playa ('At a beach')."
  },
  {
    id: "ING-03",
    area: "Inglés",
    subarea: "Parte 2: Vocabulario y Definiciones",
    competencia: "Conocimiento lexical",
    contexto: "Read the description: 'This person grows vegetables, fruits, or raises animals on the land to produce food.'",
    pregunta: "Which word matches this description?",
    pista: "Relaciona 'grows vegetables' (cultiva vegetales) y 'raises animals' (cría animales) con una profesión.",
    opciones: ["A. A pilot.", "B. A farmer.", "C. A dentist.", "D. A mechanic."],
    correcta: 1,
    explicacion: "Un agricultor o granjero ('farmer') es la persona que cultiva la tierra y cría animales para producir alimentos."
  },
  {
    id: "ING-04",
    area: "Inglés",
    subarea: "Parte 3: Conversaciones Cortas",
    competencia: "Comprensión comunicativa",
    contexto: "Complete the conversation: Student A: 'Excuse me, what time does the science class start?'",
    pregunta: "Choose the best response for Student B:",
    pista: "La pregunta empieza con 'What time...' (¿A qué hora...?), así que la respuesta debe mencionar una hora.",
    opciones: ["A. In the laboratory.", "B. At ten o'clock.", "C. Yes, I like science.", "D. With Mr. Gómez."],
    correcta: 1,
    explicacion: "A la pregunta '¿A qué hora empieza la clase?', la respuesta lógica y directa es la hora exacta: 'At ten o'clock' (A las diez en punto)."
  },
  {
    id: "ING-05",
    area: "Inglés",
    subarea: "Parte 3: Conversaciones Cortas",
    competencia: "Comprensión comunicativa",
    contexto: "Complete the dialogue: Friend 1: 'I forgot my pencil at home today.'",
    pregunta: "Choose the most polite and helpful response:",
    pista: "Un amigo dice que olvidó su lápiz; busca una respuesta en la que le ofrezcas prestarle uno.",
    opciones: [
      "A. Don't worry, you can borrow mine.",
      "B. Yesterday was Monday.",
      "C. My house is very big.",
      "D. I never eat breakfast."
    ],
    correcta: 0,
    explicacion: "'Don't worry, you can borrow mine' significa 'No te preocupes, puedes tomar prestado el mío', lo cual responde de forma natural al problema."
  },
  {
    id: "ING-06",
    area: "Inglés",
    subarea: "Parte 4: Gramática en Contexto",
    competencia: "Uso del lenguaje",
    contexto: "Complete the sentence: 'Maria _____ to school by bicycle every morning because she lives nearby.'",
    pregunta: "Select the correct verb form:",
    pista: "'Every morning' indica rutina (Presente Simple) y 'Maria' es tercera persona singular (she).",
    opciones: ["A. go", "B. goes", "C. going", "D. gone"],
    correcta: 1,
    explicacion: "En Presente Simple, para terceras personas del singular (he, she, it) se agrega '-es' al verbo 'go': 'Maria goes'."
  },
  {
    id: "ING-07",
    area: "Inglés",
    subarea: "Parte 4: Gramática en Contexto",
    competencia: "Uso del lenguaje",
    contexto: "Complete the sentence: 'Last weekend, our school team _____ the regional soccer tournament.'",
    pregunta: "Select the correct past tense verb:",
    pista: "La expresión 'Last weekend' (el fin de semana pasado) indica que la acción ya terminó en el pasado.",
    opciones: ["A. win", "B. wins", "C. won", "D. winning"],
    correcta: 2,
    explicacion: "'Last weekend' exige pasado simple. El pasado irregular del verbo 'win' (ganar) es 'won'."
  },
  {
    id: "ING-08",
    area: "Inglés",
    subarea: "Parte 5: Comprensión Literal de Textos",
    competencia: "Lectura literal",
    contexto: "Read the text: 'Sea turtles return to the exact same beaches where they were born to lay their eggs. Unfortunately, bright artificial lights near the shore can confuse baby turtles when they try to find the ocean at night.'",
    pregunta: "According to the text, what problem do artificial lights cause for baby sea turtles?",
    pista: "Busca en la segunda oración qué efecto tienen las luces brillantes ('bright artificial lights') sobre las crías.",
    opciones: [
      "A. They make the sand too cold for the eggs.",
      "B. They confuse the baby turtles when looking for the sea.",
      "C. They attract big sharks to the beach.",
      "D. They prevent adult turtles from swimming."
    ],
    correcta: 1,
    explicacion: "El texto dice textualmente que las luces brillantes cerca de la orilla confunden a las tortugas bebés ('can confuse baby turtles') cuando intentan encontrar el océano."
  },
  {
    id: "ING-09",
    area: "Inglés",
    subarea: "Parte 6: Comprensión Inferencial",
    competencia: "Lectura crítica en inglés",
    contexto: "Read the text: 'Learning a second language opens doors to international scholarships, better job opportunities, and cultural exchange. Even practicing fifteen minutes a day makes a significant difference over a year.'",
    pregunta: "What is the author's main message in this paragraph?",
    pista: "Observa la combinación entre los beneficios de aprender otro idioma y la recomendación de practicar 15 minutos diarios.",
    opciones: [
      "A. Only people who travel abroad can learn English.",
      "B. Consistent daily practice helps people gain valuable academic and career benefits.",
      "C. Fifteen minutes of study is completely useless.",
      "D. Scholarships do not require language skills."
    ],
    correcta: 1,
    explicacion: "El autor destaca las oportunidades académicas/laborales de un segundo idioma y resalta que la constancia diaria ('fifteen minutes a day') logra grandes resultados."
  },
  {
    id: "ING-10",
    area: "Inglés",
    subarea: "Parte 7: Conectores y Gramática Avanzada",
    competencia: "Cohesión textual",
    contexto: "Complete the text: 'We wanted to visit the mud volcano in the afternoon; _____, heavy rain forced us to stay at the hotel.'",
    pregunta: "Choose the best connector:",
    pista: "Querían visitar el volcán, pero la lluvia los obligó a quedarse en el hotel (contraste).",
    opciones: ["A. therefore", "B. however", "C. for example", "D. similarly"],
    correcta: 1,
    explicacion: "'However' (sin embargo) introduce un contraste entre el plan inicial (visitar el volcán) y el obstáculo inesperado (la fuerte lluvia)."
  }
];
