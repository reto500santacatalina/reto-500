const SyncManager = {
  SUPABASE_URL: 'https://bkbspuhotwwkwluuedfn.supabase.co',
  SUPABASE_KEY: 'sb_publishable_jcLjEr1ldtnpaU1hZ4XCyw_SOeptJtI',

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

    if (navigator.onLine) {
      this.intentarSincronizar();
    }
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
      badge.textContent = 'En línea • Nube Activa';
      badge.className = 'badge online';
    } else {
      badge.textContent = 'Sin conexión (Modo Offline)';
      badge.className = 'badge offline';
    }
  },

  async intentarSincronizar(manual = false) {
    const pendientes = DBOffline.obtenerPendientes();
    if (!navigator.onLine) {
      if (manual) alert('No tienes internet. Tus resultados están guardados en el teléfono y subirán solos al recuperar señal.');
      return;
    }

    if (pendientes.length === 0) {
      if (manual) {
        await Reportes.renderMunicipio();
        alert('Todos los datos están sincronizados y actualizados con la nube.');
      }
      return;
    }

    try {
      const payload = pendientes.map(p => ({ ...p, sincronizado: true }));
      const res = await fetch(`${this.SUPABASE_URL}/rest/v1/resultados`, {
        method: 'POST',
        headers: {
          'apikey': this.SUPABASE_KEY,
          'Authorization': `Bearer ${this.SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'resolution=merge-duplicates,return=minimal'
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        DBOffline.marcarSincronizados(pendientes.map(p => p.id));
        await Reportes.renderMunicipio();
        if (manual) alert(`¡Éxito! Se subieron ${pendientes.length} resultado(s) al consolidado de Santa Catalina.`);
      } else {
        const errText = await res.text();
        console.error('Error Supabase:', errText);
        if (manual) alert('Hubo un detalle al subir los datos. Revisa tu conexión e intenta de nuevo.');
      }
    } catch (error) {
      console.error('Error de red:', error);
    }
  },

  async obtenerDatosNube() {
    if (!navigator.onLine) return null;
    try {
      const res = await fetch(`${this.SUPABASE_URL}/rest/v1/resultados?select=*&order=fecha.desc`, {
        headers: {
          'apikey': this.SUPABASE_KEY,
          'Authorization': `Bearer ${this.SUPABASE_KEY}`
        }
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  }
};

document.addEventListener('DOMContentLoaded', () => SyncManager.init());
