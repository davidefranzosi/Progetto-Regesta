// Per ora, la pagina dello shop caricherà semplicemente la lista dei computer
// come la pagina dello stock. In futuro, questa logica potrà essere espansa.

import { error } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ fetch }) {
  try {
    const response = await fetch('http://localhost:3000/api/computers');
    if (!response.ok) {
      throw error(response.status, 'Impossibile caricare i dati dello shop.');
    }
    const computers = await response.json();
    return { computers };
  } catch (err) {
    console.error("Errore nel caricamento dei dati per lo shop:", err);
    throw error(500, 'Errore interno del server durante il caricamento dello shop.');
  }
}
