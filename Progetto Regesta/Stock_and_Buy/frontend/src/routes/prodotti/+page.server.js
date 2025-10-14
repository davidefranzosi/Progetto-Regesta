//pagina di Bug Fix(Tentare di rimuovere questa pagina e verificare che il bug sia risolto)
import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export function load() {
    throw redirect(307, '/login');
}
