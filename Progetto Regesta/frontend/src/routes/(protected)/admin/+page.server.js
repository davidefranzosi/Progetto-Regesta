import { fail, redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies }) {
    const token = cookies.get('session');
    // Se non c'è il token, la guardia generale ci reindirizza, ma questo è un ulteriore controllo.
    if (!token) throw redirect(303, '/login');

    try {
        const response = await fetch('http://localhost:3000/api/computers', {
            headers: {
                // CORREZIONE: Aggiunto il token di autenticazione
                'Authorization': `Bearer ${token}`
            }
        });
        if (!response.ok) throw new Error(`Errore HTTP: ${response.status}`);
        
        const computers = await response.json();
        return { computers };

    } catch (err) {
        return { computers: [], error: `Impossibile caricare i dati: ${err.message}` };
    }
}

/** @type {import('./$types').Actions} */
export const actions = {
    create: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const data = await request.formData();
        
        const computerData = {
            type: data.get('type'),
            brand: data.get('brand'),
            model: data.get('model'),
            price: Number(data.get('price')),
            quantity: Number(data.get('quantity')),
            specs: {
                cpu: data.get('cpu'),
                ramGB: Number(data.get('ramGB')),
                storageGB: Number(data.get('storageGB')),
            }
        };

        try {
            const response = await fetch('http://localhost:3000/api/computers', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // CORREZIONE: Aggiunto il token di autenticazione
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(computerData)
            });

            if (!response.ok) {
                const result = await response.json();
                return fail(response.status, { createError: true, message: result.message || 'Errore nella creazione' });
            }
        } catch (err) {
            return fail(500, { createError: true, message: 'Impossibile contattare il server' });
        }
        // Se l'operazione ha successo, non c'è bisogno di un redirect perché SvelteKit invalida i dati e aggiorna la UI
    },
    delete: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const data = await request.formData();
        const id = data.get('id');

        if (!id) {
            return fail(400, { deleteError: true, message: 'ID mancante' });
        }
        try {
            const response = await fetch(`http://localhost:3000/api/computers/${id}`, {
                method: 'DELETE',
                headers: {
                    // CORREZIONE: Aggiunto il token di autenticazione
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!response.ok) {
                const result = await response.json().catch(() => ({ message: 'Errore sconosciuto dal backend' }));
                return fail(response.status, { deleteError: true, message: result.message || 'Errore durante la cancellazione' });
            }
        } catch (err) {
            return fail(500, { deleteError: true, message: 'Impossibile contattare il server' });
        }
    },
    edit: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const data = await request.formData();
        const id = data.get('id');
        
        const computerData = {
            type: data.get('type'),
            brand: data.get('brand'),
            model: data.get('model'),
            price: Number(data.get('price')),
            quantity: Number(data.get('quantity')),
            specs: {
                cpu: data.get('cpu'),
                ramGB: Number(data.get('ramGB')),
                storageGB: Number(data.get('storageGB')),
            }
        };

        try {
            const response = await fetch(`http://localhost:3000/api/computers/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    // CORREZIONE: Aggiunto il token di autenticazione
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(computerData)
            });
            if (!response.ok) {
                const result = await response.json();
                return fail(response.status, { editError: true, message: result.message });
            }
        } catch (err) {
            return fail(500, { editError: true, message: 'Impossibile contattare il server' });
        }
    }
};

