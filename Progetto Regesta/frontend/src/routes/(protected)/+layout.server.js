import { redirect } from '@sveltejs/kit';

/** @type {import('./$types').LayoutServerLoad} */
export async function load({ cookies, locals, fetch }) {
    const user = locals.user;

    if (!user) {
        throw redirect(303, '/login');
    }

    let companyData = null;
    const token = cookies.get('session');
    
    // Tentiamo di caricare i dati dell'azienda per renderli disponibili globalmente
    try {
        const response = await fetch('http://localhost:3000/api/company', {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            companyData = await response.json();
        }
    } catch (err) {
        console.error("Errore nel caricare i dati aziendali nel layout:", err);
    }

    // Passiamo sia i dati dell'utente che quelli dell'azienda al layout
    return {
        user,
        company: companyData
    };
}

