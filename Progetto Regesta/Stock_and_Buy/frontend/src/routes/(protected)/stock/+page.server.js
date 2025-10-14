import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies }) {
    const token = cookies.get('session');

    if (!token) {
        throw redirect(303, '/login');
    }

    try {
        //Richiama la rotta dal Backend per mostrare tutti i pc nella pagina dello stock
        const response = await fetch('http://localhost:3000/api/computers', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error(`Errore HTTP: ${response.status}`);
        }

        const computers = await response.json();
        return { computers };

    } catch (err) {
        return { computers: [], error: `Impossibile caricare i computer: ${err.message}` };
    }
}

