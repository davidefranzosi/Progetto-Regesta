/** @type {import('./$types').PageServerLoad} */
export async function load({ locals }) {
    // Questa pagina non ha bisogno di caricare dati specifici,
    // ma passiamo l'utente per mostrare un messaggio di benvenuto.
    return {
        user: locals.user
    };
}

