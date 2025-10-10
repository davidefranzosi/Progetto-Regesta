import { fail } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies, fetch }) {
    const token = cookies.get('session');
    
    try {
        const computersRes = await fetch('http://localhost:3000/api/computers', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!computersRes.ok) throw new Error('Impossibile caricare i computer');
        
        const computers = await computersRes.json();
        
        const providers = [
            { name: "TechGlobal", deliveryTimeDays: 5, discounts: [{ threshold: 1000, percentage: 5 }, { threshold: 5000, percentage: 10 }] },
            { name: "PC Veloci", deliveryTimeDays: 2, discounts: [{ threshold: 1500, percentage: 7 }] },
            { name: "Office Supply", deliveryTimeDays: 7, discounts: [{ threshold: 500, percentage: 3 }, { threshold: 2000, percentage: 8 }] }
        ];

        return { computers, providers };
    } catch (err) {
        return { computers: [], providers: [], error: err.message };
    }
}

/** @type {import('./$types').Actions} */
export const actions = {
    purchase: async ({ request, cookies, fetch }) => {
        const token = cookies.get('session');
        const data = await request.formData();

        const computerId = data.get('computerId');
        // CORREZIONE: Converti i valori del form in numeri per i calcoli
        const quantityToAdd = Number(data.get('quantity'));
        const currentQuantity = Number(data.get('currentQuantity'));
        
        if (!computerId || isNaN(quantityToAdd) || isNaN(currentQuantity) || quantityToAdd <= 0) {
            return fail(400, { purchaseError: true, computerId, message: 'Dati per l\'acquisto non validi.' });
        }

        const newQuantity = currentQuantity + quantityToAdd;
        
        try {
            const response = await fetch(`http://localhost:3000/api/computers/${computerId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    quantity: newQuantity // Invia la nuova quantità totale
                })
            });

            if (!response.ok) {
                const errorResult = await response.json().catch(() => ({ message: 'Errore sconosciuto dal server.' }));
                return fail(response.status, { purchaseError: true, computerId, message: errorResult.message });
            }

            // Successo! SvelteKit ricaricherà automaticamente i dati della pagina.
            return { success: true };

        } catch (err) {
            return fail(500, { purchaseError: true, computerId, message: 'Impossibile contattare il server.' });
        }
    }
};

