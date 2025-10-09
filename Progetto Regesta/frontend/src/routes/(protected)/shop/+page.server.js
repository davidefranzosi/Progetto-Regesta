import { fail } from '@sveltejs/kit';

// Lista statica dei fornitori con i loro sconti e tempi di consegna
const staticProviders = [
    { _id: 'provider1', name: 'TechGlobal', deliveryTimeDays: 2, discounts: [{ threshold: 500, percentage: 5 }, { threshold: 5000, percentage: 10 }] },
    { _id: 'provider2', name: 'PC Veloci', deliveryTimeDays: 1, discounts: [{ threshold: 1200, percentage: 6 }] },
    { _id: 'provider3', name: 'Euro Informatica', deliveryTimeDays: 4, discounts: [{ threshold: 800, percentage: 4 }, { threshold: 4000, percentage: 8 }] }
];

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies }) {
    const token = cookies.get('session');
    
    try {
        const response = await fetch('http://localhost:3000/api/computers', {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) {
            throw new Error(`Errore HTTP: ${response.status}`);
        }

        const computers = await response.json();
        
        // Invia alla pagina sia i computer che la lista statica dei fornitori
        return { 
            computers, 
            providers: staticProviders 
        };

    } catch (err) {
        return { computers: [], providers: [], error: `Impossibile caricare i dati: ${err.message}` };
    }
}

/** @type {import('./$types').Actions} */
export const actions = {
    purchase: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const data = await request.formData();

        const computerId = data.get('computerId');
        const quantityToBuy = Number(data.get('quantity'));

        if (!computerId || !quantityToBuy || quantityToBuy <= 0) {
            return fail(400, { purchaseError: true, message: 'Dati di acquisto non validi.' });
        }

        try {
            // Non inviamo più i dati al backend, perché l'acquisto è una logica fittizia.
            // In un'app reale, qui contatteresti un'API di pagamento o di gestione ordini.
            // Per ora, simuliamo il successo.
            console.log(`ACQUISTO SIMULATO: ${quantityToBuy} unità del computer ${computerId}`);

            // Non è necessario un redirect, SvelteKit aggiornerà la pagina se la funzione `load` viene invalidata.
            // Restituiamo un messaggio di successo.
            return { purchaseSuccess: true, message: `Acquisto di ${quantityToBuy} unità completato con successo!` };

        } catch (err) {
            return fail(500, { purchaseError: true, message: 'Si è verificato un errore imprevisto.' });
        }
    }
};

