//Pagina di redirect se non si dispone delle credenziali da amministratore
import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
    if (locals.user?.role !== 'admin') {
        throw redirect(303, '/dashboard');
    }
    return {
        user: locals.user
    };
}

