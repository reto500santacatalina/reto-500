const SyncManager = {
  SUPABASE_URL: 'https://bkbspuhotwwkwluuedfn.supabase.co',
  SUPABASE_KEY: 'sb_publishable_jcLjEr1ldtnpaU1hZ4XCyw_SOeptJtI',

  init() {
    this.registrarServiceWorker();
    this.actualizarEstadoRed();

    window.addEventListener('online', () => {
      this.actualizarEstadoRed();
      this.intentarSincronizar();
      this.descargarConfiguracionSimulacros();
    });

    window.addEventListener('offline', () => {
      this.actualizarEstadoRed();
    });

    document.getElementById('btn-sincronizar')?.addEventListener('click', () => {
      this.intentarSincronizar(true);
    });

    if (navigator.onLine) {
      this.intentarSincronizar();
      this.descargarConfiguracionSimulacros();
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

    async registrarEstudiante(datos) {
    const aliasLimpio = datos.alias.trim();
    const id = `${aliasLimpio.toLowerCase()}_${datos.institucion.slice(0, 10).replace(/\s+/g, '')}`;
    const nuevoPerfil = { id, alias: aliasLimpio, pin: datos.pin, institucion: datos.institucion, grado: datos.grado, salon: datos.salon };

    // Guardar copia local para respaldo offline
    const locales = JSON.parse(localStorage.getItem('reto500_usuarios_locales') || '[]');
    if (locales.some(u => u.alias.toLowerCase() === aliasLimpio.toLowerCase())) {
      return { ok: false, mensaje: 'Ese Alias ya está registrado en este dispositivo. Usa otro o inicia sesión.' };
    }

    if (navigator.onLine) {
      try {
        // Verificar si el alias ya existe en la nube
        const check = await fetch(`${this.SUPABASE_URL}/rest/v1/estudiantes?alias=ilike.${encodeURIComponent(aliasLimpio)}&select=id`, {
          headers: { 'apikey': this.SUPABASE_KEY, 'Authorization': `Bearer ${this.SUPABASE_KEY}` }
        });
        if (check.ok) {
          const existentes = await check.json();
          if (existentes.length > 0) {
            return { ok: false, mensaje: 'Ese Alias ya fue registrado por otro estudiante. Agrega tu apellido o inicial (ej. María Gómez).' };
          }
        }

        const res = await fetch(`${this.SUPABASE_URL}/rest/v1/estudiantes`, {
          method: 'POST',
          headers: {
            'apikey': this.SUPABASE_KEY,
            'Authorization': `Bearer ${this.SUPABASE_KEY}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=minimal'
          },
          body: JSON.stringify(nuevoPerfil)
        });
        if (!res.ok) return { ok: false, mensaje: 'No se pudo completar el registro en la nube. Intenta de nuevo.' };
      } catch (e) {
        console.error(e);
      }
    }

    locales.push(nuevoPerfil);
    localStorage.setItem('reto500_usuarios_locales', JSON.stringify(locales));
    return { ok: true, perfil: nuevoPerfil };
  },

  async iniciarSesionEstudiante(alias, pin) {
    const aliasLimpio = alias.trim();
    // 1. Buscar primero en la nube si hay internet
    if (navigator.onLine) {
      try {
        const res = await fetch(`${this.SUPABASE_URL}/rest/v1/estudiantes?alias=ilike.${encodeURIComponent(aliasLimpio)}&select=*`, {
          headers: { 'apikey': this.SUPABASE_KEY, 'Authorization': `Bearer ${this.SUPABASE_KEY}` }
        });
        if (res.ok) {
          const lista = await res.json();
          if (lista.length === 0) {
            return { ok: false, mensaje: 'Usuario no encontrado. Toca el botón "Registrarme" para crear tu cuenta primero.' };
          }
          const user = lista[0];
          if (String(user.pin) !== String(pin)) {
            return { ok: false, mensaje: 'PIN incorrecto. Verifica los 4 dígitos e intenta de nuevo.' };
          }
          return { ok: true, perfil: user };
        }
      } catch (e) {
        console.error(e);
      }
    }

    // 2. Respaldo offline si no hay internet
    const locales = JSON.parse(localStorage.getItem('reto500_usuarios_locales') || '[]');
    const localUser = locales.find(u => u.alias.toLowerCase() === aliasLimpio.toLowerCase());
    if (!localUser) {
      return { ok: false, mensaje: 'Usuario no encontrado localmente. Conéctate a internet o regístrate primero.' };
    }
    if (String(localUser.pin) !== String(pin)) {
      return { ok: false, mensaje: 'PIN incorrecto.' };
    }
    return { ok: true, perfil: localUser };
  },

  async descargarConfiguracionSimulacros() {
    if (!navigator.onLine) return;
    try {
      const res = await fetch(`${this.SUPABASE_URL}/rest/v1/configuracion_simulacros?select=*`, {
        headers: {
          'apikey': this.SUPABASE_KEY,
          'Authorization': `Bearer ${this.SUPABASE_KEY}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('reto500_config_sim', JSON.stringify(data));
      }
    } catch (e) {
      console.error('Error descargando config simulacros:', e);
    }
  },

  async validarSimulacroOficial(codigoIngresado) {
    if (navigator.onLine) {
      await this.descargarConfiguracionSimulacros();
    }
    const raw = localStorage.getItem('reto500_config_sim');
    const lista = raw ? JSON.parse(raw) : [];
    const limpio = codigoIngresado.trim().toUpperCase();

    const encontrado = lista.find(s => s.codigo_acceso.toUpperCase() === limpio);
    if (!encontrado) {
      return { valido: false, mensaje: 'Código de simulacro no válido. Verifica con tu docente.' };
    }
    if (!encontrado.activo) {
      return { valido: false, mensaje: `El "${encontrado.nombre}" aún no está habilitado por el administrador municipal.` };
    }
    return { valido: true, simulacro: encontrado };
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
