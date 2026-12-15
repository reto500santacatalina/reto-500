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

  // Autocompletar perfil local sin pedir documentos de identidad
    function actualizarBarraSesion() {
    const p = JSON.parse(localStorage.getItem('reto500_perfil') || 'null');
    const infoEl = document.getElementById('info-sesion-activa');
    if (p && p.nombre) {
      infoEl.textContent = `👤 ${p.nombre} • ${p.grado}°-${p.salon} (${p.institucion.split(' ').slice(-2).join(' ')})`;
    } else {
      infoEl.textContent = '👤 Sin sesión iniciada';
    }
  }

  const perfilGuardado = JSON.parse(localStorage.getItem('reto500_perfil') || 'null');
  if (perfilGuardado) {
    document.getElementById('est-nombre').value = perfilGuardado.nombre || '';
    document.getElementById('est-pin').value = perfilGuardado.pin || '';
    document.getElementById('est-institucion').value = perfilGuardado.institucion || '';
    document.getElementById('est-grado').value = perfilGuardado.grado || '11';
    document.getElementById('est-salon').value = perfilGuardado.salon || 'A';
  }
  actualizarBarraSesion();

  document.getElementById('btn-cambiar-sesion')?.addEventListener('click', () => {
    localStorage.removeItem('reto500_perfil');
    document.getElementById('est-nombre').value = '';
    document.getElementById('est-pin').value = '';
    actualizarBarraSesion();
    document.querySelector('[data-view="vista-simulacro"]').click();
  });

  const selectModalidad = document.getElementById('select-modalidad');
  const descModalidad = document.getElementById('desc-modalidad');
  const grupoArea = document.getElementById('grupo-area');
  const grupoCodigo = document.getElementById('grupo-codigo');

  const descripciones = {
    reto_rapido: '5 preguntas aleatorias con pistas y explicación inmediata para estudio diario.',
    mini_simulacro: '15 preguntas aleatorias balanceadas (3 por área) con retroalimentación.',
    profundizacion: '10 preguntas aleatorias del área elegida con pistas y explicación paso a paso.',
    simulacro_general: 'Prueba oficial sin pistas ni ayudas (condiciones reales ICFES). Controlada por el municipio.'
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
  const btnPista = document.getElementById('btn-pista');
  const cajaPista = document.getElementById('caja-pista');
  const cajaExplicacion = document.getElementById('caja-explicacion');

  function mezclar(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  btnPista.addEventListener('click', () => {
    const p = preguntasActuales[indiceActual];
    cajaPista.textContent = `💡 Pista: ${p.pista || 'Analiza cuidadosamente los datos clave del enunciado antes de descartar opciones.'}`;
    cajaPista.classList.remove('hidden');
  });

  btnIniciar.addEventListener('click', async () => {
        const nombre = document.getElementById('est-nombre').value.trim();
    const pin = document.getElementById('est-pin').value.trim();
    if (!nombre || pin.length < 4) {
      alert('Ingresa tu nombre/alias y un PIN personal de 4 dígitos.');
      return;
    }

    const institucion = document.getElementById('est-institucion').value;
    const grado = document.getElementById('est-grado').value;
    const salon = document.getElementById('est-salon').value;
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
      const cuotas = check.simulacro.preguntas_por_area || {
        'Matemáticas': 5, 'Lectura Crítica': 5, 'Sociales y Ciudadanas': 5, 'Ciencias Naturales': 5, 'Inglés': 5
      };
      const ordenAreas = ['Matemáticas', 'Lectura Crítica', 'Sociales y Ciudadanas', 'Ciencias Naturales', 'Inglés'];
      preguntasActuales = ordenAreas.flatMap(area => {
        const limite = cuotas[area] || 5;
        return mezclar(BANCO_PREGUNTAS.filter(p => p.area === area)).slice(0, limite);
      });
    } else if (modalidad === 'profundizacion') {
      areaEvaluada = document.getElementById('filtro-area').value;
      preguntasActuales = mezclar(BANCO_PREGUNTAS.filter(p => p.area === areaEvaluada)).slice(0, 10);
    } else if (modalidad === 'reto_rapido') {
      preguntasActuales = mezclar(BANCO_PREGUNTAS).slice(0, 5);
    } else {
      const areas = ['Matemáticas', 'Lectura Crítica', 'Sociales y Ciudadanas', 'Ciencias Naturales', 'Inglés'];
      preguntasActuales = areas.flatMap(a => mezclar(BANCO_PREGUNTAS.filter(p => p.area === a)).slice(0, 3));
    }

    if (preguntasActuales.length === 0) {
      alert('Aún no hay preguntas cargadas en los archivos de materias.');
      return;
    }

        datosEstudiante = { nombre, pin_estudiante: pin, institucion, grado, salon, modalidad, simulacroId, areaEvaluada };
    localStorage.setItem('reto500_perfil', JSON.stringify({ nombre, pin, institucion, grado, salon }));
    actualizarBarraSesion();
    indiceActual = 0;
    respuestasUsuario = new Array(preguntasActuales.length).fill(null);

    panelInicio.classList.add('hidden');
    panelExamen.classList.remove('hidden');
    mostrarPregunta();
  });

  function mostrarPregunta() {
    const p = preguntasActuales[indiceActual];
    const esOficial = datosEstudiante.modalidad === 'simulacro_general';

    document.getElementById('contador-pregunta').textContent =
      `Pregunta ${indiceActual + 1} de ${preguntasActuales.length}`;
    document.getElementById('etiqueta-area').textContent = `${p.area} • ${p.subarea}`;
    document.getElementById('texto-contexto').textContent = p.contexto;

    const graficoEl = document.getElementById('contenedor-grafico');
    if (p.grafico) {
      graficoEl.innerHTML = p.grafico;
      graficoEl.classList.remove('hidden');
    } else if (p.imagen) {
      graficoEl.innerHTML = `<img src="${p.imagen}" alt="Gráfico de la pregunta">`;
      graficoEl.classList.remove('hidden');
    } else {
      graficoEl.innerHTML = '';
      graficoEl.classList.add('hidden');
    }

    document.getElementById('texto-pregunta').textContent = p.pregunta;

    cajaPista.classList.add('hidden');
    cajaExplicacion.classList.add('hidden');
    btnPista.classList.toggle('hidden', esOficial);

    const contenedor = document.getElementById('opciones-container');
    contenedor.innerHTML = '';

    p.opciones.forEach((opcion, idx) => {
      const btn = document.createElement('button');
      btn.className = 'opcion-btn';
      btn.textContent = opcion;

      btn.addEventListener('click', () => {
        if (!esOficial && respuestasUsuario[indiceActual] !== null) return;

        respuestasUsuario[indiceActual] = idx;
        const todosBtns = document.querySelectorAll('.opcion-btn');
        todosBtns.forEach(b => b.classList.remove('selected', 'correcta', 'incorrecta'));

        if (esOficial) {
          btn.classList.add('selected');
        } else {
          const acierto = idx === p.correcta;
          btn.classList.add(acierto ? 'correcta' : 'incorrecta');
          if (!acierto && todosBtns[p.correcta]) {
            todosBtns[p.correcta].classList.add('correcta');
          }
          cajaExplicacion.className = acierto ? 'caja-explicacion' : 'caja-explicacion error';
          cajaExplicacion.innerHTML = `
            <strong>${acierto ? '✅ ¡Correcto!' : '❌ Respuesta incorrecta.'}</strong><br>
            ${p.explicacion || 'La opción marcada corresponde al análisis correcto de la competencia evaluada.'}
          `;
          cajaExplicacion.classList.remove('hidden');
        }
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

    DBOffline.guardarResultado({
      ...datosEstudiante,
      puntajeGlobal,
      puntajesPorArea,
      subareasFalladas,
      aciertosTotales,
      totalPreguntas: preguntasActuales.length
    });
    SyncManager.intentarSincronizar();

    panelExamen.classList.add('hidden');
    panelInicio.classList.remove('hidden');
    document.querySelector('[data-view="vista-estudiante"]').click();
  }
});
