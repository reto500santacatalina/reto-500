const GeneradorPDF = {
  clasificarNivel(puntaje100) {
    if (puntaje100 >= 75) return { texto: 'Nivel 4 • Avanzado', clase: 'nivel-avanzado' };
    if (puntaje100 >= 55) return { texto: 'Nivel 3 • Satisfactorio', clase: 'nivel-satisfactorio' };
    if (puntaje100 >= 36) return { texto: 'Nivel 2 • Mínimo', clase: 'nivel-minimo' };
    return { texto: 'Nivel 1 • Insuficiente', clase: 'nivel-insuficiente' };
  },

  clasificarGlobal(puntaje500) {
    if (puntaje500 >= 360) return 'Desempeño Superior (Beca / Excelencia)';
    if (puntaje500 >= 280) return 'Desempeño Satisfactorio';
    if (puntaje500 >= 200) return 'Desempeño Básico (En consolidación)';
    return 'Desempeño Crítico (Requiere intervención prioritaria)';
  },

  imprimirHTML(html) {
    const zona = document.getElementById('zona-impresion-icfes');
    zona.innerHTML = html;
    setTimeout(() => window.print(), 250);
  },

    async generarBoletinEstudiante() {
    const sesion = await Reportes.obtenerResultadosEstudianteActivo();
    if (!sesion || !sesion.propios.length) {
      alert('Inicia sesión con tu Alias y PIN y realiza al menos un simulacro antes de generar tu boletín.');
      return;
    }
    const todos = sesion.propios;
    const ultimo = todos[todos.length - 1];
    const fecha = new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
    const areas = ['Matemáticas', 'Lectura Crítica', 'Sociales y Ciudadanas', 'Ciencias Naturales', 'Inglés'];

    const filasAreas = areas.map(area => {
      const vals = todos
        .map(r => r.puntajesPorArea ? r.puntajesPorArea[area] : null)
        .filter(v => v !== null && v !== undefined);
      if (!vals.length) {
        return `<tr><td>${area}</td><td>Sin evaluar</td><td>--</td><td>Pendiente</td></tr>`;
      }
      const prom = Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
      const nivel = this.clasificarNivel(prom);
      return `
        <tr>
          <td><strong>${area}</strong></td>
          <td>${vals.length} prueba(s)</td>
          <td><strong>${prom} / 100</strong></td>
          <td><span class="nivel-tag ${nivel.clase}">${nivel.texto}</span></td>
        </tr>
      `;
    }).join('');

    const fallas = (ultimo.subareasFalladas || []).length
      ? ultimo.subareasFalladas.map(f => `<li><strong>${f.area} (${f.subarea}):</strong> Reforzar competencia de <em>${f.competencia}</em>.</li>`).join('')
      : '<li>Sin debilidades críticas detectadas en la última sesión.</li>';

    this.imprimirHTML(`
      <div class="icfes-header">
        <div>
          <h1>Reporte Individual de Resultados • Reto 500</h1>
          <p>Programa Municipal de Preparación Saber 11° • Santa Catalina, Bolívar</p>
        </div>
        <div class="icfes-badge">BOLETÍN OFICIAL</div>
      </div>

      <table class="icfes-meta">
        <tr>
          <td><strong>Estudiante:</strong> ${ultimo.nombre}</td>
          <td><strong>Grado y Salón:</strong> ${ultimo.grado}° - Salón ${ultimo.salon || 'A'}</td>
          <td><strong>Fecha:</strong> ${fecha}</td>
        </tr>
        <tr>
          <td colspan="2"><strong>Institución Educativa:</strong> ${ultimo.institucion}</td>
          <td><strong>Pruebas acumuladas:</strong> ${todos.length}</td>
        </tr>
      </table>

      <div class="icfes-score-banner">
        <div>
          <span>PUNTAJE GLOBAL ESTIMADO</span>
          <span class="big-num">${ultimo.puntajeGlobal} <small style="font-size:14px;">/ 500</small></span>
        </div>
        <div>
          <span>CLASIFICACIÓN DE DESEMPEÑO</span>
          <strong style="display:block; margin-top:6px; color:#0f172a;">${this.clasificarGlobal(ultimo.puntajeGlobal)}</strong>
        </div>
      </div>

      <div class="icfes-section-title">1. Resultados y Niveles de Desempeño por Área</div>
      <table class="icfes-tabla">
        <thead>
          <tr><th>Área Evaluada</th><th>Historial</th><th>Puntaje Promedio</th><th>Nivel ICFES</th></tr>
        </thead>
        <tbody>${filasAreas}</tbody>
      </table>

      <div class="icfes-section-title">2. Plan de Mejoramiento Pedagógico (Ruta de Estudio)</div>
      <ul style="font-size:11px; line-height:1.5; padding-left:18px;">${fallas}</ul>

      <div class="icfes-footer">
        Documento generado por Plataforma Educativa Reto 500 • Santa Catalina, Bolívar • Libre de datos personales sensibles.
      </div>
    `);
  },

  async generarInformeInstitucional() {
    if (!Reportes.accesoConcedidoIE) {
      alert('Desbloquea primero la vista institucional con tu PIN docente.');
      return;
    }
        const ie = document.getElementById('select-reporte-ie').value;
    if (!Reportes.institucionesDesbloqueadas.has(ie) && !Reportes.accesoConcedidoMuni) {
      alert(`Desbloquea primero la vista de ${ie} con su PIN docente.`);
      return;
    }
    const salonSel = document.getElementById('filtro-salon-ie').value;
    const filtro = document.getElementById('filtro-mod-ie').value;
    const { datos } = await Reportes.obtenerDatasetGlobal();
    let filtrados = Reportes.filtrarPorTipo(datos.filter(r => r.institucion === ie), filtro);

    if (salonSel !== 'TODOS') {
      const [g, s] = salonSel.split('-');
      filtrados = filtrados.filter(r => String(r.grado) === g && (r.salon || 'A') === s);
    }

    if (!filtrados.length) {
      alert('No hay datos suficientes en este filtro para generar el informe institucional.');
      return;
    }

    const promIE = Math.round(filtrados.reduce((a, b) => a + b.puntajeGlobal, 0) / filtrados.length);
    const fecha = new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
    const areas = ['Matemáticas', 'Lectura Crítica', 'Sociales y Ciudadanas', 'Ciencias Naturales', 'Inglés'];

    const filasAreas = areas.map(area => {
      const vals = filtrados
        .map(r => r.puntajesPorArea ? r.puntajesPorArea[area] : null)
        .filter(v => v !== null && v !== undefined);
      const prom = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
      const nivel = this.clasificarNivel(prom);
      return `
        <tr>
          <td><strong>${area}</strong></td>
          <td>${vals.length}</td>
          <td><strong>${prom} / 100</strong></td>
          <td><span class="nivel-tag ${nivel.clase}">${nivel.texto}</span></td>
        </tr>
      `;
    }).join('');

    const conteoFallas = {};
    filtrados.forEach(r => (r.subareasFalladas || []).forEach(f => {
      const k = `${f.area} — ${f.subarea}`;
      conteoFallas[k] = (conteoFallas[k] || 0) + 1;
    }));
    const topFallas = Object.entries(conteoFallas).sort((a, b) => b[1] - a[1]).slice(0, 6)
      .map(([tema, cant]) => `<li><strong>${tema}:</strong> ${cant} incidencias registradas</li>`).join('');

    this.imprimirHTML(`
      <div class="icfes-header">
        <div>
          <h1>Informe Ejecutivo Institucional • Saber 11°</h1>
          <p>${ie} • Santa Catalina, Bolívar</p>
        </div>
        <div class="icfes-badge">REPORTE DIRECTIVO</div>
      </div>

      <table class="icfes-meta">
        <tr>
          <td><strong>Institución:</strong> ${ie}</td>
          <td><strong>Alcance:</strong> ${salonSel === 'TODOS' ? 'Institución General (Todos los salones)' : 'Salón ' + salonSel.replace('-', '°-')}</td>
        </tr>
        <tr>
          <td><strong>Modalidad analizada:</strong> ${filtro}</td>
          <td><strong>Corte (${fecha}):</strong> ${filtrados.length} pruebas</td>
        </tr>
      </table>

      <div class="icfes-score-banner">
        <div>
          <span>PROMEDIO GLOBAL</span>
          <span class="big-num">${promIE} <small style="font-size:14px;">/ 500</small></span>
        </div>
        <div>
          <span>DIAGNÓSTICO GENERAL</span>
          <strong style="display:block; margin-top:6px;">${this.clasificarGlobal(promIE)}</strong>
        </div>
      </div>

      <div class="icfes-section-title">1. Desempeño por Área del Conocimiento</div>
      <table class="icfes-tabla">
        <thead>
          <tr><th>Área</th><th>Muestra</th><th>Promedio</th><th>Nivel Predominante</th></tr>
        </thead>
        <tbody>${filasAreas}</tbody>
      </table>

      <div class="icfes-section-title">2. Prioridades Curriculares para Plan de Área</div>
      <ul style="font-size:11px; line-height:1.5; padding-left:18px;">
        ${topFallas || '<li>Sin debilidades críticas registradas en el periodo.</li>'}
      </ul>

      <div class="icfes-footer">
        Sistema de Analítica Educativa Reto 500 • Municipio de Santa Catalina, Bolívar.
      </div>
    `);
  },

  async generarInformeMunicipal() {
    if (!Reportes.accesoConcedidoMuni) {
      alert('Desbloquea primero el consolidado municipal con tu PIN de administración.');
      return;
    }
    const filtro = document.getElementById('filtro-mod-muni').value;
    const { datos } = await Reportes.obtenerDatasetGlobal();
    const filtrados = Reportes.filtrarPorTipo(datos, filtro);

    if (!filtrados.length) {
      alert('No hay datos municipales en esta modalidad para exportar el informe.');
      return;
    }

    const promMuni = Math.round(filtrados.reduce((a, b) => a + b.puntajeGlobal, 0) / filtrados.length);
    const fecha = new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
    const instituciones = [
      'I.E.T. Agropecuaria Felipe Santiago Escobar',
      'I.E. Académica y Técnica de Loma Arena',
      'I.E.T. Acuícola Miguel Nevado de Galerazamba'
    ];

    const filasIE = instituciones.map(ie => {
      const regs = filtrados.filter(r => r.institucion === ie);
      const prom = regs.length ? Math.round(regs.reduce((a, b) => a + b.puntajeGlobal, 0) / regs.length) : 0;
      const brecha = regs.length ? (prom - promMuni) : 0;
      return `
        <tr>
          <td><strong>${ie}</strong></td>
          <td>${regs.length}</td>
          <td><strong>${regs.length ? prom + ' pts' : 'Sin datos'}</strong></td>
          <td>${regs.length ? (brecha >= 0 ? '+' + brecha : brecha) + ' pts vs media' : '--'}</td>
        </tr>
      `;
    }).join('');

    const conteoMuni = {};
    filtrados.forEach(r => (r.subareasFalladas || []).forEach(f => {
      const k = `${f.area}: ${f.subarea}`;
      conteoMuni[k] = (conteoMuni[k] || 0) + 1;
    }));
    const brechas = Object.entries(conteoMuni).sort((a, b) => b[1] - a[1]).slice(0, 6)
      .map(([tema, cant]) => `<li><strong>${tema}:</strong> ${cant} fallos acumulados en el municipio</li>`).join('');

    this.imprimirHTML(`
      <div class="icfes-header">
        <div>
          <h1>Informe Municipal de Calidad Educativa • Saber 11°</h1>
          <p>Alcaldía Municipal de Santa Catalina, Bolívar • Consolidado Oficial</p>
        </div>
        <div class="icfes-badge">POLÍTICA PÚBLICA</div>
      </div>

      <table class="icfes-meta">
        <tr>
          <td><strong>Entidad Territorial:</strong> Santa Catalina, Bolívar</td>
          <td><strong>Fecha de emisión:</strong> ${fecha}</td>
        </tr>
        <tr>
          <td><strong>Enfoque de medición:</strong> ${filtro}</td>
          <td><strong>Total pruebas consolidadas:</strong> ${filtrados.length}</td>
        </tr>
      </table>

      <div class="icfes-score-banner">
        <div>
          <span>PROMEDIO MUNICIPAL SANTA CATALINA</span>
          <span class="big-num">${promMuni} <small style="font-size:14px;">/ 500</small></span>
        </div>
        <div>
          <span>ESTADO TERRITORIAL</span>
          <strong style="display:block; margin-top:6px;">${this.clasificarGlobal(promMuni)}</strong>
        </div>
      </div>

      <div class="icfes-section-title">1. Comparativa de Desempeño por Institución Educativa Oficial</div>
      <table class="icfes-tabla">
        <thead>
          <tr><th>Institución Educativa</th><th>Pruebas</th><th>Promedio Global</th><th>Brecha Territorial</th></tr>
        </thead>
        <tbody>${filasIE}</tbody>
      </table>

      <div class="icfes-section-title">2. Focos Prioritarios de Inversión y Capacitación Docente</div>
      <ul style="font-size:11px; line-height:1.5; padding-left:18px;">
        ${brechas || '<li>Sin brechas críticas registradas.</li>'}
      </ul>

      <div class="icfes-footer">
        Informe generado desde Nube Municipal Reto 500 • Santa Catalina, Bolívar.
      </div>
    `);
  }
};

document.getElementById('btn-pdf-estudiante')?.addEventListener('click', () => GeneradorPDF.generarBoletinEstudiante());
document.getElementById('btn-pdf-institucion')?.addEventListener('click', () => GeneradorPDF.generarInformeInstitucional());
document.getElementById('btn-pdf-municipio')?.addEventListener('click', () => GeneradorPDF.generarInformeMunicipal());
