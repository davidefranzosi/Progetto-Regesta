import { fail, redirect } from '@sveltejs/kit';

/** @type {import('./$types').Actions} */
export const actions = {
    default: async ({ request }) => {
        const formData = await request.formData();
        
        // --- QUESTA È LA CORREZIONE ---
        // Legge tutti i campi necessari dal form
        const payload = {
            username: formData.get('username'),
            email: formData.get('email'),
            password: formData.get('password'),
            company: formData.get('company'), // Assicura che il nome azienda sia letto
            companyIdentifier: formData.get('companyIdentifier'),
            adminSecretKey: formData.get('adminSecretKey')
        };

        // Rimuove la chiave admin se è vuota, per evitare di inviare una stringa vuota
        if (!payload.adminSecretKey) {
            delete payload.adminSecretKey;
        }

        try {
            const response = await fetch('http://localhost:3000/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const errorData = await response.json();
                return fail(response.status, { error: errorData.message });
            }

            // Se la registrazione ha successo, mostra un messaggio all'utente
            return { success: true };

        } catch (err) {
            return fail(500, { error: 'Impossibile contattare il server. Riprova più tardi.' });
        }
    }
};

