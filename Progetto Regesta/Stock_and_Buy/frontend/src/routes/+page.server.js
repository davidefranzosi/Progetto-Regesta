//pagina di redirect verso la pagina di login
import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export function load() {
    throw redirect(307, '/login');
}

