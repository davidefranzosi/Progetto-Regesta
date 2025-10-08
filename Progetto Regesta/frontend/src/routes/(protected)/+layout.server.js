import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
    console.log('\n--- ESECUZIONE GUARDIA GENERALE ((protected)/+layout.server.js) ---');
    console.log('Valore di locals.user ricevuto:', locals.user);

    if (!locals.user) {
        console.log('Accesso NEGATO. Reindirizzamento a /login...');
        throw redirect(303, '/login');
    }
    
    console.log('Accesso CONSENTITO. L\'utente è autenticato.');
    console.log('--- FINE GUARDIA GENERALE ---');
    
    return {
        user: locals.user
    };
}