import { fail, redirect } from '@sveltejs/kit';

const validBrands = ['Apple', 'Dell', 'HP', 'Lenovo', 'Acer', 'Asus', 'Microsoft', 'Razer', 'Samsung'];

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies, fetch }) {
    const token = cookies.get('session');
    if (!token) throw redirect(303, '/login');

    try {
        //Richiamo rotta dal Backend per recuperare i computer dal DB
        const response = await fetch('http://localhost:3000/api/computers', {
            headers: { 'Authorization': `Bearer ${token}` }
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
        //Recuper dati dal Form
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

        if (!computerData.brand || !computerData.model || !computerData.type) {
            return fail(400, { createError: true, message: 'Marca, modello e tipo sono obbligatori.' });
        }
        if (isNaN(computerData.price) || computerData.price < 0) {
            return fail(400, { createError: true, message: 'Il prezzo deve essere un numero valido.' });
        }
         if (isNaN(computerData.quantity) || computerData.quantity < 0) {
            return fail(400, { createError: true, message: 'La quantità deve essere un numero valido.' });
        }
        
        if (!validBrands.includes(computerData.brand)) {
             return fail(400, { createError: true, message: `Marca non valida. Le marche accettate sono: ${validBrands.join(', ')}.` });
        }

        try {
            //Richiamo della rotta dal Backend per la creazione di un nuovo computer
            const response = await fetch('http://localhost:3000/api/computers', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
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
    },
    
    delete: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const data = await request.formData();
        const id = data.get('id');

        if (!id) {
            return fail(400, { deleteError: true, message: 'ID mancante' });
        }
        try {
            //Richiamo della rotta dal Backend per la rimozione di un computer dal DB
            const response = await fetch(`http://localhost:3000/api/computers/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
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

        if (!id) {
             return fail(400, { editError: true, message: 'ID del computer mancante.' });
        }
        if (!computerData.brand || !computerData.model || !computerData.type) {
            return fail(400, { editError: true, message: 'Marca, modello e tipo sono obbligatori.' });
        }
        if (isNaN(computerData.price) || computerData.price < 0) {
            return fail(400, { editError: true, message: 'Il prezzo deve essere un numero valido.' });
        }
        
        if (!validBrands.includes(computerData.brand)) {
             return fail(400, { editError: true, message: `Marca non valida. Le marche accettate sono: ${validBrands.join(', ')}.` });
        }

        try {
            const response = await fetch(`http://localhost:3000/api/computers/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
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

