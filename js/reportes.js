const Reportes = {
  async obtenerDatasetGlobal() {
    const locales = DBOffline.obtenerTodos();
    const nube = await SyncManager.obtenerDatosNube();
    if (!nube) return { datos: locales, fuente: 'Modo Offline (solo este dispositivo)' };

    // Combinar nube + pendientes locales sin duplicar por ID
    const mapa = new Map();
    nube.forEach(item => mapa.set(item.id, item));
    locales.forEach(item => {
      if (!mapa.has(item.id)) mapa.set(item.id, item);
    });
    return { datos: Array.from(mapa.values()), fuente: 'Nube Municipal en Tiempo Real' };
  },

  renderEstudiante() {
    const ultimo = DBOffline.obtenerUltimoResultado();
    const scoreEl = document.getElementById('puntaje-global');
    const barrasEl = document.getElementById('barras-areas');
    const debilidadesEl = document.getElementById('lista-debilidades');

    if (!ultimo) {
      scoreEl.textContent = '0';
      barrasEl.innerHTML = '<p class="desc">Aún no has realizado ningún simulacro.</p>';
      debilidadesEl.innerHTML = '';
      return;
    }

    scoreEl.textContent = ultimo.puntajeGlobal;
    barrasEl.innerHTML = '';

    Object.entries(ultimo.puntajesPorArea).forEach(([area, puntaje]) => {
      if (puntaje === null) return;
      const color = puntaje >= 70 ? '#16a34a' : puntaje >= 50 ? '#ea580c' : '#dc2626';
      barrasEl.innerHTML += `
        <div class="barra-item">
          <div class="barra-header">
            <span>${area}</span>
            <span>${puntaje} / 100</span>
          </div>
          <div class="barra-track">
            <div class="barra-fill" style="width:${puntaje}%; background:${color}"></div>
          </div>
        </div>
      `;
    });

    debilidadesEl.innerHTML = '';
    if (ultimo.subareasFalladas.length === 0) {
      debilidadesEl.innerHTML = '<li style="background:#dcfce7; border-color:#16a34a;">¡Excelente! No tuviste fallos en este reto.</li>';
    } else {
      ultimo.subareasFalladas.forEach(item => {
        debilidadesEl.innerHTML += `
          <li><strong>${item.area}:</strong> Reforzar <em>${item.subarea}</em> (${item.competencia}).</li>
        `;
      });
    }
  },

  async renderInstitucion() {
    const ieSeleccionada = document.getElementById('select-reporte-ie').value;
    const contenedor = document.getElementById('resumen-institucion');
    contenedor.innerHTML = '<p style="margin-top:1rem; color:#64748b;">Cargando datos institucionales...</p>';

    const { datos, fuente } = await this.obtenerDatasetGlobal();
    const todos = datos.filter(r => r.institucion === ieSeleccionada);

    if (todos.length === 0) {
      contenedor.innerHTML = `<p style="margin-top:1rem; color:#64748b;">No hay simulacros registrados aún para esta institución (${fuente}).</p>`;
      return;
    }

    const promedioGlobal = Math.round(todos.reduce((acc, r) => acc + r.puntajeGlobal, 0) / todos.length);

    const conteoFallas = {};
    todos.forEach(r => {
      (r.subareasFalladas || []).forEach(f => {
        const clave = `${f.area} - ${f.subarea}`;
        conteoFallas[clave] = (conteoFallas[clave] || 0) + 1;
      });
    });

    const topFallas = Object.entries(conteoFallas)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    let htmlFallas = topFallas.length
      ? topFallas.map(([tema, cant]) => `<li><strong>${tema}:</strong> ${cant} fallos registrados</li>`).join('')
      : '<li style="background:#dcfce7; border-color:#16a34a;">Sin debilidades críticas registradas.</li>';

    contenedor.innerHTML = `
      <p style="font-size:0.78rem; color:#1e40af; margin-top:0.5rem;">Fuente: ${fuente}</p>
      <div class="score-box" style="margin-top:0.75rem;">
        <span class="score-label">Promedio Institucional (${todos.length} simulacros)</span>
        <strong>${promedioGlobal}</strong>
        <span class="score-max">/ 500</span>
      </div>
      <h3>Focos de Refuerzo en Aula (Top Debilidades)</h3>
      <ul class="lista-alerta">${htmlFallas}</ul>
    `;
  },

  async renderMunicipio() {
    const contenedor = document.getElementById('resumen-municipio');
    contenedor.innerHTML = '<p style="color:#64748b;">Consultando consolidado de Santa Catalina...</p>';

    const { datos, fuente } = await this.obtenerDatasetGlobal();
    const instituciones = [
      'I.E.T. Agropecuaria Felipe Santiago Escobar',
      'I.E. Académica y Técnica de Loma Arena',
      'I.E.T. Acuícola Miguel Nevado de Galerazamba'
    ];

    if (datos.length === 0) {
      contenedor.innerHTML = '<p style="color:#64748b;">Realiza el primer simulacro para inaugurar las estadísticas de Santa Catalina.</p>';
      return;
    }

    const promedioMuni = Math.round(datos.reduce((acc, r) => acc + r.puntajeGlobal, 0) / datos.length);
    const pendientes = DBOffline.obtenerPendientes().length;

    let filasIE = instituciones.map(ie => {
      const regs = datos.filter(r => r.institucion === ie);
      const prom = regs.length ? Math.round(regs.reduce((a, b) => a + b.puntajeGlobal, 0) / regs.length) : 'Sin datos';
      return `
        <div class="stat-row">
          <span>${ie} <small style="color:#64748b;">(${regs.length})</small></span>
          <strong>${prom} ${regs.length ? 'pts' : ''}</strong>
        </div>
      `;
    }).join('');

    contenedor.innerHTML = `
      <p style="font-size:0.78rem; color:#1e40af; margin-bottom:0.75rem;">Fuente: ${fuente}</p>
      <div class="score-box">
        <span class="score-label">Promedio Municipal Santa Catalina (${datos.length} pruebas)</span>
        <strong>${promedioMuni}</strong>
        <span class="score-max">/ 500</span>
      </div>
      <h3>Comparativa por Institución Educativa</h3>
      ${filasIE}
      <p style="margin-top:1rem; font-size:0.85rem; color:#64748b;">
        Pendientes en este teléfono por subir: <strong>${pendientes}</strong>
      </p>
    `;
  }
};

document.getElementById('select-reporte-ie')?.addEventListener('change', () => {
  Reportes.renderInstitucion();
});
