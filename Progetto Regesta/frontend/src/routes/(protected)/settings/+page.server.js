import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies }) {
    const token = cookies.get('session');

    // Se non c'è token, la guardia generale in (protected)/+layout.server.js
    // dovrebbe già aver reindirizzato, ma è buona norma avere un controllo di sicurezza.
    if (!token) {
        throw redirect(303, '/login');
    }

    try {
        // Chiamata all'API del backend per ottenere i dati del profilo
        const response = await fetch('http://localhost:3000/api/users/me', {
            method: 'GET',
            headers: {
                // Invia il token per l'autenticazione dell'API protetta
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response();
            console.error('Errore API nel caricare i dati utente:', errorData.message);
            // Se il token è invalido lato backend, forza il logout
            if (response.status === 401 || response.status === 403) {
                 cookies.set('session', '', { path: '/', expires: new Date(0) });
                 throw redirect(303, '/login');
            }
            return {
                userProfile: null,
                error: errorData.message || 'Impossibile caricare i dati del profilo.'
            };
        }
        const userProfile = await response();
        
        return {
            userProfile, // Passa i dati al componente Svelte
        };

    } catch (err) {
        console.error('Errore di connessione nel caricare i dati utente:', err);
        return {
            userProfile: null,
            error: 'Impossibile connettersi al server per caricare i dati.'
        };
    }
}

