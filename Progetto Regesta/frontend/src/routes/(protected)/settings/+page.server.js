import { fail } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies }) {
    const token = cookies.get('session');

    try {
        // Chiama l'API per ottenere i dati del profilo
        const response = await fetch('http://localhost:3000/api/users/me', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Impossibile recuperare i dati del profilo.');
        }

        const profileData = await response.json();
        
        // Invia i dati del profilo alla pagina Svelte
        return {
            profile: profileData
        };

    } catch (err) {
        // Gestisce l'errore e lo invia alla pagina per essere mostrato
        return {
            profile: null,
            error: `Errore di connessione nel caricare i dati utente: ${err.message}`
        };
    }
}

