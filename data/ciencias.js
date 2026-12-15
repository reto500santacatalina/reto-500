const PREGUNTAS_CIENCIAS = [
  {
    id: "CIE-01",
    area: "Ciencias Naturales",
    subarea: "Entorno Vivo (Ecosistemas)",
    competencia: "Explicación de fenómenos",
    contexto: "En las salinas de Galerazamba, ciertos microorganismos halófilos tiñen el agua de color rosado intenso cuando aumenta la concentración de sal por alta evaporación.",
    pregunta: "¿Por qué sobreviven estos microorganismos en condiciones salinas donde otros morirían?",
    pista: "Piensa en el fenómeno de ósmosis: cuando hay mucha sal afuera de la célula, el agua tiende a salir de ella.",
    opciones: [
      "A. Porque realizan fotosíntesis sin necesidad de luz solar.",
      "B. Porque poseen adaptaciones celulares que evitan la deshidratación osmótica.",
      "C. Porque transforman la sal en oxígeno líquido.",
      "D. Porque carecen completamente de membrana celular."
    ],
    correcta: 1,
    explicacion: "Los organismos halófilos acumulan solutos compatibles dentro de su citoplasma para equilibrar la presión osmótica externa y evitar perder agua."
  },
  {
    id: "CIE-02",
    area: "Ciencias Naturales",
    subarea: "Entorno Físico (Gráficas)",
    competencia: "Indagación",
    contexto: "Un grupo de estudiantes midió la temperatura del agua en un recipiente calentado en el laboratorio durante 10 minutos y obtuvo la siguiente gráfica:",
    grafico: `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
      <line x1="45" y1="140" x2="300" y2="140" stroke="#334155" stroke-width="2"/>
      <line x1="45" y1="20" x2="45" y2="140" stroke="#334155" stroke-width="2"/>
      <polyline points="45,120 130,40 280,40" fill="none" stroke="#1e40af" stroke-width="3"/>
      <circle cx="45" cy="120" r="4" fill="#dc2626"/>
      <circle cx="130" cy="40" r="4" fill="#dc2626"/>
      <circle cx="280" cy="40" r="4" fill="#dc2626"/>
      <text x="12" y="124" font-size="11" fill="#334155">25°C</text>
      <text x="8" y="44" font-size="11" fill="#334155">100°C</text>
      <text x="40" y="156" font-size="11" fill="#334155">0 min</text>
      <text x="120" y="156" font-size="11" fill="#334155">4 min</text>
      <text x="260" y="156" font-size="11" fill="#334155">10 min</text>
      <text x="155" y="32" font-size="11" font-weight="bold" fill="#1e40af">Tramo horizontal (ebullición)</text>
    </svg>`,
    pregunta: "Según la gráfica, ¿qué ocurre con el calor suministrado entre el minuto 4 y el minuto 10?",
    pista: "Observa que entre el minuto 4 y el 10 la temperatura se mantiene constante en 100°C aunque el mechero sigue encendido.",
    opciones: [
      "A. El mechero se apagó y el agua comenzó a enfriarse.",
      "B. La energía térmica se utiliza para el cambio de estado de líquido a gas sin aumentar la temperatura.",
      "C. El agua alcanzó su punto de congelación.",
      "D. La masa del agua aumentó al doble."
    ],
    correcta: 1,
    explicacion: "Durante un cambio de fase (ebullición a 100°C), toda la energía absorbida (calor latente) rompe enlaces intermoleculares para pasar de líquido a vapor sin elevar la temperatura."
  },
  {
    id: "CIE-03",
    area: "Ciencias Naturales",
    subarea: "Entorno Físico (Energía)",
    competencia: "Uso comprensivo del conocimiento científico",
    contexto: "Una institución educativa instala paneles solares fotovoltaicos en sus techos para alimentar los ventiladores y computadores de las aulas.",
    pregunta: "¿Qué transformación de energía ocurre directamente en las celdas del panel solar?",
    pista: "Identifica qué tipo de energía llega del Sol a las celdas y qué tipo de energía viaja por los cables hacia los ventiladores.",
    opciones: [
      "A. Energía térmica a energía mecánica.",
      "B. Energía lumínica (radiación solar) a energía eléctrica.",
      "C. Energía química a energía nuclear.",
      "D. Energía eólica a energía potencial."
    ],
    correcta: 1,
    explicacion: "Las celdas fotovoltaicas convierten directamente los fotones de la luz solar (energía lumínica/radiante) en corriente eléctrica."
  },
  {
    id: "CIE-04",
    area: "Ciencias Naturales",
    subarea: "Entorno Químico (Mezclas)",
    competencia: "Uso comprensivo del conocimiento científico",
    contexto: "En un laboratorio escolar se tiene una mezcla heterogénea de agua con arena fina y se desea separar ambos componentes de forma sencilla.",
    pregunta: "¿Cuál método físico de separación es el más adecuado para separar la arena del agua?",
    pista: "La arena es un sólido insoluble que no pasa a través de poros muy pequeños, mientras que el agua sí.",
    opciones: ["A. Destilación fraccionada.", "B. Filtración.", "C. Cromatografía de gases.", "D. Sublimación."],
    correcta: 1,
    explicacion: "La filtración permite retener las partículas sólidas insolubles (arena) en el papel filtro mientras el líquido (agua) atraviesa el medio poroso."
  },
  {
    id: "CIE-05",
    area: "Ciencias Naturales",
    subarea: "Ciencia, Tecnología y Sociedad",
    competencia: "Explicación de fenómenos",
    contexto: "El uso excesivo de fertilizantes nitrogenados en cultivos cercanos a cuerpos de agua provoca el crecimiento acelerado de algas en la superficie (eutrofización), bloqueando el paso de luz solar hacia el fondo.",
    pregunta: "¿Cuál es la principal consecuencia de este fenómeno para los peces que habitan en el fondo del cuerpo de agua?",
    pista: "Si no llega luz al fondo, las plantas acuáticas profundas no pueden hacer fotosíntesis ni liberar oxígeno.",
    opciones: [
      "A. Aumenta la disponibilidad de oxígeno disuelto en el fondo.",
      "B. Disminuye el oxígeno disuelto y mueren por asfixia.",
      "C. Se vuelven resistentes a los metales pesados.",
      "D. Aumenta la transparencia del agua en toda la laguna."
    ],
    correcta: 1,
    explicacion: "Al bloquearse la luz y descomponerse las algas muertas, las bacterias consumen el oxígeno disuelto del agua, provocando hipoxia y muerte de peces."
  },
  {
    id: "CIE-06",
    area: "Ciencias Naturales",
    subarea: "Entorno Vivo (Genética)",
    competencia: "Uso comprensivo del conocimiento científico",
    contexto: "En una especie de planta cultivada, el alelo para tallo alto (T) es dominante sobre el alelo para tallo enano (t). Se cruzan dos plantas heterocigotas (Tt × Tt).",
    pregunta: "¿Cuál es la probabilidad de obtener una planta descendiente con tallo enano (tt)?",
    pista: "Haz un cuadro de Punnett de 2×2 cruzando T y t de cada padre (TT, Tt, Tt, tt).",
    opciones: ["A. 0%", "B. 25%", "C. 50%", "D. 75%"],
    correcta: 1,
    explicacion: "El cruce Tt × Tt produce 4 combinaciones posibles: 1 TT (25%), 2 Tt (50%) y 1 tt (25%). Solo el genotipo homocigoto recesivo (tt) expresa tallo enano."
  },
  {
    id: "CIE-07",
    area: "Ciencias Naturales",
    subarea: "Entorno Físico (Mecánica)",
    competencia: "Explicación de fenómenos",
    contexto: "Un bus intermunicipal viaja por una carretera recta a velocidad constante de 70 km/h y frena bruscamente ante un obstáculo. Los pasajeros sienten que sus cuerpos se inclinan hacia adelante.",
    pregunta: "¿Qué ley física explica este movimiento de los pasajeros hacia adelante?",
    pista: "Recuerda la primera ley de Newton sobre la tendencia de los cuerpos a mantener su estado de movimiento.",
    opciones: [
      "A. Ley de gravitación universal.",
      "B. Primera ley de Newton (Principio de inercia).",
      "C. Ley de conservación de la carga eléctrica.",
      "D. Principio de Arquímedes."
    ],
    correcta: 1,
    explicacion: "Por inercia (Primera Ley de Newton), los cuerpos de los pasajeros tienden a conservar la velocidad de 70 km/h que llevaban antes de que el bus frenara."
  },
  {
    id: "CIE-08",
    area: "Ciencias Naturales",
    subarea: "Entorno Químico (pH y Acidez)",
    competencia: "Indagación",
    contexto: "Un agricultor mide el pH del suelo de su parcela y obtiene un valor de 4,5 (suelo muy ácido), lo cual impide que sus cultivos absorban nutrientes adecuadamente.",
    pregunta: "¿Qué tipo de sustancia debe agregar al suelo para neutralizar parte de esa acidez y acercar el pH a 7?",
    pista: "En química, un ácido se neutraliza agregando una sustancia básica o alcalina (como cal agrícola).",
    opciones: [
      "A. Un ácido fuerte como ácido clorhídrico.",
      "B. Una sustancia básica o alcalina (como hidróxido de calcio / cal).",
      "C. Agua destilada neutra exclusivamente.",
      "D. Vinagre diluido."
    ],
    correcta: 1,
    explicacion: "Una reacción de neutralización requiere una base (alcalina) para elevar el pH ácido (4,5) hacia valores cercanos a la neutralidad (6,5–7,0)."
  },
  {
    id: "CIE-09",
    area: "Ciencias Naturales",
    subarea: "Entorno Vivo (Célula)",
    competencia: "Uso comprensivo del conocimiento científico",
    contexto: "Al observar dos muestras celulares al microscopio, el estudiante nota que la Muestra 1 tiene pared celular rígida y cloroplastos verdes, mientras que la Muestra 2 carece de ambas estructuras.",
    pregunta: "¿A qué tipo de organismos corresponden las muestras 1 y 2 respectivamente?",
    pista: "Los cloroplastos realizan fotosíntesis y son exclusivos de los organismos autótrofos vegetales.",
    opciones: [
      "A. Muestra 1: célula animal; Muestra 2: célula vegetal.",
      "B. Muestra 1: célula vegetal; Muestra 2: célula animal.",
      "C. Ambas muestras son células bacterianas sin núcleo.",
      "D. Ambas muestras pertenecen a hongos."
    ],
    correcta: 1,
    explicacion: "La pared celular de celulosa y los cloroplastos son organelos característicos de las células vegetales, ausentes en las células animales."
  },
  {
    id: "CIE-10",
    area: "Ciencias Naturales",
    subarea: "Entorno Físico (Ondas)",
    competencia: "Explicación de fenómenos",
    contexto: "Durante una tormenta eléctrica, una persona observa primero el resplandor del relámpago y varios segundos después escucha el sonido del trueno, aunque ambos ocurren en el mismo instante.",
    pregunta: "¿Por qué se percibe primero el relámpago y después el trueno?",
    pista: "Compara la velocidad de la luz (300.000 km/s) con la velocidad del sonido en el aire (~340 m/s).",
    opciones: [
      "A. Porque el trueno se produce mucho tiempo después que el rayo.",
      "B. Porque la luz viaja a una velocidad muchísimo mayor que el sonido en el aire.",
      "C. Porque las ondas sonoras viajan en el vacío más rápido que la luz.",
      "D. Porque el ojo humano procesa estímulos más lento que el oído."
    ],
    correcta: 1,
    explicacion: "La luz viaja a ~300.000 km/s (llega casi instantáneamente), mientras que el sonido viaja a ~340 m/s en el aire, tardando unos 3 segundos por cada kilómetro."
  }
];
