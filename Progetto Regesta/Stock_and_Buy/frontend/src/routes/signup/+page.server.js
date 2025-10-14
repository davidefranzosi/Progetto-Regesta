import { fail, redirect } from '@sveltejs/kit';

/** @type {import('./$types').Actions} */
export const actions = {
    default: async ({ request }) => {
        const formData = await request.formData();
        // Recupera i dati dal form e crea il payload per la creazione dell'utente nel DB
        const payload = {
            username: formData.get('username'),
            email: formData.get('email'),
            password: formData.get('password'),
            company: formData.get('company'), 
            companyIdentifier: formData.get('companyIdentifier'),
            adminSecretKey: formData.get('adminSecretKey')
        };

        if (!payload.adminSecretKey) {
            delete payload.adminSecretKey;
        }

        try {
            //Richiamo della Rotta nel Backend e creazione dell'utente nel DB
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

            return { success: true };

        } catch (err) {
            return fail(500, { error: 'Impossibile contattare il server. Riprova più tardi.' });
        }
    }
};

