import { fail } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies, fetch }) {
    const token = cookies.get('session');
    
    // --- QUESTA È LA STRUTTURA DATI CORRETTA ---
    // Ho trasformato lo sconto singolo in un array 'discounts'
    const providers = [
        { 
            name: 'Provider A', 
            deliveryTimeDays: 5,
            discounts: [
                { threshold: 1000, percentage: 5 }
            ] 
        },
        { 
            name: 'Provider B', 
            deliveryTimeDays: 7,
            discounts: [
                { threshold: 1200, percentage: 7 }
            ]
        },
        { 
            name: 'Provider C', 
            deliveryTimeDays: 3,
            discounts: [
                { threshold: 800, percentage: 3 }
            ]
        }
    ];

    try {
        const response = await fetch('http://localhost:3000/api/computers', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) throw new Error('Impossibile caricare i computer.');
        
        const computers = await response.json();
        return { computers, providers };
    } catch (err) {
        return { computers: [], providers, error: err.message };
    }
}

/** @type {import('./$types').Actions} */
export const actions = {
    purchase: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const formData = await request.formData();
        
        const computerId = formData.get('computerId');
        const quantityToPurchase = Number(formData.get('quantity'));
        const providerName = formData.get('providerName');
        const totalPrice = Number(formData.get('totalPrice'));

        if (!computerId || !quantityToPurchase || !providerName || !totalPrice) {
            return fail(400, { error: 'Dati di acquisto incompleti.' });
        }

        // I dati vengono "impacchettati" dentro l'oggetto 'purchaseDetails'
        // come si aspetta il backend.
        const payload = {
            purchaseDetails: {
                quantityToPurchase,
                providerName,
                totalPrice
            }
        };

        try {
            const response = await fetch(`http://localhost:3000/api/computers/${computerId}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                return fail(response.status, { error: errorData.message });
            }

            return { success: 'Acquisto completato con successo!' };
        } catch (err) {
            return fail(500, { error: 'Impossibile contattare il server.' });
        }
    }
};

