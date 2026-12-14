const DB_KEY = 'reto500_resultados_v1';

const DBOffline = {
  obtenerTodos() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error('Error leyendo base local:', e);
      return [];
    }
  },

  guardarResultado(registro) {
    const lista = this.obtenerTodos();
    const nuevoRegistro = {
      id: 'RES-' + Date.now(),
      fecha: new Date().toISOString(),
      sincronizado: false,
      ...registro
    };
    lista.push(nuevoRegistro);
    localStorage.setItem(DB_KEY, JSON.stringify(lista));
    return nuevoRegistro;
  },

  obtenerPendientes() {
    return this.obtenerTodos().filter(r => !r.sincronizado);
  },

  marcarSincronizados(ids) {
    const lista = this.obtenerTodos().map(r => {
      if (ids.includes(r.id)) {
        return { ...r, sincronizado: true };
      }
      return r;
    });
    localStorage.setItem(DB_KEY, JSON.stringify(lista));
  },

  obtenerUltimoResultado() {
    const lista = this.obtenerTodos();
    return lista.length > 0 ? lista[lista.length - 1] : null;
  }
};
