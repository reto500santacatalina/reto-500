document.addEventListener('DOMContentLoaded', () => {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const views = document.querySelectorAll('.view');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      views.forEach(v => v.classList.remove('active'));
      btn.classList.add('active');
      const targetId = btn.dataset.view;
      document.getElementById(targetId).classList.add('active');

      if (targetId === 'vista-estudiante') Reportes.renderEstudiante();
      if (targetId === 'vista-institucion') Reportes.renderInstitucion();
      if (targetId === 'vista-municipio') Reportes.renderMunicipio();
    });
  });

  // Control dinámico de modalidades
  const selectModalidad = document.getElementById('select-modalidad');
  const descModalidad = document.getElementById('desc-modalidad');
  const grupoArea = document.getElementById('grupo-area');
  const grupoCodigo = document.getElementById('grupo-codigo');

  const descripciones = {
    reto_rapido: 'Entrenamiento ágil de 5 preguntas aleatorias para mantener el hábito de estudio sin afectar promedios oficiales.',
    mini_simulacro: 'Prueba balanceada con preguntas de las 5 áreas ICFES para medir tu evolución semanal y velocidad.',
    profundizacion: 'Enfoque intensivo en una sola área para detectar y corregir debilidades en subáreas específicas.',
    simulacro_general: 'Evaluación oficial controlada por el municipio (4–5 cortes al año). Define el ranking institucional y municipal.'
  };

  selectModalidad.addEventListener('change', () => {
    const mod = selectModalidad.value;
    descModalidad.textContent = descripciones[mod];
    grupoArea.classList.toggle('hidden', mod !== 'profundizacion');
    grupoCodigo.classList.toggle('hidden', mod !== 'simulacro_general');
  });

  let preguntasActuales = [];
  let indiceActual = 0;
  let respuestasUsuario = [];
  let datosEstudiante = {};

  const panelInicio = document.getElementById('panel-inicio');
  const panelExamen = document.getElementById('panel-examen');
  const btnIniciar = document.getElementById('btn-iniciar');
  const btnSiguiente = document.getElementById('btn-siguiente');

  function mezclar(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  btnIniciar.addEventListener('click', async () => {
    const nombre = document.getElementById('est-nombre').value.trim();
    if (!nombre) {
      alert('Por favor ingresa el nombre del estudiante.');
      return;
    }

    const institucion = document.getElementById('est-institucion').value;
    const grado = document.getElementById('est-grado').value;
    const modalidad = selectModalidad.value;
    let simulacroId = 'LIBRE';
    let areaEvaluada = 'TODAS';

    if (modalidad === 'simulacro_general') {
      const codigo = document.getElementById('codigo-simulacro').value;
      if (!codigo.trim()) {
        alert('Ingresa el código de autorización del Simulacro General.');
        return;
      }
      btnIniciar.disabled = true;
      btnIniciar.textContent = 'Verificando autorización...';
      const check = await SyncManager.validarSimulacroOficial(codigo);
      btnIniciar.disabled = false;
      btnIniciar.textContent = 'Comenzar Ahora';

      if (!check.valido) {
        alert(check.mensaje);
        return;
      }
      simulacroId = check.simulacro.id;
      preguntasActuales = [...BANCO_PREGUNTAS];
    } else if (modalidad === 'profundizacion') {
      areaEvaluada = document.getElementById('filtro-area').value;
      preguntasActuales = mezclar(BANCO_PREGUNTAS.filter(p => p.area === areaEvaluada));
    } else if (modalidad === 'reto_rapido') {
      preguntasActuales = mezclar(BANCO_PREGUNTAS).slice(0, 5);
    } else {
      // mini_simulacro
      preguntasActuales = mezclar(BANCO_PREGUNTAS);
    }

    if (preguntasActuales.length === 0) {
      alert('No hay preguntas cargadas aún para esta selección.');
      return;
    }

    datosEstudiante = { nombre, institucion, grado, modalidad, simulacroId, areaEvaluada };
    indiceActual = 0;
    respuestasUsuario = new Array(preguntasActuales.length).fill(null);

    panelInicio.classList.add('hidden');
    panelExamen.classList.remove('hidden');
    mostrarPregunta();
  });

  function mostrarPregunta() {
    const p = preguntasActuales[indiceActual];
    document.getElementById('contador-pregunta').textContent =
      `Pregunta ${indiceActual + 1} de ${preguntasActuales.length}`;
    document.getElementById('etiqueta-area').textContent = `${p.area} • ${p.subarea}`;
    document.getElementById('texto-contexto').textContent = p.contexto;
    document.getElementById('texto-pregunta').textContent = p.pregunta;

    const contenedor = document.getElementById('opciones-container');
    contenedor.innerHTML = '';

    p.opciones.forEach((opcion, idx) => {
      const btn = document.createElement('button');
      btn.className = 'opcion-btn';
      if (respuestasUsuario[indiceActual] === idx) btn.classList.add('selected');
      btn.textContent = opcion;
      btn.addEventListener('click', () => {
        respuestasUsuario[indiceActual] = idx;
        document.querySelectorAll('.opcion-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
      contenedor.appendChild(btn);
    });

    btnSiguiente.textContent = indiceActual === preguntasActuales.length - 1
      ? 'Finalizar y Ver Diagnóstico'
      : 'Siguiente';
  }

  btnSiguiente.addEventListener('click', () => {
    if (respuestasUsuario[indiceActual] === null) {
      alert('Selecciona una respuesta antes de continuar.');
      return;
    }

    if (indiceActual < preguntasActuales.length - 1) {
      indiceActual++;
      mostrarPregunta();
    } else {
      finalizarSimulacro();
    }
  });

  function finalizarSimulacro() {
    const areas = ['Matemáticas', 'Lectura Crítica', 'Sociales y Ciudadanas', 'Ciencias Naturales', 'Inglés'];
    const conteoAreas = {};
    areas.forEach(a => conteoAreas[a] = { aciertos: 0, total: 0 });

    const subareasFalladas = [];
    let aciertosTotales = 0;

    preguntasActuales.forEach((p, idx) => {
      const esCorrecta = respuestasUsuario[idx] === p.correcta;
      if (conteoAreas[p.area]) {
        conteoAreas[p.area].total++;
        if (esCorrecta) conteoAreas[p.area].aciertos++;
      }
      if (esCorrecta) {
        aciertosTotales++;
      } else {
        subareasFalladas.push({ area: p.area, subarea: p.subarea, competencia: p.competencia });
      }
    });

    const puntajesPorArea = {};
    areas.forEach(a => {
      const { aciertos, total } = conteoAreas[a];
      puntajesPorArea[a] = total > 0 ? Math.round((aciertos / total) * 100) : null;
    });

    let sumaPonderada = 0;
    let pesoTotal = 0;
    areas.forEach(a => {
      if (puntajesPorArea[a] !== null) {
        const peso = a === 'Inglés' ? 1 : 3;
        sumaPonderada += puntajesPorArea[a] * peso;
        pesoTotal += peso;
      }
    });

    const puntajeGlobal = pesoTotal > 0 ? Math.round((sumaPonderada / pesoTotal) * 5) : 0;

    const resultado = {
      ...datosEstudiante,
      puntajeGlobal,
      puntajesPorArea,
      subareasFalladas,
      aciertosTotales,
      totalPreguntas: preguntasActuales.length
    };

    DBOffline.guardarResultado(resultado);
    SyncManager.intentarSincronizar();

    panelExamen.classList.add('hidden');
    panelInicio.classList.remove('hidden');
    document.querySelector('[data-view="vista-estudiante"]').click();
  }
});
