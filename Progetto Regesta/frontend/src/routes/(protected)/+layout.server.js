import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
    if (!locals.user) {
        console.log('Accesso NEGATO. Reindirizzamento a /login...');
        throw redirect(303, '/login');
    }
    
    console.log('Accesso CONSENTITO. L\'utente è autenticato.');
    
    return {
        user: locals.user
    };
}