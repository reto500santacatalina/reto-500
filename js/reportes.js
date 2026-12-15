const Reportes = {
  PINES: {
    'I.E.T. Agropecuaria Felipe Santiago Escobar': 'FSE2026',
    'I.E. Académica y Técnica de Loma Arena': 'LOMA2026',
    'I.E.T. Acuícola Miguel Nevado de Galerazamba': 'GALERA2026',
    'MUNICIPIO': 'CATALINA500'
  },
  institucionesDesbloqueadas: new Set(),
  accesoConcedidoMuni: false,

  async obtenerDatasetGlobal() {
    const locales = DBOffline.obtenerTodos();
    const nube = await SyncManager.obtenerDatosNube();
    if (!nube) return { datos: locales, fuente: 'Modo Offline (solo este dispositivo)' };

    const mapa = new Map();
    nube.forEach(item => mapa.set(item.id, item));
    locales.forEach(item => {
      if (!mapa.has(item.id)) mapa.set(item.id, item);
    });
    return { datos: Array.from(mapa.values()), fuente: 'Nube Municipal en Tiempo Real' };
  },

  filtrarPorTipo(datos, filtro) {
    if (filtro === 'simulacro_general') return datos.filter(r => r.modalidad === 'simulacro_general');
    if (filtro === 'PRACTICA') return datos.filter(r => r.modalidad !== 'simulacro_general');
    return datos;
  },

    async obtenerResultadosEstudianteActivo() {
    let perfil = JSON.parse(localStorage.getItem('reto500_perfil') || 'null');
    if (!perfil || !perfil.nombre || !perfil.pin) {
      const nombre = prompt('Inicia sesión para ver tu diagnóstico.\nEscribe tu Nombre o Alias exacto:');
      if (!nombre || !nombre.trim()) return null;
      const pin = prompt('Escribe tu PIN personal de 4 dígitos:');
      if (!pin || pin.trim().length < 4) return null;
      const institucion = document.getElementById('est-institucion').value;
      const grado = document.getElementById('est-grado').value;
      const salon = document.getElementById('est-salon').value;
      perfil = { nombre: nombre.trim(), pin: pin.trim(), institucion, grado, salon };
      localStorage.setItem('reto500_perfil', JSON.stringify(perfil));
    }

    const { datos } = await this.obtenerDatasetGlobal();
    const propios = datos.filter(r =>
      (r.nombre || '').trim().toLowerCase() === perfil.nombre.toLowerCase() &&
      String(r.pin_estudiante || '0000') === String(perfil.pin)
    );
    return { perfil, propios };
  },

  async renderEstudiante() {
    const scoreEl = document.getElementById('puntaje-global');
    const oficialEl = document.getElementById('puntaje-oficial');
    const barrasEl = document.getElementById('barras-areas');
    const debilidadesEl = document.getElementById('lista-debilidades');
    const subtituloEl = document.getElementById('subtitulo-estudiante');

    const sesion = await this.obtenerResultadosEstudianteActivo();
    if (!sesion) {
      subtituloEl.textContent = '🔒 Inicia sesión con tu Alias y PIN de 4 dígitos para ver tus resultados.';
      scoreEl.textContent = '--';
      oficialEl.textContent = '--';
      barrasEl.innerHTML = '<p class="desc">Debes iniciar sesión o completar tu primer reto para ver tu diagnóstico personal.</p>';
      debilidadesEl.innerHTML = '';
      return;
    }

    const { perfil, propios } = sesion;
    subtituloEl.textContent = `Estudiante: ${perfil.nombre} • ${perfil.institucion} (${perfil.grado}°-${perfil.salon})`;

    if (!propios.length) {
      scoreEl.textContent = '0';
      oficialEl.textContent = '--';
      barrasEl.innerHTML = '<p class="desc">No tienes pruebas registradas aún con este Alias y PIN. ¡Realiza tu primer reto en la pestaña Practicar!</p>';
      debilidadesEl.innerHTML = '';
      return;
    }

    // Ordenar del más antiguo al más reciente
    propios.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
    const ultimo = propios[propios.length - 1];
    const oficiales = propios.filter(r => r.modalidad === 'simulacro_general');
    const ultimoOficial = oficiales.length ? oficiales[oficiales.length - 1] : null;

    scoreEl.textContent = ultimo.puntajeGlobal;
    oficialEl.textContent = ultimoOficial ? ultimoOficial.puntajeGlobal : '--';
    barrasEl.innerHTML = '';

    const areas = ['Matemáticas', 'Lectura Crítica', 'Sociales y Ciudadanas', 'Ciencias Naturales', 'Inglés'];
    areas.forEach(area => {
      const vals = propios
        .map(r => r.puntajesPorArea ? r.puntajesPorArea[area] : null)
        .filter(v => v !== null && v !== undefined);

      if (vals.length === 0) return;
      const prom = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
      const color = prom >= 70 ? '#16a34a' : prom >= 50 ? '#ea580c' : '#dc2626';

      barrasEl.innerHTML += `
        <div class="barra-item">
          <div class="barra-header">
            <span>${area} <small style="color:#64748b;">(${vals.length} pruebas)</small></span>
            <span>${prom} / 100</span>
          </div>
          <div class="barra-track">
            <div class="barra-fill" style="width:${prom}%; background:${color}"></div>
          </div>
        </div>
      `;
    });

    const conteoSub = {};
    propios.forEach(r => {
      (r.subareasFalladas || []).forEach(f => {
        const k = `${f.area}|${f.subarea}|${f.competencia}`;
        conteoSub[k] = (conteoSub[k] || 0) + 1;
      });
    });

    const ordenadas = Object.entries(conteoSub).sort((a, b) => b[1] - a[1]).slice(0, 5);
    debilidadesEl.innerHTML = '';

    if (ordenadas.length === 0) {
      debilidadesEl.innerHTML = '<li style="background:#dcfce7; border-color:#16a34a;">¡Excelente! Sin fallos recurrentes detectados.</li>';
    } else {
      ordenadas.forEach(([clave, veces]) => {
        const [area, subarea, comp] = clave.split('|');
        debilidadesEl.innerHTML += `
          <li><strong>${area}:</strong> Reforzar <em>${subarea}</em> (${comp}) — ${veces} fallo(s).</li>
        `;
      });
    }
  },

  async renderInstitucion() {
    const ieSeleccionada = document.getElementById('select-reporte-ie').value;
    const salonSeleccionado = document.getElementById('filtro-salon-ie').value;
    const filtroMod = document.getElementById('filtro-mod-ie').value;
    const contenedor = document.getElementById('resumen-institucion');

        if (!this.institucionesDesbloqueadas.has(ieSeleccionada) && !this.accesoConcedidoMuni) {
      const pin = prompt(`Ingresa el PIN docente para ${ieSeleccionada}:`);
      const limpio = pin ? pin.trim().toUpperCase() : '';
      if (limpio === this.PINES.MUNICIPIO) {
        this.accesoConcedidoMuni = true;
      } else if (limpio === this.PINES[ieSeleccionada]) {
        this.institucionesDesbloqueadas.add(ieSeleccionada);
      } else {
        contenedor.innerHTML = `<p style="color:#dc2626; margin-top:1rem;">🔒 Acceso restringido. PIN incorrecto para <strong>${ieSeleccionada}</strong>.</p>`;
        return;
      }
    }

    contenedor.innerHTML = '<p style="margin-top:1rem; color:#64748b;">Analizando datos institucionales...</p>';

    const { datos, fuente } = await this.obtenerDatasetGlobal();
    const deEstaIE = datos.filter(r => r.institucion === ieSeleccionada);
    let filtrados = this.filtrarPorTipo(deEstaIE, filtroMod);

    if (salonSeleccionado !== 'TODOS') {
      const [gradoBuscado, salonBuscado] = salonSeleccionado.split('-');
      filtrados = filtrados.filter(r => String(r.grado) === gradoBuscado && (r.salon || 'A') === salonBuscado);
    }

    if (filtrados.length === 0) {
      contenedor.innerHTML = `<p style="margin-top:1rem; color:#64748b;">Sin registros para este filtro (${fuente}).</p>`;
      return;
    }

    const promedioGlobal = Math.round(filtrados.reduce((acc, r) => acc + r.puntajeGlobal, 0) / filtrados.length);

    let htmlSalones = '';
    if (salonSeleccionado === 'TODOS') {
      const grupos = {};
      filtrados.forEach(r => {
        const key = `${r.grado}°-${r.salon || 'A'}`;
        if (!grupos[key]) grupos[key] = [];
        grupos[key].push(r.puntajeGlobal);
      });
      const filasSalones = Object.entries(grupos)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([sal, pts]) => {
          const promSal = Math.round(pts.reduce((x, y) => x + y, 0) / pts.length);
          return `<div class="stat-row"><span>Salón ${sal} <small style="color:#64748b;">(${pts.length} pruebas)</small></span><strong>${promSal} pts</strong></div>`;
        }).join('');
      htmlSalones = `<h3>Rendimiento Comparativo por Salón</h3>${filasSalones}`;
    }

    const conteoFallas = {};
    filtrados.forEach(r => {
      (r.subareasFalladas || []).forEach(f => {
        const clave = `${f.area} - ${f.subarea}`;
        conteoFallas[clave] = (conteoFallas[clave] || 0) + 1;
      });
    });

    const topFallas = Object.entries(conteoFallas)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const htmlFallas = topFallas.length
      ? topFallas.map(([tema, cant]) => `<li><strong>${tema}:</strong> ${cant} fallos acumulados</li>`).join('')
      : '<li style="background:#dcfce7; border-color:#16a34a;">Sin debilidades críticas en este corte.</li>';

    const tituloAlcance = salonSeleccionado === 'TODOS' ? 'Institución General' : `Salón ${salonSeleccionado.replace('-', '°-')}`;

    contenedor.innerHTML = `
      <p style="font-size:0.78rem; color:#1e40af; margin-top:0.5rem;">Fuente: ${fuente}</p>
      <div class="score-box" style="margin-top:0.75rem;">
        <span class="score-label">Promedio ${tituloAlcance} (${filtrados.length} pruebas)</span>
        <strong>${promedioGlobal}</strong>
        <span class="score-max">/ 500</span>
      </div>
      ${htmlSalones}
      <h3>Focos de Intervención Pedagógica (Top Debilidades)</h3>
      <ul class="lista-alerta">${htmlFallas}</ul>
    `;
  },

  async renderMunicipio() {
    const contenedor = document.getElementById('resumen-municipio');
    if (!this.accesoConcedidoMuni) {
      const pin = prompt('Ingresa el PIN de Administración Municipal (Santa Catalina):');
      if (!pin || pin.trim().toUpperCase() !== this.PINES.MUNICIPIO) {
        contenedor.innerHTML = '<p style="color:#dc2626; margin-top:1rem;">🔒 Acceso exclusivo para la Administración Municipal.</p>';
        return;
      }
      this.accesoConcedidoMuni = true;
    }

    const filtroMod = document.getElementById('filtro-mod-muni').value;
    contenedor.innerHTML = '<p style="color:#64748b;">Consolidando indicadores de Santa Catalina...</p>';

    const { datos, fuente } = await this.obtenerDatasetGlobal();
    const filtrados = this.filtrarPorTipo(datos, filtroMod);
    const instituciones = [
      'I.E.T. Agropecuaria Felipe Santiago Escobar',
      'I.E. Académica y Técnica de Loma Arena',
      'I.E.T. Acuícola Miguel Nevado de Galerazamba'
    ];

    if (filtrados.length === 0) {
      contenedor.innerHTML = `<p style="color:#64748b; margin-top:0.8rem;">Aún no hay registros en esta modalidad para el municipio (${fuente}).</p>`;
      return;
    }

    const promedioMuni = Math.round(filtrados.reduce((acc, r) => acc + r.puntajeGlobal, 0) / filtrados.length);
    const pendientes = DBOffline.obtenerPendientes().length;

    let filasIE = instituciones.map(ie => {
      const regs = filtrados.filter(r => r.institucion === ie);
      const prom = regs.length ? Math.round(regs.reduce((a, b) => a + b.puntajeGlobal, 0) / regs.length) : 'Sin datos';
      return `
        <div class="stat-row">
          <span>${ie} <small style="color:#64748b;">(${regs.length})</small></span>
          <strong>${prom} ${regs.length ? 'pts' : ''}</strong>
        </div>
      `;
    }).join('');

    const conteoMuni = {};
    filtrados.forEach(r => {
      (r.subareasFalladas || []).forEach(f => {
        const clave = `${f.area}: ${f.subarea}`;
        conteoMuni[clave] = (conteoMuni[clave] || 0) + 1;
      });
    });
    const brechaTop = Object.entries(conteoMuni).sort((a, b) => b[1] - a[1]).slice(0, 3);
    const htmlBrechas = brechaTop.map(([t, c]) => `<li><strong>${t}</strong> (${c} fallos)</li>`).join('');

    contenedor.innerHTML = `
      <p style="font-size:0.78rem; color:#1e40af; margin:0.6rem 0;">Fuente: ${fuente}</p>
      <div class="score-box">
        <span class="score-label">Promedio Municipal Santa Catalina (${filtrados.length} pruebas)</span>
        <strong>${promedioMuni}</strong>
        <span class="score-max">/ 500</span>
      </div>
      <h3>Comparativa por Institución Educativa</h3>
      ${filasIE}
      <h3>Prioridades de Política Educativa Municipal</h3>
      <ul class="lista-alerta">${htmlBrechas || '<li style="background:#dcfce7;border-color:#16a34a;">Sin brechas registradas</li>'}</ul>
      <p style="margin-top:1rem; font-size:0.85rem; color:#64748b;">
        Pendientes en este teléfono por subir: <strong>${pendientes}</strong>
      </p>
    `;
  }
};

document.getElementById('select-reporte-ie')?.addEventListener('change', () => Reportes.renderInstitucion());
document.getElementById('filtro-salon-ie')?.addEventListener('change', () => Reportes.renderInstitucion());
document.getElementById('filtro-mod-ie')?.addEventListener('change', () => Reportes.renderInstitucion());
document.getElementById('filtro-mod-muni')?.addEventListener('change', () => Reportes.renderMunicipio());
