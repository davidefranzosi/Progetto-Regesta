import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').PageServerLoad} */
export async function load({ cookies, locals }) {
    const user = locals.user;

    if (user?.role === 'admin') {
        const token = cookies.get('session');
        try {
            //Richiamo della rotta dal Backend per recuperare le infrmazioni dell'azienda
            const response = await fetch('http://localhost:3000/api/company', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                const company = await response.json();
                
                if (!company.paymentMethod) {
                    throw redirect(303, '/admin/payment');
                }
            }
        } catch (err) {
            if (err.status && err.status >= 300 && err.status < 400) {
                throw err; 
            }
            console.error("Errore nel caricare i dati aziendali sulla dashboard:", err);
        }
    }

    return {
        user
    };
}

