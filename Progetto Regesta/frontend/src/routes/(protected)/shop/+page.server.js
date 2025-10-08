import { redirect } from '@sveltejs/kit';

// Definiamo i fornitori staticamente qui, aggiungendo il tempo di consegna
const providers = [
    {
        _id: 'provider1',
        name: 'TechGlobal',
        deliveryTimeDays: 7,
        discounts: [
            { threshold: 1000, discountPercentage: 5 },
            { threshold: 5000, discountPercentage: 10 }
        ]
    },
    {
        _id: 'provider2',
        name: 'PC Veloce',
        deliveryTimeDays: 2,
        discounts: [
            { threshold: 1200, discountPercentage: 4 }
        ]
    },
    {
        _id: 'provider3',
        name: 'EuroPC',
        deliveryTimeDays: 5,
        discounts: [
            { threshold: 0, discountPercentage: 2 } // Sconto base del 2%
        ]
    }
];

/** @type {import('./$types').PageServerLoad} */
export async function load({ fetch }) {
    try {
        const response = await fetch('http://localhost:3000/api/computers');
        if (!response.ok) {
            return { computers: [], providers, error: "Impossibile caricare i computer." };
        }
        const computers = await response.json();
        return { computers, providers };
    } catch (err) {
        return { computers: [], providers, error: "Errore di connessione al backend." };
    }
}

/** @type {import('./$types').Actions} */
export const actions = {
    purchase: async ({ request, fetch }) => {
        const formData = await request.formData();
        const computerId = formData.get('computerId');
        const quantity = Number(formData.get('quantity'));
        const currentStock = Number(formData.get('currentStock'));

        if (!computerId || !quantity || quantity <= 0) {
            return { error: 'Dati per l\'acquisto non validi.' };
        }

        const newStock = currentStock + quantity;

        try {
            const response = await fetch(`http://localhost:3000/api/computers/${computerId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ quantity: newStock })
            });

            if (!response.ok) {
                return { error: 'Errore durante l\'aggiornamento dello stock.' };
            }

        } catch (err) {
            return { error: 'Impossibile contattare il backend per l\'acquisto.' };
        }

        throw redirect(303, '/shop?purchase=success');
    }
};

