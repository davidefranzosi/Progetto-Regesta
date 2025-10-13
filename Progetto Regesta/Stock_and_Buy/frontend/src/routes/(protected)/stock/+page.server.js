import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies }) {
    const token = cookies.get('session');

    if (!token) {
        throw redirect(303, '/login');
    }

    try {
        const response = await fetch('http://localhost:3000/api/computers', {
            method: 'GET',
            headers: {
                // Questa riga è FONDAMENTALE. Invia il token al backend per l'autenticazione.
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Errore HTTP: ${response.status}`);
        }

        const computers = await response.json();
        return { computers };

    } catch (err) {
        console.error("Errore nel caricare i dati dei computer per lo stock:", err);
        return { computers: [], error: `Impossibile caricare i computer: ${err.message}` };
    }
}

