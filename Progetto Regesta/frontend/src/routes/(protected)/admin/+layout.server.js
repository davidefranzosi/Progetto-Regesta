import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
    console.log('\n--- ESECUZIONE GUARDIA ADMIN (admin/+layout.server.js) ---');
    console.log('Controllo del ruolo per l\'utente:', locals.user);

    if (locals.user?.role !== 'admin') {
        console.log('Accesso ADMIN NEGATO. Ruolo non corrispondente. Reindirizzamento a /dashboard...');
        throw redirect(303, '/dashboard');
    }

    console.log('Accesso ADMIN CONSENTITO. L\'utente è un admin.');
    console.log('--- FINE GUARDIA ADMIN ---');

    // Restituiamo i dati dell'utente per renderli disponibili ai componenti figli.
    return {
        user: locals.user
    };
}

