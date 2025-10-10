import { fail, redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies, fetch }) {
    const token = cookies.get('session');
    let companyData = null;
    let purchasesData = [];
    let loadError = null;

    try {
        const companyRes = await fetch('http://localhost:3000/api/company', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!companyRes.ok) {
            throw new Error('Impossibile caricare i dati aziendali.');
        }
        companyData = await companyRes.json();

        const purchasesRes = await fetch('http://localhost:3000/api/purchases', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!purchasesRes.ok) {
            throw new Error('Impossibile caricare lo storico degli acquisti.');
        }
        purchasesData = await purchasesRes.json();

    } catch (err) {
        console.error("Errore durante il caricamento della pagina pagamenti:", err);
        loadError = err.message;
    }
    
    return {
        paymentMethod: companyData?.paymentMethod || null,
        purchases: purchasesData,
        error: loadError
    };
}

/** @type {import('./$types').Actions} */
export const actions = {
    updatePaymentMethod: async ({ request, cookies }) => {
        const token = cookies.get('session');
        const formData = await request.formData();
        const type = formData.get('type');

        let details = {};
        if (type === 'Bonifico Bancario') {
            const iban = formData.get('iban');
            if (!iban) {
                return fail(400, { error: 'Il campo IBAN è obbligatorio per il bonifico.' });
            }
            details = { iban };
        } else if (type === 'Carta di Credito') {
            const cardNumber = formData.get('cardNumber');
            const expiryDate = formData.get('expiryDate');
            const cvv = formData.get('cvv');
            if (!cardNumber || !expiryDate || !cvv) {
                return fail(400, { error: 'Tutti i campi della carta di credito sono obbligatori.' });
            }
            details = { cardNumber, expiryDate, cvv };
        } else {
            return fail(400, { error: 'Tipo di pagamento non valido.' });
        }

        try {
            const response = await fetch('http://localhost:3000/api/company/payment', {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ type, details })
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                return fail(response.status, { error: errorData.message || 'Errore del server durante l\'aggiornamento.' });
            }
            
            // --- QUESTA È LA MODIFICA CHIAVE ---
            // Invece di restituire un messaggio di successo, reindirizza alla dashboard.
            throw redirect(303, '/dashboard');

        } catch (err) {
            // Se l'errore è un redirect, lascialo accadere. Altrimenti, gestiscilo.
            if (err.status && err.status >= 300 && err.status < 400) {
                throw err;
            }
            return fail(500, { error: 'Impossibile contattare il server.' });
        }
    }
};

