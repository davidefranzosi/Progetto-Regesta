import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies, locals }) {
    const user = locals.user;

    // Esegui questo controllo solo per gli utenti amministratori
    if (user?.role === 'admin') {
        const token = cookies.get('session');
        try {
            // Contatta il backend per ottenere i dati dell'azienda
            const response = await fetch('http://localhost:3000/api/company', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const company = await response.json();
                
                // Se non è stato impostato un metodo di pagamento, reindirizza l'admin
                if (!company.paymentMethod) {
                    throw redirect(303, '/admin/payment');
                }
            }
        } catch (err) {
            // Se l'errore è un redirect, lascialo accadere. Altrimenti, loggalo.
            if (err.status && err.status >= 300 && err.status < 400) {
                throw err; // Riavviamo il redirect
            }
            console.error("Errore nel caricare i dati aziendali sulla dashboard:", err);
        }
    }

    // Passa i dati dell'utente alla pagina
    return {
        user
    };
}

