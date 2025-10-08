import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export function load() {
    // Reindirizza sempre alla pagina di login quando un utente visita la radice del sito.
    // Il controllo dell'utente loggato avverrà poi nelle pagine protette.
    throw redirect(307, '/login');
}

