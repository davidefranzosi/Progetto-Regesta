import { fail, redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies, fetch }) {
    const token = cookies.get('session');
    let companyData = null;
    let purchasesData = [];
    let loadError = null;

    try {
        //Richiamo rotta dal backend per visualizzare le informazioni dell'azienda
        const companyRes = await fetch('http://localhost:3000/api/company', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!companyRes.ok) {
            throw new Error('Impossibile caricare i dati aziendali.');
        }
        companyData = await companyRes.json();
        //Richiamo rotta dal backend per visualizzare gli acquisti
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
            details = { iban: formData.get('iban') };
        } else if (type === 'Carta di Credito') {
            details = {
                cardNumber: formData.get('cardNumber'),
                expiryDate: formData.get('expiryDate'),
                cvv: formData.get('cvv')
            };
        }

        try {
            //Richiamo rotta dal Backend per modificare il metodo di pagamento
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
            
            return { success: 'Metodo di pagamento aggiornato con successo!' };

        } catch (err) {
            return fail(500, { error: 'Impossibile contattare il server.' });
        }
    }
};

