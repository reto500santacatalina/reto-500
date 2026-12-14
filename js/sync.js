const SyncManager = {
  // Aquí conectaremos la URL y API Key gratuita de Supabase en la Fase 2
  SUPABASE_URL: '',
  SUPABASE_KEY: '',

  init() {
    this.registrarServiceWorker();
    this.actualizarEstadoRed();

    window.addEventListener('online', () => {
      this.actualizarEstadoRed();
      this.intentarSincronizar();
    });

    window.addEventListener('offline', () => {
      this.actualizarEstadoRed();
    });

    document.getElementById('btn-sincronizar')?.addEventListener('click', () => {
      this.intentarSincronizar(true);
    });
  },

  registrarServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js')
        .then(() => console.log('Modo Offline (SW) activo'))
        .catch(err => console.error('Error registrando SW:', err));
    }
  },

  actualizarEstadoRed() {
    const badge = document.getElementById('estado-red');
    if (!badge) return;
    if (navigator.onLine) {
      badge.textContent = 'En línea';
      badge.className = 'badge online';
    } else {
      badge.textContent = 'Sin conexión (Modo Offline)';
      badge.className = 'badge offline';
    }
  },

  async intentarSincronizar(manual = false) {
    const pendientes = DBOffline.obtenerPendientes();
    if (!navigator.onLine) {
      if (manual) alert('No tienes conexión a internet. Tus resultados siguen seguros en el teléfono.');
      return;
    }

    if (pendientes.length === 0) {
      if (manual) alert('Todos los resultados ya están al día.');
      return;
    }

    // Si aún no hemos enlazado la nube externa, avisamos estado local
    if (!this.SUPABASE_URL) {
      if (manual) {
        alert(`Tienes ${pendientes.length} resultado(s) listos en el dispositivo. En el siguiente paso conectaremos la nube gratuita para centralizar todos los celulares del municipio.`);
      }
      return;
    }

    try {
      const res = await fetch(`${this.SUPABASE_URL}/rest/v1/resultados`, {
        method: 'POST',
        headers: {
          'apikey': this.SUPABASE_KEY,
          'Authorization': `Bearer ${this.SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(pendientes)
      });

      if (res.ok) {
        DBOffline.marcarSincronizados(pendientes.map(p => p.id));
        Reportes.renderMunicipio();
        if (manual) alert('¡Sincronización municipal completada con éxito!');
      }
    } catch (error) {
      console.error('Error sincronizando:', error);
    }
  }
};

document.addEventListener('DOMContentLoaded', () => SyncManager.init());
