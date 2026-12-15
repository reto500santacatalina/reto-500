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

  const panelAuth = document.getElementById('panel-auth');
  const panelInicio = document.getElementById('panel-inicio');
  const panelExamen = document.getElementById('panel-examen');
  let modoRegistro = false;

  document.getElementById('tab-login').addEventListener('click', () => {
    modoRegistro = false;
    document.getElementById('tab-login').className = 'btn-primary';
    document.getElementById('tab-registro').className = 'btn-secondary';
    document.getElementById('titulo-auth').textContent = 'Iniciar Sesión';
    document.getElementById('desc-auth').textContent = 'Ingresa tu Alias y tu PIN de 4 dígitos registrados.';
    document.getElementById('campos-registro').classList.add('hidden');
    document.getElementById('btn-ejecutar-auth').textContent = 'Entrar a Practicar';
  });

  document.getElementById('tab-registro').addEventListener('click', () => {
    modoRegistro = true;
    document.getElementById('tab-registro').className = 'btn-primary';
    document.getElementById('tab-login').className = 'btn-secondary';
    document.getElementById('titulo-auth').textContent = 'Crear Cuenta Nueva';
    document.getElementById('desc-auth').textContent = 'Regístrate una sola vez con un Alias y un PIN de 4 dígitos.';
    document.getElementById('campos-registro').classList.remove('hidden');
    document.getElementById('btn-ejecutar-auth').textContent = 'Registrarme y Entrar';
  });

  function renderEstadoSesion() {
    const p = JSON.parse(localStorage.getItem('reto500_perfil') || 'null');
    const infoEl = document.getElementById('info-sesion-activa');
    if (p && p.alias) {
      infoEl.textContent = `👤 ${p.alias} • ${p.grado}°-${p.salon}`;
      document.getElementById('bienvenida-estudiante').innerHTML =
        `Hola <strong>${p.alias}</strong> • ${p.institucion} (<strong>${p.grado}°-${p.salon}</strong>)`;
      panelAuth.classList.add('hidden');
      panelInicio.classList.remove('hidden');
    } else {
      infoEl.textContent = '👤 Sin sesión iniciada';
      panelAuth.classList.remove('hidden');
      panelInicio.classList.add('hidden');
    }
  }

  document.getElementById('btn-ejecutar-auth').addEventListener('click', async () => {
    const alias = document.getElementById('auth-alias').value.trim();
    const pin = document.getElementById('auth-pin').value.trim();
    if (!alias || pin.length !== 4) {
      alert('Escribe un Alias válido y un PIN numérico exacto de 4 dígitos.');
      return;
    }

    const btnAuth = document.getElementById('btn-ejecutar-auth');
    btnAuth.disabled = true;
    btnAuth.textContent = 'Verificando...';

    let respuesta;
    if (modoRegistro) {
      const institucion = document.getElementById('auth-institucion').value;
      const grado = document.getElementById('auth-grado').value;
      const salon = document.getElementById('auth-salon').value;
      respuesta = await SyncManager.registrarEstudiante({ alias, pin, institucion, grado, salon });
    } else {
      respuesta = await SyncManager.iniciarSesionEstudiante(alias, pin);
    }

    btnAuth.disabled = false;
    btnAuth.textContent = modoRegistro ? 'Registrarme y Entrar' : 'Entrar a Practicar';

    if (!respuesta.ok) {
      alert(respuesta.mensaje);
      return;
    }

    localStorage.setItem('reto500_perfil', JSON.stringify(respuesta.perfil));
    renderEstadoSesion();
  });

  document.getElementById('btn-cambiar-sesion').addEventListener('click', () => {
    localStorage.removeItem('reto500_perfil');
    document.getElementById('auth-alias').value = '';
    document.getElementById('auth-pin').value = '';
    panelExamen.classList.add('hidden');
    renderEstadoSesion();
    document.querySelector('[data-view="vista-simulacro"]').click();
  });

  renderEstadoSesion();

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
    const perfil = JSON.parse(localStorage.getItem('reto500_perfil') || 'null');
    if (!perfil || !perfil.alias) {
      alert('Inicia sesión primero con tu Alias y PIN.');
      return;
    }

    const nombre = perfil.alias;
    const pin = perfil.pin;
    const institucion = perfil.institucion;
    const grado = perfil.grado;
    const salon = perfil.salon;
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
