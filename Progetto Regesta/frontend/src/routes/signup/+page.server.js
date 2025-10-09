import { fail } from '@sveltejs/kit';

/** @type {import('./$types').Actions} */
export const actions = {
    default: async ({ request }) => {
        const data = await request.formData();
        const username = data.get('username');
        const email = data.get('email');
        const password = data.get('password');
        const company = data.get('company');
        const companyIdentifier = data.get('companyIdentifier');
        const adminSecret = data.get('adminSecret');

        try {
            const response = await fetch('http://localhost:3000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username,
                    email,
                    password,
                    company,
                    companyIdentifier,
                    adminSecret,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                return fail(response.status, { error: errorData.message || 'Errore durante la registrazione.' });
            }

            return { success: true };

        } catch (err) {
            console.error('Errore di connessione al backend:', err);
            return fail(500, { error: 'Impossibile contattare il server. Riprova più tardi.' });
        }
    },
};

