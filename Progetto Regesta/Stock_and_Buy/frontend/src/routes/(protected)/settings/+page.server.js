import { fail } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies }) {
    const token = cookies.get('session');

    try {
        //Richiamo della rotta dal backend per mostrare i dati dell'utente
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
        
        return {
            profile: profileData
        };

    } catch (err) {

        return {
            profile: null,
            error: `Errore di connessione nel caricare i dati utente: ${err.message}`
        };
    }
}

