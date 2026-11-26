'use client';
import { fetchConCarga as fetch } from "@/lib/fetchConCarga";
import { useEffect, useState } from 'react';
import { CONTACTO_RESPALDO } from '@/lib/contactoClinica';

// Datos de contacto del sitio público del Dr. Renzo Tais.
//
// Parte con los valores que el sitio tenía escritos a mano en producción y los
// reemplaza campo a campo por lo que esté cargado en "Datos de empresa" del
// dashboard. Así la página nunca queda con huecos si el registro está
// incompleto, y un cambio de teléfono o correo ya no requiere tocar el código.

function soloDigitos(valor) {
    return String(valor || '').replace(/[^\d]/g, '');
}

function completar(contacto) {
    return {
        ...contacto,
        whatsappUrl: `https://wa.me/${soloDigitos(contacto.whatsapp)}`,
        emailUrl: `mailto:${contacto.email}`,
    };
}

// Caché de módulo: navbar, footer y contacto montan a la vez y piden lo mismo.
let _cache = null;
let _enVuelo = null;

function pedirContacto() {
    if (_cache) return Promise.resolve(_cache);
    if (_enVuelo) return _enVuelo;

    const API = process.env.NEXT_PUBLIC_API_URL;
    if (!API) return Promise.resolve(completar(CONTACTO_RESPALDO));

    _enVuelo = fetch(`${API}/datosempresa/seleccionartodos`, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        mode: 'cors',
    })
        .then(r => (r.ok ? r.json() : null))
        .then(data => {
            const d = (Array.isArray(data) ? data[0] : data) || {};
            const handle = d.socialInstagramHandle?.trim();
            _cache = completar({
                nombre: CONTACTO_RESPALDO.nombre,
                whatsapp: d.contactoWhatsapp?.trim() || d.contactoTelefono?.trim() || CONTACTO_RESPALDO.whatsapp,
                email: d.contactoEmail?.trim() || CONTACTO_RESPALDO.email,
                direccion: d.contactoDireccion?.trim() || CONTACTO_RESPALDO.direccion,
                instagramUrl: d.socialInstagramUrl?.trim() || CONTACTO_RESPALDO.instagramUrl,
                instagramHandle: handle
                    ? (handle.startsWith('@') ? handle : `@${handle}`)
                    : CONTACTO_RESPALDO.instagramHandle,
            });
            return _cache;
        })
        .catch(() => completar(CONTACTO_RESPALDO))
        .finally(() => { _enVuelo = null; });

    return _enVuelo;
}

export function useContactoClinica() {
    const [contacto, setContacto] = useState(_cache || completar(CONTACTO_RESPALDO));

    useEffect(() => {
        if (_cache) return;
        let vivo = true;
        pedirContacto().then(c => { if (vivo) setContacto(c); });
        return () => { vivo = false; };
    }, []);

    return contacto;
}
