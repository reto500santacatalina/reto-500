const Reportes = {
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

  renderInstitucion() {
    const ieSeleccionada = document.getElementById('select-reporte-ie').value;
    const contenedor = document.getElementById('resumen-institucion');
    const todos = DBOffline.obtenerTodos().filter(r => r.institucion === ieSeleccionada);

    if (todos.length === 0) {
      contenedor.innerHTML = '<p style="margin-top:1rem; color:#64748b;">No hay simulacros registrados en este dispositivo para esta institución.</p>';
      return;
    }

    const promedioGlobal = Math.round(todos.reduce((acc, r) => acc + r.puntajeGlobal, 0) / todos.length);

    // Contar subáreas más falladas en el colegio
    const conteoFallas = {};
    todos.forEach(r => {
      (r.subareasFalladas || []).forEach(f => {
        const clave = `${f.area} - ${f.subarea}`;
        conteoFallas[clave] = (conteoFallas[clave] || 0) + 1;
      });
    });

    const topFallas = Object.entries(conteoFallas)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    let htmlFallas = topFallas.length
      ? topFallas.map(([tema, cant]) => `<li><strong>${tema}:</strong> ${cant} fallos registrados</li>`).join('')
      : '<li style="background:#dcfce7; border-color:#16a34a;">Sin debilidades críticas registradas.</li>';

    contenedor.innerHTML = `
      <div class="score-box" style="margin-top:1rem;">
        <span class="score-label">Promedio Institucional (${todos.length} simulacros)</span>
        <strong>${promedioGlobal}</strong>
        <span class="score-max">/ 500</span>
      </div>
      <h3>Focos de Refuerzo en Aula (Top Debilidades)</h3>
      <ul class="lista-alerta">${htmlFallas}</ul>
    `;
  },

  renderMunicipio() {
    const contenedor = document.getElementById('resumen-municipio');
    const todos = DBOffline.obtenerTodos();
    const instituciones = [
      'I.E.T. Agropecuaria Felipe Santiago Escobar',
      'I.E. Académica y Técnica de Loma Arena',
      'I.E.T. Acuícola Miguel Nevado de Galerazamba'
    ];

    if (todos.length === 0) {
      contenedor.innerHTML = '<p style="color:#64748b;">Realiza al menos un simulacro para ver las estadísticas de Santa Catalina.</p>';
      return;
    }

    const promedioMuni = Math.round(todos.reduce((acc, r) => acc + r.puntajeGlobal, 0) / todos.length);
    const pendientes = DBOffline.obtenerPendientes().length;

    let filasIE = instituciones.map(ie => {
      const regs = todos.filter(r => r.institucion === ie);
      const prom = regs.length ? Math.round(regs.reduce((a, b) => a + b.puntajeGlobal, 0) / regs.length) : 'Sin datos';
      return `
        <div class="stat-row">
          <span>${ie}</span>
          <strong>${prom} ${regs.length ? 'pts' : ''}</strong>
        </div>
      `;
    }).join('');

    contenedor.innerHTML = `
      <div class="score-box">
        <span class="score-label">Promedio Municipal Santa Catalina (${todos.length} pruebas)</span>
        <strong>${promedioMuni}</strong>
        <span class="score-max">/ 500</span>
      </div>
      <h3>Comparativa por Institución Educativa</h3>
      ${filasIE}
      <p style="margin-top:1rem; font-size:0.85rem; color:#64748b;">
        Registros pendientes por subir a la nube: <strong>${pendientes}</strong>
      </p>
    `;
  }
};

document.getElementById('select-reporte-ie')?.addEventListener('change', () => {
  Reportes.renderInstitucion();
});
