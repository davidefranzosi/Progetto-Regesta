import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load() {
    // Questa pagina non dovrebbe mai essere renderizzata,
    // reindirizziamo sempre alla home se qualcuno ci arriva con un GET.
    throw redirect(303, '/');
}

/** @type {import('./$types').Actions} */
export const actions = {
    default: ({ cookies }) => {
        // Rimuove il cookie di sessione
        cookies.set('session', '', {
            path: '/',
            expires: new Date(0), // Imposta la scadenza nel passato per cancellarlo
        });

        // Reindirizza l'utente alla pagina di login
        throw redirect(303, '/login');
    },
};

    